// No-three-in-line local search.
// Representation: two points per row, two per column — arrays a[n], b[n]
// with a[i] < b[i] the two columns used in row i, and each column used twice.
//
// We maintain a 2-regular bipartite graph as a list of 2n points (r,c).
// Moves: 2-opt on columns of two points in different rows.
//
// Usage: ./no3 n [seconds] [seed]

#include <algorithm>
#include <chrono>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <random>
#include <vector>

struct Point {
  int r, c;
};

static inline bool collinear(int x1, int y1, int x2, int y2, int x3, int y3) {
  return (int64_t)(x2 - x1) * (y3 - y1) == (int64_t)(x3 - x1) * (y2 - y1);
}

static int count_triples(const std::vector<Point>& p) {
  int npts = (int)p.size();
  int bad = 0;
  for (int i = 0; i < npts; i++) {
    for (int j = i + 1; j < npts; j++) {
      for (int k = j + 1; k < npts; k++) {
        if (collinear(p[i].r, p[i].c, p[j].r, p[j].c, p[k].r, p[k].c)) bad++;
      }
    }
  }
  return bad;
}

// Incremental: triples involving a given point index, after a move.
static int triples_through(const std::vector<Point>& p, int idx) {
  int npts = (int)p.size();
  int bad = 0;
  int x1 = p[idx].r, y1 = p[idx].c;
  for (int j = 0; j < npts; j++) {
    if (j == idx) continue;
    int x2 = p[j].r, y2 = p[j].c;
    for (int k = j + 1; k < npts; k++) {
      if (k == idx) continue;
      if (collinear(x1, y1, x2, y2, p[k].r, p[k].c)) bad++;
    }
  }
  return bad;
}

static std::vector<Point> random_two_factor(int n, std::mt19937_64& rng) {
  // Two copies of each column, randomly assigned to rows with 2 per row.
  std::vector<int> cols;
  cols.reserve(2 * n);
  for (int c = 0; c < n; c++) {
    cols.push_back(c);
    cols.push_back(c);
  }
  std::shuffle(cols.begin(), cols.end(), rng);
  std::vector<Point> p;
  p.reserve(2 * n);
  for (int r = 0; r < n; r++) {
    int c1 = cols[2 * r], c2 = cols[2 * r + 1];
    if (c1 == c2) {
      // fix collision: swap with a later different column
      for (int t = 2 * r + 2; t < 2 * n; t++) {
        if (cols[t] != c1) {
          std::swap(cols[2 * r + 1], cols[t]);
          c2 = cols[2 * r + 1];
          break;
        }
      }
    }
    p.push_back({r, c1});
    p.push_back({r, c2});
  }
  return p;
}

int main(int argc, char** argv) {
  int n = 12;
  int seconds = 30;
  uint64_t seed = std::random_device{}();
  if (argc > 1) n = std::atoi(argv[1]);
  if (argc > 2) seconds = std::atoi(argv[2]);
  if (argc > 3) seed = std::strtoull(argv[3], nullptr, 10);

  std::mt19937_64 rng(seed);
  auto t0 = std::chrono::steady_clock::now();

  auto pts = random_two_factor(n, rng);
  int bad = count_triples(pts);
  int best = bad;
  long long iters = 0;
  int npts = 2 * n;

  std::fprintf(stderr, "no3 n=%d seconds=%d seed=%llu start_bad=%d\n", n, seconds,
               (unsigned long long)seed, bad);

  while (true) {
    auto now = std::chrono::steady_clock::now();
    double elapsed = std::chrono::duration<double>(now - t0).count();
    if (elapsed >= seconds) break;
    if (bad == 0) break;

    int i = (int)(rng() % npts);
    int j = (int)(rng() % npts);
    if (i == j) continue;
    if (pts[i].r == pts[j].r) continue;
    if (pts[i].c == pts[j].c) continue;

    int old_i = triples_through(pts, i);
    int old_j = triples_through(pts, j);
    // triples using both i and j are in both counts; subtract once via full? 
    // For a swap of columns, recompute through both after swap.
    std::swap(pts[i].c, pts[j].c);
    // reject if a row now has a duplicate column
    bool dup = false;
    int ri = pts[i].r, rj = pts[j].r;
    int ci = pts[i].c, cj = pts[j].c;
    for (int t = 0; t < npts; t++) {
      if (t == i) continue;
      if (pts[t].r == ri && pts[t].c == ci) {
        dup = true;
        break;
      }
    }
    if (!dup) {
      for (int t = 0; t < npts; t++) {
        if (t == j) continue;
        if (pts[t].r == rj && pts[t].c == cj) {
          dup = true;
          break;
        }
      }
    }
    if (dup) {
      std::swap(pts[i].c, pts[j].c);
      continue;
    }

    int new_i = triples_through(pts, i);
    int new_j = triples_through(pts, j);
    // The change in total triples is not exactly (new_i-old_i)+(new_j-old_j)
    // because triples through both i and j are counted twice. Recompute full
    // for modest n; for large n use the double-count correction.
    int new_bad;
    if (n <= 24) {
      new_bad = count_triples(pts);
    } else {
      // Approximate: ignore double-counted triples through both (rare).
      new_bad = bad + (new_i - old_i) + (new_j - old_j);
      if (new_bad < 0) new_bad = 0;
    }

    bool accept = new_bad <= bad;
    if (!accept) {
      // annealing
      double T = std::max(0.05, 2.0 * (1.0 - elapsed / seconds));
      double prob = std::exp((bad - new_bad) / T);
      accept = (rng() % 10000) / 10000.0 < prob;
    }
    if (accept) {
      bad = (n <= 24) ? new_bad : count_triples(pts);
      if (bad < best) {
        best = bad;
        std::fprintf(stderr, "best_bad=%d t=%.1fs iters=%lld\n", best, elapsed, iters);
      }
    } else {
      std::swap(pts[i].c, pts[j].c);
    }
    iters++;
  }

  if (n > 24) bad = count_triples(pts);
  auto t1 = std::chrono::steady_clock::now();
  double elapsed = std::chrono::duration<double>(t1 - t0).count();

  std::printf("{\"n\":%d,\"points\":%d,\"collinear_triples\":%d,\"seed\":%llu,"
              "\"seconds\":%.3f,\"iters\":%lld,\"points_xy\":[",
              n, npts, bad, (unsigned long long)seed, elapsed, iters);
  for (int t = 0; t < npts; t++) {
    if (t) std::printf(",");
    std::printf("[%d,%d]", pts[t].r, pts[t].c);
  }
  std::printf("]}\n");
  std::fprintf(stderr, "done bad=%d t=%.2fs iters=%lld\n", bad, elapsed, iters);
  return bad == 0 ? 0 : 2;
}
