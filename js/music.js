/* ---------- Music box (Jingle Bells, synthesized) ---------- */
const music = (() => {
  const N = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99 };
  const B = { C: 130.81, D: 146.83, F: 174.61, G: 196.0 };
  const melody = [
    ["E",1],["E",1],["E",2], ["E",1],["E",1],["E",2], ["E",1],["G",1],["C",1.5],["D",.5], ["E",4],
    ["F",1],["F",1],["F",1.5],["F",.5], ["F",1],["E",1],["E",1],["E",.5],["E",.5], ["E",1],["D",1],["D",1],["E",1], ["D",2],["G",2],
    ["E",1],["E",1],["E",2], ["E",1],["E",1],["E",2], ["E",1],["G",1],["C",1.5],["D",.5], ["E",4],
    ["F",1],["F",1],["F",1.5],["F",.5], ["F",1],["E",1],["E",1],["E",.5],["E",.5], ["G",1],["G",1],["F",1],["D",1], ["C",4]
  ];
  const bass = ["C","C","C","C","F","C","D","G","C","C","C","C","F","C","G","C"];
  const BEAT = 0.34;
  let ctx, master, playing = false, timer;

  function voice(freq, t, dur, vol) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.9);
    g.connect(master);
    [[1, "sine", 1], [2, "sine", 0.25], [3, "triangle", 0.08]].forEach(([mult, type, amp]) => {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = type; o.frequency.value = freq * mult; og.gain.value = amp;
      o.connect(og).connect(g);
      o.start(t); o.stop(t + dur + 1);
    });
  }
  function schedule(t0) {
    let t = t0;
    for (const [n, d] of melody) { voice(N[n], t, d * BEAT, 0.35); t += d * BEAT; }
    bass.forEach((n, i) => {
      voice(B[n], t0 + i * 4 * BEAT, 1.6 * BEAT, 0.22);
      voice(B[n] * 1.5, t0 + (i * 4 + 2) * BEAT, 1.6 * BEAT, 0.14);
    });
    const next = t + 3 * BEAT;
    timer = setTimeout(() => playing && schedule(next), (next - ctx.currentTime - 1) * 1000);
  }
  return {
    get playing() { return playing; },
    start() {
      if (playing) return;
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      master = ctx.createGain(); master.gain.value = 0.22; master.connect(ctx.destination);
      $('.js-music').setAttribute('aria-pressed', 'true')
      playing = true
      schedule(ctx.currentTime + 0.15);
      $("#musicBtn").classList.add("playing");
    },
    stop() {
      if (!playing) return;
      $('.js-music').setAttribute('aria-pressed', 'false')
      playing = false
      clearTimeout(timer)
      const m = master;
      m.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
      setTimeout(() => m.disconnect(), 600);
      $("#musicBtn").classList.remove("playing");
    }
  };
})();
$('.js-music')?.addEventListener('click', (event) => {
  event.currentTarget.dataset.touched = 'true'
  if (music.playing) music.stop()
  else music.start()
})

