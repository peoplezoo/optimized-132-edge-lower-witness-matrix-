import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell } from "@/components/shell";
import { MatrixGrid } from "@/components/matrix-grid";
import { CAMPAIGN } from "@/lib/extremal/campaign";
import { WITNESS_132 } from "@/lib/extremal/witness-132";
import {
  runLocalSearch,
  verifyZarankiewicz,
  type SearchTick,
} from "@/lib/extremal/zarankiewicz";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const check = useMemo(() => verifyZarankiewicz(WITNESS_132, 132), []);
  const [hunt, setHunt] = useState<SearchTick | null>(null);
  const [hunting, setHunting] = useState(false);

  function startHunt() {
    setHunting(true);
    setHunt(null);
    window.setTimeout(() => {
      const seed = (Date.now() ^ (Math.random() * 0xffffffff)) >>> 0;
      const result = runLocalSearch(16, 17, 2400, seed);
      setHunt(result);
      setHunting(false);
    }, 30);
  }

  return (
    <Shell>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-rule">
          Live campaign · one-edge gap
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-fg sm:text-5xl">
          {CAMPAIGN.title}
        </h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">
          {CAMPAIGN.problem}
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          <Stat label="Lower bound" value="132" hint="construction" />
          <Stat label="Upper bound" value="133" hint="published, 2016" />
          <Stat label="Gap" value="1 edge" hint="open as of Aug 2026" />
        </div>

        <section className="mt-14 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-lg bg-surface p-4 shadow-[0_0_0_1px_rgba(235,230,220,0.08)] sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-serif text-xl font-semibold">132-edge witness</h2>
              <span
                className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                  check.ok ? "text-ok" : "text-bad"
                }`}
              >
                {check.ok ? "verified" : "failed"}
              </span>
            </div>
            <MatrixGrid matrix={WITNESS_132.matrix} />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Found by destroy–repair local search in 0.47s (seed 1, 29 396
              iterations). Independently checked: 132 ones, no 3×3 all-ones
              submatrix. This matches Afrasyab’s published lower bound — a
              second witness, not a new record.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href="/data/z16_17_132.json"
                download
                className="inline-flex min-h-11 items-center rounded-sm bg-primary px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-primary-fg no-underline"
              >
                Download JSON
              </a>
              <Link
                to="/verify"
                className="inline-flex min-h-11 items-center rounded-sm px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-fg no-underline shadow-[0_0_0_1px_rgba(235,230,220,0.16)]"
              >
                Open verifier
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-serif text-xl font-semibold">The gap</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {CAMPAIGN.openQuestion}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                What would count as a theorem
              </h3>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
                <li>A 133-edge K_{"{3,3}"}-free matrix — then Z = 133.</li>
                <li>
                  A checkable proof that 133 ones force a K_{"{3,3}"} — then Z =
                  132.
                </li>
                <li>
                  SAT “unsat” without a DRAT/LRAT (or Farkas) certificate is not
                  a proof.
                </li>
              </ul>
            </div>
            <div className="rounded-md bg-raised p-4 shadow-[0_0_0_1px_rgba(235,230,220,0.08)]">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                Hunt in the browser
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                2 400 destroy–repair steps on a 16×17 matrix. Slow compared to
                the native searcher; enough to feel the 132 plateau.
              </p>
              <button
                type="button"
                onClick={startHunt}
                disabled={hunting}
                className="mt-4 inline-flex min-h-11 items-center rounded-sm bg-primary px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-primary-fg disabled:opacity-50"
              >
                {hunting ? "Searching…" : "Run local search"}
              </button>
              {hunt ? (
                <p className="mt-3 font-mono text-sm tabular-nums text-fg">
                  best {hunt.best} ones · {hunt.iters} steps
                  {hunt.best >= 133 ? " · record" : hunt.best >= 132 ? " · matched 132" : ""}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section className="mt-16 border-t border-border pt-10">
          <h2 className="font-serif text-2xl font-semibold">Honesty</h2>
          <ol className="mt-5 max-w-3xl list-decimal space-y-3 pl-5 text-[15px] leading-relaxed text-muted">
            {CAMPAIGN.honesty.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </section>

        <section className="mt-14 grid gap-6 sm:grid-cols-2">
          <Cite
            title="Afrasyab 2026"
            body="Exact Zarankiewicz values on two finite frontier slices. Certifies 132 ≤ Z(16,17,3,3) ≤ 133. arXiv:2608.08154."
          />
          <Cite
            title="Collins–Riasanovsky–Wallace–Radziszowski 2016"
            body="Zarankiewicz numbers and bipartite Ramsey numbers. Source of the 133 upper bound. arXiv:1604.01257."
          />
        </section>
      </main>
    </Shell>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-md bg-surface px-4 py-4 shadow-[0_0_0_1px_rgba(235,230,220,0.08)]">
      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">{label}</div>
      <div className="mt-2 font-serif text-3xl font-semibold tabular-nums tracking-tight">
        {value}
      </div>
      <div className="mt-1 text-sm text-muted">{hint}</div>
    </div>
  );
}

function Cite({ title, body }: { title: string; body: string }) {
  return (
    <article className="rounded-md bg-surface p-5 shadow-[0_0_0_1px_rgba(235,230,220,0.08)]">
      <h3 className="font-serif text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </article>
  );
}
