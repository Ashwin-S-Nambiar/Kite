type Score = { clicks: number; time: number };

export function better(next: Score, prev: Score) {
  return next.clicks !== prev.clicks
    ? next.clicks < prev.clicks
    : next.time < prev.time;
}

export function bestStreak(days: Iterable<string>) {
  let best = 0;
  let run = 0;
  let last = Number.NaN;
  for (const day of [...new Set(days)].sort()) {
    const at = Date.parse(day);
    run = at - last === 86_400_000 ? run + 1 : 1;
    best = Math.max(best, run);
    last = at;
  }
  return best;
}
