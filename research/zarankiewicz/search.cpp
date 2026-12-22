// K_{s,t}-free bipartite maximizer (default s=t=3).
// Rows stored as uint64_t bitmasks; n <= 63.
// Incremental K_{3,3} check when flipping a 0 -> 1.
//
// Usage:
//   ./search m n target [seconds] [seed]
// Writes best matrix JSON to stdout and to results file.

#include <algorithm>
#include <chrono>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <random>
#include <string>
#include <vector>

using u64 = uint64_t;

static inline int pop64(u64 x) { return __builtin_popcountll(x); }

struct State {
  int m, n;
  std::vector<u64> row;
  int ones = 0;

  explicit State(int m_, int n_) : m(m_), n(n_), row(m_, 0) {}

  bool get(int i, int j) const { return (row[i] >> j) & 1ull; }

  // Would adding (r,c) create a K_{3,3}?
  bool add_creates_k33(int r, int c) const {
    // Rows that already have a 1 in column c.
    u64 bitc = 1ull << c;
    // Collect other rows with a 1 in column c.
    int hits[64];
    int nh = 0;
    for (int i = 0; i < m; i++) {
      if (i == r) continue;
      if (row[i] & bitc) hits[nh++] = i;
    }
    // Need two other rows that both contain c, and that already
    // share two columns with r (so after adding c they share three).
    for (int a = 0; a < nh; a++) {
      u64 ra = row[hits[a]];
      for (int b = a + 1; b < nh; b++) {
        u64 common = row[r] & ra & row[hits[b]];
        if (pop64(common) >= 2) return true;
      }
    }
    return false;
  }

  bool can_add(int r, int c) const {
    if (get(r, c)) return false;
    return !add_creates_k33(r, c);
  }

  void add(int r, int c) {
    row[r] |= (1ull << c);
    ones++;
  }

  void remove(int r, int c) {
    row[r] &= ~(1ull << c);
    ones--;
  }

  // Full verifier (independent of incremental logic).
  bool k33_free() const {
    for (int i = 0; i < m; i++) {
      for (int j = i + 1; j < m; j++) {
        u64 ij = row[i] & row[j];
        if (pop64(ij) < 3) continue;
        for (int k = j + 1; k < m; k++) {
          if (pop64(ij & row[k]) >= 3) return false;
        }
      }
    }
    return true;
  }
};

static void greedy_fill(State& s, std::mt19937_64& rng) {
  std::vector<std::pair<int, int>> cells;
  cells.reserve(s.m * s.n);
  for (int i = 0; i < s.m; i++)
    for (int j = 0; j < s.n; j++)
      if (!s.get(i, j)) cells.push_back({i, j});
  std::shuffle(cells.begin(), cells.end(), rng);
  for (auto [r, c] : cells) {
    if (s.can_add(r, c)) s.add(r, c);
  }
}

static void destroy_repair(State& s, std::mt19937_64& rng, int drops) {
  std::vector<std::pair<int, int>> ones;
  for (int i = 0; i < s.m; i++)
    for (int j = 0; j < s.n; j++)
      if (s.get(i, j)) ones.push_back({i, j});
  if (ones.empty()) return;
  std::shuffle(ones.begin(), ones.end(), rng);
  int d = std::min(drops, (int)ones.size());
  for (int t = 0; t < d; t++) s.remove(ones[t].first, ones[t].second);
  greedy_fill(s, rng);
}

static std::string matrix_json(const State& s) {
  std::string out = "[";
  for (int i = 0; i < s.m; i++) {
    if (i) out += ",";
    out += "[";
    for (int j = 0; j < s.n; j++) {
      if (j) out += ",";
      out += s.get(i, j) ? "1" : "0";
    }
    out += "]";
  }
  out += "]";
  return out;
}

int main(int argc, char** argv) {
  int m = 16, n = 17, target = 133;
  int seconds = 120;
  uint64_t seed = std::random_device{}();
  if (argc > 1) m = std::atoi(argv[1]);
  if (argc > 2) n = std::atoi(argv[2]);
  if (argc > 3) target = std::atoi(argv[3]);
  if (argc > 4) seconds = std::atoi(argv[4]);
  if (argc > 5) seed = std::strtoull(argv[5], nullptr, 10);
  if (n > 63) {
    std::fprintf(stderr, "n must be <= 63\n");
    return 1;
  }

  std::mt19937_64 rng(seed);
  auto t0 = std::chrono::steady_clock::now();
  State best(m, n);
  long long iters = 0;
  int restarts = 0;

  std::fprintf(stderr,
               "search Z(%d,%d,3,3) target=%d seconds=%d seed=%llu\n", m, n,
               target, seconds, (unsigned long long)seed);

  while (true) {
    auto now = std::chrono::steady_clock::now();
    double elapsed =
        std::chrono::duration<double>(now - t0).count();
    if (elapsed >= seconds) break;

    State s(m, n);
    greedy_fill(s, rng);
    restarts++;

    int stall = 0;
    int local_best = s.ones;
    while (stall < 80) {
      now = std::chrono::steady_clock::now();
      elapsed = std::chrono::duration<double>(now - t0).count();
      if (elapsed >= seconds) break;

      State cand = s;
      int drops = 2 + (int)(rng() % 8);
      destroy_repair(cand, rng, drops);
      iters++;

      if (cand.ones >= s.ones) {
        s = std::move(cand);
        if (s.ones > local_best) {
          local_best = s.ones;
          stall = 0;
        } else {
          stall++;
        }
      } else if ((rng() % 100) < 8) {
        s = std::move(cand);
        stall++;
      } else {
        stall++;
      }

      if (s.ones > best.ones) {
        if (!s.k33_free()) {
          std::fprintf(stderr, "BUG: incremental checker missed a K33\n");
          continue;
        }
        best = s;
        std::fprintf(stderr, "new best %d  (t=%.1fs iters=%lld)\n", best.ones,
                     elapsed, iters);
        if (best.ones >= target) {
          std::printf(
              "{\"m\":%d,\"n\":%d,\"s\":3,\"t\":3,\"ones\":%d,\"seed\":%llu,"
              "\"seconds\":%.3f,\"iters\":%lld,\"k33_free\":true,\"matrix\":%s}"
              "\n",
              m, n, best.ones, (unsigned long long)seed, elapsed, iters,
              matrix_json(best).c_str());
          return 0;
        }
      }
    }
  }

  auto t1 = std::chrono::steady_clock::now();
  double elapsed = std::chrono::duration<double>(t1 - t0).count();
  bool ok = best.k33_free();
  std::fprintf(stderr, "done best=%d k33_free=%d restarts=%d iters=%lld t=%.2fs\n",
               best.ones, (int)ok, restarts, iters, elapsed);
  std::printf(
      "{\"m\":%d,\"n\":%d,\"s\":3,\"t\":3,\"ones\":%d,\"seed\":%llu,"
      "\"seconds\":%.3f,\"iters\":%lld,\"restarts\":%d,\"k33_free\":%s,"
      "\"matrix\":%s}\n",
      m, n, best.ones, (unsigned long long)seed, elapsed, iters, restarts,
      ok ? "true" : "false", matrix_json(best).c_str());
  return best.ones >= target ? 0 : 2;
}
