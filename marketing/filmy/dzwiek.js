// Ścieżka dźwiękowa filmu: lektor z plików WAV, do tego muzyka i efekty wygenerowane tutaj
// (własne, bez sampli i bez licencji). Całość liczy się „offline”, więc wynik jest zawsze taki sam.
(() => {
  const SR = 44100;
  const hz = (midi) => 440 * Math.pow(2, (midi - 69) / 12);
  // ── Muzyka: szybka i żwawa, a przy tym budująca napięcie (d-moll, ok. 128 uderzeń na minutę) ──
  // Od pierwszej sekundy gra taneczny rytm: stopa na każde uderzenie, skaczący bas i szybki bieg szesnastkami.
  // Do kulminacji dochodzą klaśnięcia, smyczki i akcenty, na końcu werbel i narastający szum.
  // W kulminacji uderzenie i jasny akord D-dur, potem ten sam żywy rytm w tonacji durowej.
  const NARASTANIE = [[62, 65, 69], [58, 62, 65], [55, 58, 62], [57, 61, 64]]; // d, B, g, A (dominanta zostawia niedosyt)
  const FINAL = [[50, 62, 66, 69], [55, 62, 67, 71], [47, 62, 66, 71], [45, 61, 64, 69]]; // D, G, h, A
  const OSTINATO = [0, 0, 12, 0, 7, 0, 12, 7]; // ósemki na dźwiękach d i a

  function muzyka(ac, wyjscie, czas, kulminacja, szumBufor) {
    const Tk = kulminacja > 6 && kulminacja < czas - 2 ? kulminacja : czas * 0.7;
    const takty = Math.max(2, Math.round(Tk / (4 * 60 / 128))); // ok. 128 uderzeń na minutę, dopasowane tak, żeby kulminacja wypadła równo na „raz”
    const BIT = Tk / (takty * 4), TAKT = BIT * 4;
    const nap = (t) => Math.min(1, Math.max(0, t / Tk)); // napięcie 0–1

    // Tor narastania: filtr otwiera się aż do kulminacji, tuż przed nią krótka cisza
    const budowa = ac.createGain(), filtr = ac.createBiquadFilter();
    filtr.type = 'lowpass'; filtr.frequency.setValueAtTime(3400, 0); filtr.frequency.exponentialRampToValueAtTime(11000, Tk);
    budowa.gain.setValueAtTime(1, 0); budowa.gain.setValueAtTime(1, Tk - 0.09); budowa.gain.linearRampToValueAtTime(0, Tk - 0.03);
    filtr.connect(budowa).connect(wyjscie);
    const final = ac.createGain(); final.connect(wyjscie);

    const szum = (cel, t, d, moc, typ, f, f2) => {
      const src = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
      src.buffer = szumBufor; src.loop = true; fl.type = typ; fl.frequency.setValueAtTime(f, t);
      if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(moc, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0008, t + d);
      src.connect(fl).connect(g).connect(cel); src.start(t, (t * 0.37) % 0.9); src.stop(t + d + 0.02);
    };
    const stopa = (cel, t, moc) => {
      const osc = ac.createOscillator(), g = ac.createGain(), klik = ac.createOscillator(), gk = ac.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(170, t); osc.frequency.exponentialRampToValueAtTime(52, t + 0.13);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(moc, t + 0.004); g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
      osc.connect(g).connect(cel); osc.start(t); osc.stop(t + 0.35);
      // Wyższy „stuk”, żeby stopę było słychać także w głośniku telefonu
      klik.type = 'triangle'; klik.frequency.setValueAtTime(420, t); klik.frequency.exponentialRampToValueAtTime(180, t + 0.05);
      gk.gain.setValueAtTime(0, t); gk.gain.linearRampToValueAtTime(moc * 0.35, t + 0.002); gk.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      klik.connect(gk).connect(cel); klik.start(t); klik.stop(t + 0.09);
    };
    const szarpniecie = (cel, t, nuta, moc, jasnosc, d = 0.24, pan = 0) => {
      const osc = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner();
      osc.type = 'sawtooth'; osc.frequency.value = hz(nuta); lp.type = 'lowpass'; lp.Q.value = 3; p.pan.value = pan;
      lp.frequency.setValueAtTime(jasnosc, t); lp.frequency.exponentialRampToValueAtTime(Math.max(200, jasnosc * 0.35), t + d);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(moc, t + 0.005); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      osc.connect(lp).connect(g).connect(p).connect(cel); osc.start(t); osc.stop(t + d + 0.02);
    };
    const smyczki = (cel, t, d, nuta, moc, jasnosc, atak = 0.6) => {
      for (const rozstroj of [-7, 7]) {
        const osc = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner();
        osc.type = 'sawtooth'; osc.frequency.value = hz(nuta); osc.detune.value = rozstroj; lp.type = 'lowpass'; lp.frequency.value = jasnosc; p.pan.value = rozstroj / 14;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(moc, t + atak); g.gain.setValueAtTime(moc, t + d - 0.15); g.gain.linearRampToValueAtTime(0, t + d + 0.45);
        osc.connect(lp).connect(g).connect(p).connect(cel); osc.start(t); osc.stop(t + d + 0.5);
      }
    };

    const klask = (cel, t, moc) => { szum(cel, t, 0.12, moc, 'bandpass', 1700); szum(cel, t + 0.014, 0.1, moc * 0.7, 'bandpass', 2400); };
    const S = BIT / 4; // szesnastka
    const SYNKOPA = [0, 3, 6, 8, 11, 14]; // bas „do przodu”, nie na równe uderzenia
    const BIEG = [0, 2, 1, 2, 0, 2, 1, 2, 0, 2, 1, 2, 1, 2, 0, 2]; // szybki bieg po dźwiękach akordu
    // Rytm wspólny dla obu części: stopa, klaśnięcia, hi-hat, bas i bieg
    const rytm = (cel, t0, n, bas, gora, zKlaskiem, pierwszaStopa = true) => {
      for (let b = 0; b < 4; b++) if (b > 0 || pierwszaStopa) stopa(cel, t0 + b * BIT, 0.42 + 0.14 * n);
      if (zKlaskiem) for (const b of [1, 3]) klask(cel, t0 + b * BIT, 0.08 + 0.09 * n);
      for (let i = 0; i < 16; i++) {
        const miedzy = i % 4 === 2; // „i” między uderzeniami – otwarty hi-hat
        if (miedzy || n >= 0.4) szum(cel, t0 + i * S, miedzy ? 0.075 : 0.035, (miedzy ? 0.055 : 0.022) + 0.045 * n * (miedzy ? 1 : 0.6), 'highpass', 7000);
      }
      SYNKOPA.forEach((i) => szarpniecie(cel, t0 + i * S, bas, 0.2 + 0.07 * n, 800 + 1500 * n, 0.2));
      BIEG.forEach((ktora, i) => szarpniecie(cel, t0 + i * S, gora[ktora] + 12, (0.05 + 0.05 * n) * (i % 4 === 0 ? 1.35 : 1), 2000 + 3000 * n, 0.13, i % 2 ? 0.4 : -0.4));
    };

    // ── Narastanie ──
    for (let takt = 0; takt < takty; takt++) {
      // Akordy ułożone tak, żeby ostatni takt przed kulminacją wypadł na dominantę
      const t0 = takt * TAKT, n = nap(t0), akord = NARASTANIE[(((takt - takty) % 4) + 4) % 4];
      rytm(filtr, t0, n, akord[0] - 12, akord, takt >= 2);
      // Smyczki od trzeciego taktu, z czasem dochodzi wyższa oktawa
      if (takt >= 2) {
        for (const nuta of akord) smyczki(filtr, t0, TAKT, nuta, 0.02 + 0.03 * n, 900 + 1800 * n, 0.3);
        if (n >= 0.5) for (const nuta of akord) smyczki(filtr, t0, TAKT, nuta + 12, 0.03 * (n - 0.3), 1200 + 2400 * n, 0.3);
      }
      // Od połowy: krótkie akcenty całym akordem tuż przed „trzy” i przed kolejnym taktem
      if (n >= 0.5) for (const b of [1.5, 3.5]) for (const nuta of akord) szarpniecie(filtr, t0 + b * BIT, nuta + 12, 0.07 * n, 3800, 0.16);
    }
    // Wysoki, drżący dźwięk a – niepokój, który rośnie przez drugą połowę
    {
      const t = Tk * 0.4, osc = ac.createOscillator(), g = ac.createGain(), drzenie = ac.createOscillator(), gd = ac.createGain();
      osc.type = 'triangle'; osc.frequency.value = hz(81);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.03, Tk);
      drzenie.frequency.value = 6.5; gd.gain.setValueAtTime(0, t); gd.gain.linearRampToValueAtTime(0.022, Tk);
      drzenie.connect(gd).connect(g.gain); osc.connect(g).connect(filtr);
      osc.start(t); drzenie.start(t); osc.stop(Tk); drzenie.stop(Tk);
    }
    // Ostatnie dwa takty: narastający szum i dźwięk sunący w górę o oktawę
    {
      const t = Tk - 2 * TAKT, d = 2 * TAKT;
      const src = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
      src.buffer = szumBufor; src.loop = true; bp.type = 'bandpass'; bp.Q.value = 1.2;
      bp.frequency.setValueAtTime(400, t); bp.frequency.exponentialRampToValueAtTime(7000, t + d);
      g.gain.setValueAtTime(0.0005, t); g.gain.exponentialRampToValueAtTime(0.2, t + d);
      src.connect(bp).connect(g).connect(filtr); src.start(t); src.stop(t + d);
      const osc = ac.createOscillator(), lp = ac.createBiquadFilter(), go = ac.createGain();
      osc.type = 'sawtooth'; osc.frequency.setValueAtTime(hz(62), t); osc.frequency.exponentialRampToValueAtTime(hz(74), t + d);
      lp.type = 'lowpass'; lp.frequency.value = 2600; go.gain.setValueAtTime(0.0005, t); go.gain.exponentialRampToValueAtTime(0.07, t + d);
      osc.connect(lp).connect(go).connect(filtr); osc.start(t); osc.stop(t + d);
    }
    // Ostatni takt: werbel, który przyspiesza (ósemki, szesnastki, na końcu trzydziestodwójki)
    {
      const t0 = Tk - TAKT, uderzenia = [];
      for (let i = 0; i < 4; i++) uderzenia.push(i * BIT / 2);
      for (let i = 0; i < 4; i++) uderzenia.push(2 * BIT + i * BIT / 4);
      for (let i = 0; i < 8; i++) uderzenia.push(3 * BIT + i * BIT / 8);
      uderzenia.forEach((kiedy, i) => szum(filtr, t0 + kiedy, 0.09, 0.08 + 0.16 * (i / uderzenia.length), 'bandpass', 1900));
    }

    // ── Kulminacja: uderzenie i jasny akord ──
    {
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(150, Tk); osc.frequency.exponentialRampToValueAtTime(40, Tk + 0.5);
      g.gain.setValueAtTime(0, Tk); g.gain.linearRampToValueAtTime(0.6, Tk + 0.006); g.gain.exponentialRampToValueAtTime(0.001, Tk + 1.3);
      osc.connect(g).connect(final); osc.start(Tk); osc.stop(Tk + 1.4);
      szum(final, Tk, 1.5, 0.3, 'lowpass', 3200, 300);
      szum(final, Tk, 1.8, 0.09, 'highpass', 5000);
      for (const nuta of [50, 57, 62, 66, 69, 74]) szarpniecie(final, Tk, nuta, 0.11, 4200, 1.6, (nuta - 62) / 30);
    }

    // ── Finał: napięcie rozładowane, ten sam żywy rytm w D-dur ──
    for (let takt = 0; Tk + takt * TAKT < czas; takt++) {
      const t0 = Tk + takt * TAKT, akord = FINAL[takt % 4];
      rytm(final, t0, 0.6, akord[0], akord.slice(1), true, takt > 0);
      for (const nuta of akord.slice(1)) smyczki(final, t0, TAKT, nuta, 0.045, 2400, takt === 0 ? 0.03 : 0.3);
    }
  }

  function efekt(ac, wyjscie, szumBufor, { t, typ }) {
    t = Math.max(0, t);
    const g = ac.createGain(); g.connect(wyjscie);
    if (typ === 'szum') {
      const src = ac.createBufferSource(), bp = ac.createBiquadFilter();
      src.buffer = szumBufor; bp.type = 'bandpass'; bp.Q.value = 0.9;
      bp.frequency.setValueAtTime(350, t); bp.frequency.exponentialRampToValueAtTime(2600, t + 0.4);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.16, t + 0.16); g.gain.linearRampToValueAtTime(0, t + 0.45);
      src.connect(bp).connect(g); src.start(t); src.stop(t + 0.5);
    } else if (typ === 'pop') {
      const osc = ac.createOscillator(); osc.type = 'sine';
      osc.frequency.setValueAtTime(300, t); osc.frequency.exponentialRampToValueAtTime(680, t + 0.09);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.3, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(g); osc.start(t); osc.stop(t + 0.25);
    } else if (typ === 'tik') {
      const osc = ac.createOscillator(); osc.type = 'sine'; osc.frequency.value = 1320;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.13, t + 0.004); g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
      osc.connect(g); osc.start(t); osc.stop(t + 0.12);
    } else if (typ === 'uderzenie') {
      // Mocne wejście w pierwszej klatce: niski cios, szum i krótki akord d-moll
      const osc = ac.createOscillator(); osc.type = 'sine';
      osc.frequency.setValueAtTime(160, t); osc.frequency.exponentialRampToValueAtTime(45, t + 0.4);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.55, t + 0.005); g.gain.exponentialRampToValueAtTime(0.001, t + 1.0);
      osc.connect(g); osc.start(t); osc.stop(t + 1.1);
      const src = ac.createBufferSource(), lp = ac.createBiquadFilter(), gs = ac.createGain();
      src.buffer = szumBufor; lp.type = 'lowpass'; lp.frequency.setValueAtTime(5000, t); lp.frequency.exponentialRampToValueAtTime(400, t + 0.8);
      gs.gain.setValueAtTime(0, t); gs.gain.linearRampToValueAtTime(0.3, t + 0.004); gs.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
      src.connect(lp).connect(gs).connect(wyjscie); src.start(t); src.stop(t + 0.95);
      [50, 57, 62, 65].forEach((nuta) => {
        const o = ac.createOscillator(), f = ac.createBiquadFilter(), gg = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = hz(nuta);
        f.type = 'lowpass'; f.frequency.setValueAtTime(3600, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.9);
        gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(0.11, t + 0.005); gg.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
        o.connect(f).connect(gg).connect(wyjscie); o.start(t); o.stop(t + 1.2);
      });
    } else if (typ === 'blad') {
      // „Błąd!”: krótki, niski brzęczyk i tąpnięcie
      [98, 104].forEach((f) => {
        const o = ac.createOscillator(), lp = ac.createBiquadFilter(), gg = ac.createGain(); o.type = 'square'; o.frequency.value = f;
        lp.type = 'lowpass'; lp.frequency.value = 1900;
        gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(0.17, t + 0.006); gg.gain.setValueAtTime(0.17, t + 0.22); gg.gain.linearRampToValueAtTime(0, t + 0.3);
        o.connect(lp).connect(gg).connect(wyjscie); o.start(t); o.stop(t + 0.32);
      });
      const osc = ac.createOscillator(); osc.type = 'sine';
      osc.frequency.setValueAtTime(150, t); osc.frequency.exponentialRampToValueAtTime(48, t + 0.25);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.5, t + 0.004); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
      osc.connect(g); osc.start(t); osc.stop(t + 0.55);
    } else if (typ === 'dzwonek') {
      [[78, 0], [81, 0.1], [86, 0.2]].forEach(([nuta, kiedy]) => {
        const osc = ac.createOscillator(), gg = ac.createGain(); osc.type = 'sine'; osc.frequency.value = hz(nuta);
        gg.gain.setValueAtTime(0, t + kiedy); gg.gain.linearRampToValueAtTime(0.16, t + kiedy + 0.01); gg.gain.exponentialRampToValueAtTime(0.001, t + kiedy + 0.9);
        osc.connect(gg).connect(g); osc.start(t + kiedy); osc.stop(t + kiedy + 1);
      });
    }
  }

  function wav(bufor) {
    const kanaly = [bufor.getChannelData(0), bufor.getChannelData(1)], n = bufor.length;
    const dane = new DataView(new ArrayBuffer(44 + n * 4));
    const tekst = (o, s) => { for (let i = 0; i < s.length; i++) dane.setUint8(o + i, s.charCodeAt(i)); };
    tekst(0, 'RIFF'); dane.setUint32(4, 36 + n * 4, true); tekst(8, 'WAVEfmt '); dane.setUint32(16, 16, true);
    dane.setUint16(20, 1, true); dane.setUint16(22, 2, true); dane.setUint32(24, SR, true); dane.setUint32(28, SR * 4, true);
    dane.setUint16(32, 4, true); dane.setUint16(34, 16, true); tekst(36, 'data'); dane.setUint32(40, n * 4, true);
    for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) dane.setInt16(44 + i * 4 + k * 2, Math.max(-1, Math.min(1, kanaly[k][i])) * 32767, true);
    return new Blob([dane], { type: 'audio/wav' });
  }

  // glosy: [{ url, t, moc }] – pliki lektora, chwila startu każdego z nich i opcjonalne podbicie głośności
  // kulminacja: chwila puenty (do niej muzyka narasta); sciezka: 'muzyka' albo 'glos' – tylko ta warstwa, do sprawdzenia
  async function renderuj({ czas, zdarzenia, glosy, kulminacja = 0, sciezka }) {
    const ac = new OfflineAudioContext(2, Math.ceil(czas * SR), SR);
    const suma = ac.createDynamicsCompressor();
    suma.threshold.value = -14; suma.ratio.value = 3; suma.attack.value = 0.01; suma.release.value = 0.2;
    const glosnosc = ac.createGain(); glosnosc.gain.value = 1.25;
    suma.connect(glosnosc).connect(ac.destination);

    const torMuzyki = ac.createGain(), torEfektow = ac.createGain(), torGlosu = ac.createGain();
    torMuzyki.connect(suma); torEfektow.connect(suma); torGlosu.connect(suma);
    torEfektow.gain.value = 0.8;
    const tylko = (g, nazwa) => { if (sciezka && sciezka !== nazwa) { const cisza = ac.createGain(); cisza.gain.value = 0; return cisza; } return g; };

    // Lektor: każdy plik wyrównany do tej samej głośności
    const GLOSNO = 0.6, CICHO = 0.24; // muzyka sama i pod lektorem
    torMuzyki.gain.setValueAtTime(0, 0); torMuzyki.gain.linearRampToValueAtTime(glosy.length ? CICHO : GLOSNO, 0.05);
    for (const glos of glosy) {
      const bufor = await ac.decodeAudioData(await (await fetch(glos.url)).arrayBuffer());
      let szczyt = 0; const probki = bufor.getChannelData(0);
      for (let i = 0; i < probki.length; i++) szczyt = Math.max(szczyt, Math.abs(probki[i]));
      const src = ac.createBufferSource(), g = ac.createGain();
      src.buffer = bufor; g.gain.value = (0.85 / (szczyt || 1)) * (glos.moc ?? 1);
      src.connect(g).connect(tylko(torGlosu, 'glos')); src.start(glos.t);
      // Muzyka ustępuje lektorowi i wraca w przerwach
      const koniec = glos.t + bufor.duration;
      torMuzyki.gain.setTargetAtTime(CICHO, Math.max(0, glos.t - 0.15), 0.08);
      torMuzyki.gain.setTargetAtTime(GLOSNO, koniec + 0.1, 0.25);
    }
    torMuzyki.gain.setTargetAtTime(0, czas - 1.0, 0.3);

    // Szum z własnego generatora liczb, żeby każdy eksport brzmiał identycznie
    const szum = ac.createBuffer(1, SR, SR), s = szum.getChannelData(0);
    let ziarno = 20261208;
    for (let i = 0; i < s.length; i++) { ziarno = (ziarno * 1664525 + 1013904223) >>> 0; s[i] = ziarno / 2147483648 - 1; }
    muzyka(ac, tylko(torMuzyki, 'muzyka'), czas, kulminacja, szum);
    for (const zdarzenie of zdarzenia) efekt(ac, tylko(torEfektow, 'efekty'), szum, zdarzenie);

    // Głośność jak w filmach na telefon: średnio ok. −16 dB, a szczyty łagodnie przycięte poniżej −0,5 dB
    const gotowy = await ac.startRendering();
    let energia = 0;
    for (let k = 0; k < 2; k++) { const d = gotowy.getChannelData(k); for (let i = 0; i < d.length; i++) energia += d[i] * d[i]; }
    const rms = Math.sqrt(energia / (gotowy.length * 2)) || 1;
    const skala = sciezka ? 1 : Math.min(6, Math.pow(10, -16 / 20) / rms); // pojedyncza warstwa zostaje w swojej prawdziwej głośności
    const PROG = 0.7, ZAPAS = 0.24;
    for (let k = 0; k < 2; k++) {
      const d = gotowy.getChannelData(k);
      for (let i = 0; i < d.length; i++) {
        const v = d[i] * skala, a = Math.abs(v);
        d[i] = a <= PROG ? v : Math.sign(v) * (PROG + ZAPAS * Math.tanh((a - PROG) / ZAPAS));
      }
    }
    return wav(gotowy);
  }

  window.Dzwiek = { renderuj };
})();
