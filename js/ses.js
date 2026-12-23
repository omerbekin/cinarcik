/* Gitar sesi: dosya yok, tarayıcıda üretiliyor. */
const Ses = (() => {
  let ac, cikis, adim = 0, kapali = false;
  const hazir = () => {
    if (kapali) return false;
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        const dist = ac.createWaveShaper(), lp = ac.createBiquadFilter(), g = ac.createGain();
        dist.curve = Float32Array.from({ length: 1024 }, (_, i) => Math.tanh((i / 512 - 1) * 9));
        lp.type = 'lowpass'; lp.frequency.value = 2600; g.gain.value = 0.13;
        dist.connect(lp).connect(g).connect(ac.destination); cikis = dist;
      }
      if (ac.state === 'suspended') ac.resume();
      return true;
    } catch (e) { return false; }
  };
  const nota = (f, t, sure, guc = 0.35, hedef = cikis) => {
    const o = ac.createOscillator(), g = ac.createGain(), b = ac.currentTime + t;
    o.type = 'sawtooth'; o.frequency.value = f;
    g.gain.setValueAtTime(0, b); g.gain.linearRampToValueAtTime(guc, b + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, b + sure);
    o.connect(g).connect(hedef); o.start(b); o.stop(b + sure + 0.02);
  };
  const akor = (yarim, t, sure) => [0, 7, 12].forEach(k => nota(82.41 * 2 ** ((yarim + k) / 12), t, sure));
  const RIFF = [0, 0, 3, 5, 0, 8, 7, 3];
  return {
    kapat(v) { kapali = v; },
    dogru() { if (hazir()) akor(RIFF[adim++ % RIFF.length], 0, 0.55); },
    yanlis() { if (hazir()) nota(46, 0, 0.16, 0.5); },
    riff() { if (hazir()) RIFF.concat(0).forEach((n, i) => akor(n, i * 0.19, i === 8 ? 1.6 : 0.2)); },
    tel(f) { if (hazir()) nota(f, 0, 1.6, 0.12); }
  };
})();
