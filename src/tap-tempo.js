export function createTapTempo() {
  let times = [];
  return {
    tap(now = performance.now()) {
      if (times.length && now - times.at(-1) > 1600) times = [];
      times.push(now);
      if (times.length > 5) times.shift();
      const duration = now - times[0];
      const bpm = duration > 0 ? 60000 * (times.length - 1) / duration : null;
      return { bpm, count: times.length };
    },
    reset() {
      times = [];
    },
  };
}
