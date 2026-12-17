import { ASSETS } from '../data/assets';
import { LAUNCHPAD, type LaunchStop } from '../data/launchpad';

const byId = Object.fromEntries(ASSETS.map((a) => [a.id, a]));

function resolve(stop: LaunchStop) {
  const asset = stop.assetId ? byId[stop.assetId] : undefined;
  // A stop that names an asset which no longer exists, or has closed, is
  // dropped rather than shown stale.
  if (stop.assetId && (!asset || asset.closed)) return null;
  return {
    name: asset?.name ?? stop.name ?? '',
    url: asset?.url ?? stop.url,
    location: asset?.location,
    kind: stop.kind,
    note: stop.note,
  };
}

export default function StageFinder() {
  return (
    <section id="stage" className="relative bg-[var(--bg-raise)] py-20 md:py-28 border-t border-[var(--line)]">
      <div className="px-5 md:px-10 max-w-[1400px] mx-auto">
        <div className="mb-12 reveal">
          <div className="eyebrow mb-4">FIND YOUR STAGE</div>
          <h2 className="font-display uppercase text-4xl md:text-6xl leading-[0.95] max-w-4xl">
            Where are you<span className="text-[var(--accent)]"> right now?</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--ink)]/65">
            Read the three descriptions and pick the one that sounds most like you. Each one names the
            places that help at that stage, and what to do to reach the next one. If you are past all
            three, the directory below is for you.
          </p>
        </div>

        <ol className="grid md:grid-cols-3 gap-4">
          {LAUNCHPAD.map((s, i) => (
            <li key={s.id} className="ticket border border-[var(--line)] flex flex-col reveal">
              <div className="px-5 pt-4 pb-3 border-b border-dashed border-[var(--line)] flex items-baseline justify-between">
                <span className="font-mono2 text-[11px] tracking-[0.2em] text-[var(--accent)]">{s.label}</span>
                <span className="font-mono2 text-[9.5px] tracking-[0.14em] text-[var(--ink)]/45">STAGE {i + 1} OF {LAUNCHPAD.length}</span>
              </div>

              <div className="p-5 flex flex-col gap-5 flex-1">
                <h3 className="font-display uppercase text-2xl tracking-wide leading-tight">{s.title}</h3>

                <div>
                  <div className="font-mono2 text-[9.5px] tracking-[0.18em] text-[var(--ink)]/50 mb-2">YOU ARE HERE IF</div>
                  <ul className="space-y-1.5 text-[13px] leading-relaxed text-[var(--ink)]/75 list-disc pl-4">
                    {s.youAreHere.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>

                <div>
                  <div className="font-mono2 text-[9.5px] tracking-[0.18em] text-[var(--ink)]/50 mb-1">TO MOVE ON</div>
                  <p className="text-[13px] leading-relaxed text-[var(--ink)]">{s.nextStep}</p>
                </div>

                <div className="border-t border-[var(--line)] pt-4">
                  <div className="font-mono2 text-[9.5px] tracking-[0.18em] text-[var(--ink)]/50 mb-3">WHERE TO GO</div>
                  <div className="flex flex-col gap-4">
                    {s.stops.map((stop) => {
                      const r = resolve(stop);
                      if (!r) return null;
                      const head = (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display uppercase text-base tracking-wide group-hover/s:text-[var(--accent)] transition-colors">
                            {r.name}{r.url ? ' ↗' : ''}
                          </span>
                          {r.kind && (
                            <span className="font-mono2 text-[8.5px] tracking-[0.14em] border border-[var(--line-strong)] text-[var(--ink-soft)] px-1.5 py-0.5">
                              {r.kind}
                            </span>
                          )}
                        </div>
                      );
                      const body = (
                        <>
                          {head}
                          <p className="mt-1 text-[12px] leading-relaxed text-[var(--ink)]/60">{r.note}</p>
                          {r.location && (
                            <p className="mt-1 font-mono2 text-[9.5px] tracking-[0.08em] text-[var(--ink)]/40">{r.location}</p>
                          )}
                          {!r.url && (
                            <p className="mt-1 font-mono2 text-[9.5px] tracking-[0.1em] text-[var(--ink)]/45">LINK COMING</p>
                          )}
                        </>
                      );
                      return r.url ? (
                        <a key={r.name} href={r.url} target="_blank" rel="noreferrer" className="group/s block">
                          {body}
                        </a>
                      ) : (
                        <div key={r.name} className="group/s">{body}</div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-8 font-mono2 text-[10.5px] tracking-[0.1em] text-[var(--ink)]/55">
          Already past 0 → 1? <a href="#players" className="text-[var(--accent)] hover:text-[var(--ink)] transition-colors">Browse every player by stage ↓</a>
        </p>
      </div>
    </section>
  );
}
