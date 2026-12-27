// Trunfo Turbo — sons. Músicas originais no clima de corrida de rua, tocadas pelo próprio navegador
// (nada de arquivo de áudio). Música só fora da partida; efeitos em toda parte.
const SOM = (() => {
  let ctx = null, master, musGain, sfxGain, noiseBuf, modo = localStorage.getItem('tt-som') || 'tudo';
  let tocando = false, querMusica = true, faixa = 0, passo = 0, proxT = 0, timer = null, compassos = 0;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  function init() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    master = ctx.createGain(); master.gain.value = .55; master.connect(comp); comp.connect(ctx.destination);
    musGain = ctx.createGain(); musGain.gain.value = 0; musGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.gain.value = .9; sfxGain.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }
  function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
  function osc(type, f, t, dur, peak, out, opt = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (opt.to) o.frequency.exponentialRampToValueAtTime(opt.to, t + (opt.glide || dur));
    if (opt.det) o.detune.value = opt.det;
    let n = o; if (opt.lp) { const f2 = ctx.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = opt.lp; f2.Q.value = opt.q || 1; o.connect(f2); n = f2; }
    n.connect(g); g.connect(out); env(g, t, opt.a ?? .005, peak, dur); o.start(t); o.stop(t + dur + .1);
  }
  function ruido(t, dur, peak, out, tipo, freq, q = 1) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; f.type = tipo; f.frequency.value = freq; f.Q.value = q;
    s.connect(f); f.connect(g); g.connect(out); env(g, t, .002, peak, dur); s.start(t); s.stop(t + dur + .05);
  }
  // bateria
  const kick = (t, o) => osc('sine', 155, t, .32, 1, o, { to: 42, glide: .13 });
  const snare = (t, o) => { ruido(t, .17, .5, o, 'bandpass', 1900, .8); osc('triangle', 190, t, .09, .35, o); };
  const clap = (t, o) => { for (let i = 0; i < 3; i++) ruido(t + i * .011, .09, .45, o, 'bandpass', 1300, 1.2); };
  const hat = (t, o, aberto) => ruido(t, aberto ? .16 : .035, aberto ? .16 : .13, o, 'highpass', 7500);
  const cow = (t, o, m) => { osc('square', mtof(m), t, .16, .1, o, { lp: 2600 }); osc('square', mtof(m) * 1.48, t, .16, .07, o, { lp: 2600 }); };
  const b808 = (t, o, m, dur, de) => osc('sine', mtof(de ?? m), t, dur, .75, o, de != null ? { to: mtof(m), glide: .08 } : {});

  // as 5 faixas (melodias originais). Graus relativos à tônica; null = pausa.
  const FAIXAS = [
    { nome: 'Asfalto Molhado', bpm: 132, tom: 50, acordes: [0, 0, -2, -4], meio: true,
      kick: 'x.....x...x.....', snare: '........x.......', hat: 'x.x.x.x.x.xxx.x.', cow: [0, null, 3, null, 7, null, 3, 5, 0, null, 10, null, 7, 5, 3, null],
      baixo: [0, null, null, null, null, null, 0, null, null, null, 12, null, null, null, 7, null], b808: true },
    { nome: 'Noite em Tóquio', bpm: 124, tom: 57, acordes: [0, -4, 3, -2],
      kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...x.', arp: [0, 7, 12, 7, 3, 7, 12, 15],
      baixo: [0, null, 0, 12, 0, null, 0, 12, 0, null, 0, 12, 0, null, 0, 12], lead: [12, null, 15, null, 14, 12, null, 10, 12, null, null, null, 7, null, 10, null] },
    { nome: 'Baile no Rio', bpm: 128, tom: 52, acordes: [0, 0, 3, -2],
      kick: 'x..x..x...x..x..', clap: '....x..x....x...', hat: 'x.xxx.xxx.xxx.xx', stab: '..x...x...x..x..',
      baixo: [0, null, null, 0, null, null, 0, null, null, null, 0, null, null, 7, null, null], b808: true },
    { nome: 'Nitro', bpm: 142, tom: 48, acordes: [0, 0, -4, -5], meio: true,
      kick: 'x.......x.x.....', snare: '........x.......', hat: 'xxxxxxxxxxxxx3x3', sino: [0, null, null, 3, null, null, 7, null, 8, null, 7, null, 3, null, 2, null],
      baixo: [0, null, null, null, null, null, null, null, 0, null, 0, null, null, null, -2, null], b808: true },
    { nome: 'Estrada Livre', bpm: 100, tom: 52, acordes: [0, -4, 3, -2], pad: true,
      kick: 'x.......x.......', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.',
      baixo: [0, 0, 12, 0, 0, 0, 12, 0, 0, 0, 12, 0, 0, 0, 12, 0], lead: [7, null, null, 10, null, 12, null, null, 10, null, 7, null, 5, null, 3, null] },
  ];
  const menor = [0, 3, 7]; const maior = [0, 4, 7];
  function tocarPasso(F, s, t) {
    const sec = 60 / F.bpm / 4, bar = Math.floor(s / 16), st = s % 16, ac = F.tom + F.acordes[bar % 4], o = musGain;
    const fase = bar % 16; // estrutura: 0-3 intro leve, 4-15 completo
    const cheio = fase >= 4, chr = [-2, 3].includes(F.acordes[bar % 4]) ? maior : menor;
    if (F.kick[st] === 'x' && (cheio || st % 8 === 0)) kick(t, o);
    if (cheio && F.snare && F.snare[st] === 'x') snare(t, o);
    if (cheio && F.clap && F.clap[st] === 'x') clap(t, o);
    if (F.hat) { const h = F.hat[st]; if (h === 'x') hat(t, o, false); if (h === '3' && cheio) { hat(t, o); hat(t + sec / 3, o); hat(t + 2 * sec / 3, o); } }
    if (F.hat && st === 14 && !F.meio) hat(t, o, true);
    const b = F.baixo[st];
    if (b != null && (cheio || st === 0)) {
      if (F.b808) b808(t, o, ac + b - 12, F.meio ? sec * 5 : sec * 2.5, st === 0 && bar % 4 === 0 ? ac + b - 7 : undefined);
      else osc('sawtooth', mtof(ac + b - 24), t, sec * .9, .22, o, { lp: 700, q: 4 });
    }
    if (F.cow && F.cow[st] != null) cow(t, o, F.tom + 24 + F.cow[st]);
    if (F.sino && F.sino[st] != null && cheio) { osc('sine', mtof(F.tom + 24 + F.sino[st]), t, .5, .18, o); osc('sine', mtof(F.tom + 36 + F.sino[st]), t, .3, .05, o); }
    if (F.arp) osc('sawtooth', mtof(ac + 12 + F.arp[st % 8]), t, sec * .8, .07, o, { lp: 1800 + 1200 * Math.sin(bar), det: 6 });
    if (F.stab && F.stab[st] === 'x' && cheio) chr.forEach(iv => osc('square', mtof(ac + 12 + iv), t, .1, .05, o, { lp: 2200 }));
    if (F.pad && st === 0) chr.forEach(iv => { osc('sawtooth', mtof(ac + 12 + iv), t, sec * 16, .045, o, { lp: 1100, a: .4, det: -8 }); osc('sawtooth', mtof(ac + 12 + iv), t, sec * 16, .045, o, { lp: 1100, a: .4, det: 8 }); });
    if (F.lead && fase >= 8 && F.lead[st] != null) osc('square', mtof(F.tom + 12 + F.lead[st] + (bar % 2 ? 0 : 0)), t, sec * 1.8, .06, o, { lp: 2400, det: 4 });
  }
  function agendar() {
    const F = FAIXAS[faixa], sec = 60 / F.bpm / 4;
    while (proxT < ctx.currentTime + .15) {
      tocarPasso(F, passo, proxT); proxT += sec; passo++;
      if (passo % 16 === 0) { compassos++; if (compassos >= 32) { compassos = 0; passo = 0; faixa = (faixa + 1) % FAIXAS.length; return; } }
    }
  }
  function ligarMusica() {
    if (!init() || tocando || modo !== 'tudo' || !querMusica) return;
    tocando = true; proxT = ctx.currentTime + .1;
    musGain.gain.cancelScheduledValues(ctx.currentTime); musGain.gain.setValueAtTime(musGain.gain.value, ctx.currentTime); musGain.gain.linearRampToValueAtTime(.5, ctx.currentTime + 1.2);
    clearInterval(timer); timer = setInterval(agendar, 30);
  }
  function desligarMusica() {
    if (!ctx || !tocando) return; tocando = false;
    musGain.gain.cancelScheduledValues(ctx.currentTime); musGain.gain.setValueAtTime(musGain.gain.value, ctx.currentTime); musGain.gain.linearRampToValueAtTime(0, ctx.currentTime + .6);
    setTimeout(() => { if (!tocando) clearInterval(timer); }, 700);
  }

  // efeitos
  const EF = {
    clique: t => osc('sine', 1100, t, .05, .25, sfxGain, { to: 700, glide: .04 }),
    carta: t => { ruido(t, .18, .25, sfxGain, 'bandpass', 2500, .7); osc('triangle', 500, t, .1, .15, sfxGain, { to: 900 }); },
    atributo: t => { osc('square', 880, t, .07, .12, sfxGain, { lp: 3000 }); osc('square', 1320, t + .07, .1, .12, sfxGain, { lp: 3000 }); },
    jogar: t => { osc('sawtooth', 55, t, .55, .3, sfxGain, { to: 190, glide: .45, lp: 900, q: 3 }); osc('sawtooth', 56, t, .55, .2, sfxGain, { to: 200, glide: .45, lp: 600 }); },
    ganhou: t => [72, 76, 79, 84].forEach((m, i) => osc('square', mtof(m), t + i * .08, .18, .12, sfxGain, { lp: 3500 })),
    perdeu: t => { osc('triangle', mtof(64), t, .22, .3, sfxGain); osc('triangle', mtof(58), t + .2, .4, .3, sfxGain); },
    empate: t => { osc('triangle', mtof(67), t, .15, .25, sfxGain); osc('triangle', mtof(67), t + .18, .25, .25, sfxGain); },
    vitoria: t => {
      EF.jogar(t);
      [[60, 64, 67], [65, 69, 72], [67, 71, 74], [72, 76, 79, 84]].forEach((c, i) => c.forEach(m => osc('sawtooth', mtof(m), t + .45 + i * .2, i === 3 ? .9 : .2, .07, sfxGain, { lp: 3000 })));
      kick(t + .45, sfxGain); kick(t + 1.05, sfxGain);
    },
    derrota: t => [67, 66, 65, 62].forEach((m, i) => osc('sawtooth', mtof(m - 12), t + i * .32, i === 3 ? .9 : .3, .12, sfxGain, { lp: 900 })),
    pacote: t => { ruido(t, .5, .25, sfxGain, 'highpass', 3000); [84, 88, 91, 96, 100].forEach((m, i) => osc('sine', mtof(m), t + .1 + i * .06, .35, .1, sfxGain)); },
    convite: t => { osc('sine', mtof(88), t, .25, .25, sfxGain); osc('sine', mtof(93), t + .18, .4, .25, sfxGain); },
  };
  function efeito(n) { if (modo === 'mudo' || !init()) return; if (ctx.state === 'suspended') ctx.resume(); EF[n] && EF[n](ctx.currentTime + .01); }

  // conferência: grava N segundos de uma faixa sem tocar (usado no teste)
  async function _render(i, segs) {
    const old = [ctx, musGain, noiseBuf]; const off = new OfflineAudioContext(1, 44100 * segs, 44100);
    ctx = off; const comp = off.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    const m = off.createGain(); m.gain.value = .55; m.connect(comp); comp.connect(off.destination);
    musGain = off.createGain(); musGain.gain.value = .5; musGain.connect(m);
    noiseBuf = off.createBuffer(1, 44100, 44100); const d = noiseBuf.getChannelData(0); for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
    const F = FAIXAS[i], sec = 60 / F.bpm / 4; let s = 16 * 4, t = 0;  // começa no trecho completo
    while (t < segs - .5) { tocarPasso(F, s++, t); t += sec; }
    [ctx, musGain, noiseBuf] = old;
    const buf = await off.startRendering(), x = buf.getChannelData(0);
    let pk = 0, sq = 0; for (const v of x) { pk = Math.max(pk, Math.abs(v)); sq += v * v; }
    return { nome: F.nome, pico: +pk.toFixed(3), rms: +Math.sqrt(sq / x.length).toFixed(3) };
  }
  return {
    efeito, _render,
    tela(t) { querMusica = !['mesa', 'fim'].includes(t); if (!ctx) return; querMusica ? ligarMusica() : desligarMusica(); },
    gesto() { if (!init()) return; if (ctx.state === 'suspended') ctx.resume(); ligarMusica(); },
    trocarModo() { modo = { tudo: 'efeitos', efeitos: 'mudo', mudo: 'tudo' }[modo]; localStorage.setItem('tt-som', modo); modo === 'tudo' ? ligarMusica() : desligarMusica(); return modo; },
    get modo() { return modo; },
    get faixa() { return FAIXAS[faixa].nome; },
  };
})();
