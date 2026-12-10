// Silnik krótkich filmów Mytome: rysuje robota-przewodnika, napisy i rekwizyty na <canvas> 1080×1920.
// Każda klatka zależy tylko od czasu t, więc ten sam kod służy do podglądu i do eksportu.
(() => {
  const W = 1080, H = 1920, FPS = 30;
  const PODLOGA = 1580; // linia stóp robota; niżej aplikacje zasłaniają obraz swoimi przyciskami
  const MARGINES = 96;
  const K = {
    grafit: '#2e3742', kreda: '#f7f6f3', morska: '#0e8f86', mieta: '#4fd1c5', ekran: '#1b2128',
    alarm: '#ff5d52', staw: '#56616d', stawJasny: '#c9ced4', linia: '#e6e4de', liniaCiemna: '#3a4552', bialy: '#ffffff',
  };

  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const easeInOut = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const easeBack = (x) => { x = clamp(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };

  // ── Pozy robota (współrzędne w układzie rysunku 400×406, środek x = 200) ──
  const BAZA = { x: 540, skala: 2.2, lcx: 112, lcy: 270, lhx: 110, lhy: 310, rcx: 288, rcy: 270, rhx: 290, rhy: 310, tilt: 0, look: 0, lookY: 0, okoL: 1, okoP: 1, radosc: 0, usmiech: 1, machanie: 0 };
  const POZY = {
    stoi: {},
    czesc: { rcx: 302, rcy: 228, rhx: 316, rhy: 180, machanie: 1 },
    hmm: { rcx: 322, rcy: 276, rhx: 286, rhy: 210, tilt: -7, okoP: 0.5, usmiech: 0, lookY: -4 },
    // Mniejsze wersje do sceny otwierającej, w której większość ekranu zajmuje napis
    hmmMaly: { skala: 1.45, rcx: 322, rcy: 276, rhx: 286, rhy: 210, tilt: -7, okoP: 0.5, usmiech: 0, lookY: -4 },
    nieMaly: { skala: 1.45, okoL: 0.6, okoP: 0.6, usmiech: 0 }, // „nie, nie” – do tego kręci głową
    tlumaczy: { x: 320, skala: 2.0, rcx: 292, rcy: 258, rhx: 326, rhy: 244, look: 8 },
    gotowe: { lcx: 98, lcy: 228, lhx: 84, lhy: 180, rcx: 302, rcy: 228, rhx: 316, rhy: 180, radosc: 1 },
  };
  const poza = (nazwa) => ({ ...BAZA, ...POZY[nazwa] });
  const blend = (a, b, k) => Object.fromEntries(Object.keys(BAZA).map((key) => [key, a[key] + (b[key] - a[key]) * k]));

  const ZNAK = new Path2D('M8 56 V40 A12 12 0 0 1 32 40 V56 M32 40 A12 12 0 0 1 56 40 V56');

  function Film(canvas, odcinek) {
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    let start = 0;
    const sceny = odcinek.sceny.map((scena) => { const s = { ...scena, t: start }; start += scena.d; return s; });
    const czas = start;

    const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };

    // ── Tekst: *gwiazdki* oznaczają wyróżnienie kolorem ──
    const slowa = (tekst) => {
      let akcent = false;
      return tekst.split(' ').map((slowo) => {
        const czesci = [];
        slowo.split('*').forEach((czesc, i) => { if (i > 0) akcent = !akcent; if (czesc) czesci.push({ t: czesc, akcent }); });
        return czesci;
      });
    };
    const zawin = (lista, max, spacja) => {
      const linie = [[]]; let szer = 0;
      for (const slowo of lista) {
        const w = slowo.reduce((suma, cz) => suma + cz.w, 0);
        const ostatnia = linie[linie.length - 1];
        if (ostatnia.length && szer + spacja + w > max) { linie.push([slowo]); szer = w; } else { szer += (ostatnia.length ? spacja : 0) + w; ostatnia.push(slowo); }
      }
      return linie;
    };
    // Zawija tekst i wyrównuje długość linii, żeby ostatnia nie zostawała z jednym słowem.
    const ulozTekst = (tekst, font, max) => {
      ctx.font = font;
      const lista = slowa(tekst).map((slowo) => slowo.map((cz) => ({ ...cz, w: ctx.measureText(cz.t).width })));
      const spacja = ctx.measureText(' ').width;
      let linie = zawin(lista, max, spacja);
      for (let proba = max - 20; proba > max * 0.5; proba -= 20) {
        const ciasniej = zawin(lista, proba, spacja);
        if (ciasniej.length !== linie.length) break;
        linie = ciasniej;
      }
      return { linie, spacja };
    };
    // podkresl (0–1): kreska, która wysuwa się pod wyróżnionymi słowami
    const rysujTekst = (uklad, font, x, y, interlinia, kolor, kolorAkcentu, lokalny, opoznienie, wyjscie, podkresl = 0) => {
      ctx.font = font; ctx.textBaseline = 'alphabetic';
      uklad.linie.forEach((linia, i) => {
        const wejscie = easeOut((lokalny - opoznienie - i * 0.16) / 0.5);
        ctx.globalAlpha = wejscie * wyjscie;
        let px = x, od = null, koniec = 0; const py = y + i * interlinia + (1 - wejscie) * 36;
        for (const slowo of linia) {
          for (const cz of slowo) {
            ctx.fillStyle = cz.akcent ? kolorAkcentu : kolor; ctx.fillText(cz.t, px, py);
            if (cz.akcent) { od ??= px; koniec = px + cz.w; }
            px += cz.w;
          }
          px += uklad.spacja;
        }
        if (podkresl > 0 && od !== null) { ctx.fillStyle = kolorAkcentu; rr(od, py + interlinia * 0.12, (koniec - od) * podkresl, interlinia * 0.07, interlinia * 0.035); ctx.fill(); }
      });
      ctx.globalAlpha = 1;
      return y + uklad.linie.length * interlinia;
    };

    // ── Robot ──
    function robot(p, t, ciemne, dy = 0) {
      const korpus = mix(K.grafit, K.kreda, ciemne), staw = mix(K.staw, K.stawJasny, ciemne);
      const akcent = mix(K.morska, K.mieta, ciemne), znak = mix(K.kreda, K.grafit, ciemne);
      const bob = Math.sin(t * 2.2) * 3;
      const mrugniecie = t % 3.4 > 3.26 ? 0.12 : 1;
      const fala = p.machanie;
      const rhx = p.rhx + Math.sin(t * 9) * 12 * fala, rhy = p.rhy + Math.cos(t * 9) * 4 * fala;

      ctx.save();
      ctx.translate(p.x, PODLOGA + dy); ctx.scale(p.skala, p.skala); ctx.translate(-200, -406);
      ctx.fillStyle = `rgba(0,0,0,${0.09 + 0.1 * ciemne})`;
      ctx.beginPath(); ctx.ellipse(200, 408, 96, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = staw; rr(162, 326 + bob, 24, 62 - bob, 6); ctx.fill(); rr(214, 326 + bob, 24, 62 - bob, 6); ctx.fill();
      ctx.fillStyle = korpus; rr(148, 382, 50, 24, 12); ctx.fill(); rr(202, 382, 50, 24, 12); ctx.fill();

      ctx.translate(0, bob);
      if (fala > 0.5) {
        ctx.save(); ctx.translate(rhx - 316, rhy - 180);
        ctx.strokeStyle = akcent; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.globalAlpha = (fala - 0.5) * 2 * (0.55 + 0.45 * Math.sin(t * 9));
        ctx.stroke(new Path2D('M346 152 q14 -10 12 -28 M362 180 q22 -8 30 -30'));
        ctx.restore();
      }
      ctx.strokeStyle = korpus; ctx.lineWidth = 18; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(138, 242); ctx.quadraticCurveTo(p.lcx, p.lcy, p.lhx, p.lhy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(262, 242); ctx.quadraticCurveTo(p.rcx, p.rcy, rhx, rhy); ctx.stroke();
      ctx.fillStyle = K.mieta;
      ctx.beginPath(); ctx.arc(p.lhx, p.lhy, 15, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(rhx, rhy, 15, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = staw; rr(186, 196, 28, 22, 4); ctx.fill();
      ctx.fillStyle = korpus; rr(138, 212, 124, 126, 30); ctx.fill();
      ctx.save(); ctx.translate(176, 244); ctx.scale(0.75, 0.75);
      ctx.fillStyle = K.mieta; ctx.beginPath(); ctx.arc(44, 15, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = znak; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(ZNAK);
      ctx.strokeStyle = K.mieta; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(12, 45); ctx.lineTo(28, 45); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = staw;
      ctx.beginPath(); ctx.arc(138, 242, 13, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(262, 242, 13, 0, Math.PI * 2); ctx.fill();

      // Głowa
      ctx.translate(200, 200); ctx.rotate((p.tilt * Math.PI) / 180); ctx.translate(-200, -200);
      ctx.strokeStyle = korpus; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(200, 98); ctx.lineTo(200, 72); ctx.stroke();
      ctx.fillStyle = akcent; ctx.beginPath(); ctx.arc(200, 60, 13, 0, Math.PI * 2); ctx.fill();
      rr(116, 130, 16, 36, 8); ctx.fill(); rr(268, 130, 16, 36, 8); ctx.fill();
      ctx.fillStyle = korpus; rr(128, 96, 144, 106, 32); ctx.fill();
      ctx.fillStyle = K.ekran; rr(144, 112, 112, 74, 22); ctx.fill();

      const oko = (x, otwarcie) => {
        const h = Math.max(5, 28 * otwarcie * mrugniecie);
        rr(x + p.look, 144 - h / 2 + p.lookY, 16, h, Math.min(8, h / 2)); ctx.fill();
      };
      ctx.fillStyle = K.mieta; ctx.globalAlpha = 1 - p.radosc;
      oko(170, p.okoL); oko(214, p.okoP);
      ctx.strokeStyle = K.mieta; ctx.lineWidth = 7; ctx.lineCap = 'round';
      const sz = 8 + 4 * p.usmiech;
      ctx.beginPath(); ctx.moveTo(200 - sz + p.look, 170); ctx.quadraticCurveTo(200 + p.look, 170 + 9 * p.usmiech, 200 + sz + p.look, 170); ctx.stroke();
      ctx.globalAlpha = p.radosc;
      ctx.stroke(new Path2D('M168 148 q10 -16 20 0 M212 148 q10 -16 20 0'));
      ctx.fill(new Path2D('M184 164 Q200 184 216 164 Z'));
      ctx.globalAlpha = 1;
      ctx.restore();
    }

    // ── Rekwizyty ──
    const karta = (x, y, w, h, alfa) => {
      ctx.globalAlpha = alfa;
      ctx.shadowColor = 'rgba(46,55,66,0.14)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
      ctx.fillStyle = K.bialy; rr(x, y, w, h, 28); ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      ctx.strokeStyle = K.linia; ctx.lineWidth = 4; rr(x, y, w, h, 28); ctx.stroke();
    };
    const pasek = (x, y, w, alfa = 0.3, h = 16) => { ctx.fillStyle = `rgba(46,55,66,${alfa})`; rr(x, y, w, h, h / 2); ctx.fill(); };

    const REKWIZYTY = {
      pytajnik(lokalny, wyjscie, p, akcent) {
        const k = easeBack((lokalny - 0.5) / 0.5);
        if (lokalny < 0.5) return;
        ctx.save(); ctx.globalAlpha = clamp(k) * wyjscie;
        const m = p.skala / BAZA.skala; // pytajnik trzyma się głowy robota, także gdy robot jest mniejszy
        ctx.translate(p.x + 250 * m, PODLOGA - 282 * p.skala + Math.sin(lokalny * 2.4) * 10); ctx.scale(k * m, k * m); ctx.rotate(0.14);
        ctx.fillStyle = akcent; ctx.font = '700 300px Oxanium'; ctx.textAlign = 'center'; ctx.fillText('?', 0, 0);
        ctx.restore();
      },
      kroki(lokalny, wyjscie) {
        const wejscie = easeOut((lokalny - 0.3) / 0.5), x = 590 + (1 - wejscie) * 80, y = 1010;
        karta(x, y, 394, 450, wejscie * wyjscie);
        ctx.fillStyle = K.grafit; ctx.font = '700 36px Oxanium'; ctx.textAlign = 'left'; ctx.fillText('Instrukcja', x + 36, y + 70);
        [0, 1, 2].forEach((i) => {
          const k = easeOut((lokalny - 0.9 - i * 0.55) / 0.4), ry = y + 118 + i * 104;
          ctx.globalAlpha = k * wyjscie;
          ctx.strokeStyle = K.morska; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x + 66, ry + 34, 28, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = K.morska; ctx.font = '700 32px Oxanium'; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), x + 66, ry + 45);
          pasek(x + 116, ry + 14, 230 - i * 30); pasek(x + 116, ry + 44, 150 + i * 20, 0.16);
        });
        ctx.textAlign = 'left'; ctx.globalAlpha = 1;
      },
      przyklady(lokalny, wyjscie) {
        [[600, 1110, -0.12], [706, 1050, 0.05], [790, 1150, 0.16]].forEach(([x, y, obrot], i) => {
          const k = easeOut((lokalny - 0.5 - i * 0.5) / 0.6);
          if (k <= 0) return;
          ctx.save(); ctx.translate(x + 105 + (1 - k) * 520, y + 135); ctx.rotate(obrot * k);
          karta(-105, -135, 210, 270, k * wyjscie);
          pasek(-75, -100, 110, 0.55, 18); pasek(-75, -56, 150); pasek(-75, -24, 120, 0.18); pasek(-75, 8, 150); pasek(-75, 40, 90, 0.18);
          ctx.fillStyle = K.morska; rr(-75, 78, 84, 24, 12); ctx.fill();
          ctx.restore();
        });
        const k = easeBack((lokalny - 3.3) / 0.45);
        if (lokalny > 3.3) {
          ctx.save(); ctx.font = '800 38px Nunito';
          const napis = 'reguła znaleziona', w = ctx.measureText(napis).width + 118;
          ctx.translate(790, 1478); ctx.scale(k, k); ctx.globalAlpha = clamp(k) * wyjscie;
          ctx.fillStyle = K.morska; rr(-w / 2, -40, w, 80, 40); ctx.fill();
          ctx.strokeStyle = K.bialy; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          ctx.beginPath(); ctx.moveTo(-w / 2 + 34, 0); ctx.lineTo(-w / 2 + 48, 14); ctx.lineTo(-w / 2 + 72, -14); ctx.stroke();
          ctx.fillStyle = K.bialy; ctx.textAlign = 'left'; ctx.fillText(napis, -w / 2 + 90, 13);
          ctx.restore();
        }
        ctx.globalAlpha = 1;
      },
      faktura(lokalny, wyjscie) {
        const wejscie = easeOut((lokalny - 0.3) / 0.5), x = 590 + (1 - wejscie) * 80, y = 990;
        karta(x, y, 394, 500, wejscie * wyjscie);
        ctx.fillStyle = K.grafit; ctx.font = '700 36px Oxanium'; ctx.textAlign = 'left'; ctx.fillText('Faktura', x + 36, y + 70);
        pasek(x + 36, y + 104, 200); pasek(x + 36, y + 136, 260, 0.16); pasek(x + 36, y + 168, 170, 0.16);
        [['Kwota', 2.0, 150], ['Termin', 3.0, 120]].forEach(([nazwa, kiedy, szer], i) => {
          const ry = y + 226 + i * 118, k = easeOut((lokalny - kiedy) / 0.35);
          ctx.globalAlpha = wejscie * wyjscie;
          ctx.fillStyle = mix('#f7f6f3', '#d9f4f1', k); rr(x + 24, ry, 346, 96, 18); ctx.fill();
          ctx.strokeStyle = mix(K.linia, K.morska, k); ctx.lineWidth = 3 + 3 * k; rr(x + 24, ry, 346, 96, 18); ctx.stroke();
          ctx.fillStyle = mix(K.staw, K.morska, k); ctx.font = '800 30px Nunito'; ctx.fillText(nazwa, x + 48, ry + 58);
          pasek(x + 350 - szer, ry + 38, szer - 4, 0.3 + 0.45 * k, 20);
        });
        ctx.globalAlpha = 1;
      },
      // Ręczna robota: mail u góry, tabela na dole, komórki wypełniają się powoli, jedna z literówką.
      przepisywanie(lokalny, wyjscie) {
        const wejscie = easeOut((lokalny - 0.3) / 0.5), x = 590 + (1 - wejscie) * 80, y = 960, alfa = wejscie * wyjscie;
        zamowienie(x, y, alfa);
        strzalka(x + 197, y + 198, alfa, lokalny);
        tabela(x, y + 250, alfa, (i, j) => {
          const od = [0.6, 2.0, 3.5][i] + j * 0.28, k = clamp((lokalny - od) / 0.5); // wiersze wchodzą razem z kolejnymi zdaniami lektora
          const pomylka = i === 1 && j === 2 && lokalny > od + 0.5;
          return { k, kolor: pomylka ? K.alarm : null, drga: pomylka ? Math.sin(lokalny * 30) * 3 * clamp(1 - (lokalny - od - 0.5) / 0.6) : 0 };
        });
        ctx.globalAlpha = 1;
      },
      // To samo z narzędziem: miętowa linia czyta mail, tabela wypełnia się naraz, na końcu znaczek „gotowy wpis”.
      gotowyWpis(lokalny, wyjscie) {
        const wejscie = easeOut((lokalny - 0.3) / 0.5), x = 590 + (1 - wejscie) * 80, y = 960, alfa = wejscie * wyjscie;
        zamowienie(x, y, alfa);
        const skan = clamp((lokalny - 1.0) / 0.7);
        if (skan > 0 && skan < 1) {
          ctx.globalAlpha = alfa * 0.22; ctx.fillStyle = K.mieta; rr(x + 8, y + 8, 378, 174 * skan, 22); ctx.fill();
          ctx.globalAlpha = alfa; rr(x + 8, y + 8 + 174 * skan - 4, 378, 8, 4); ctx.fill();
        }
        strzalka(x + 197, y + 198, alfa, lokalny * 3);
        tabela(x, y + 250, alfa, () => ({ k: easeOut((lokalny - 2.4) / 0.3), kolor: K.morska, drga: 0 }));
        const k = easeBack((lokalny - 3.1) / 0.45);
        if (lokalny > 3.1) {
          ctx.save(); ctx.font = '800 38px Nunito';
          const napis = 'gotowy wpis', w = ctx.measureText(napis).width + 118;
          ctx.translate(x + 197, y + 566); ctx.scale(k, k); ctx.globalAlpha = clamp(k) * wyjscie;
          ctx.fillStyle = K.morska; rr(-w / 2, -40, w, 80, 40); ctx.fill();
          ctx.strokeStyle = K.bialy; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          ctx.beginPath(); ctx.moveTo(-w / 2 + 34, 0); ctx.lineTo(-w / 2 + 48, 14); ctx.lineTo(-w / 2 + 72, -14); ctx.stroke();
          ctx.fillStyle = K.bialy; ctx.textAlign = 'left'; ctx.fillText(napis, -w / 2 + 90, 13);
          ctx.restore();
        }
        ctx.globalAlpha = 1;
      },
      // Zegar przy głowie robota: wskazówki pędzą, godziny uciekają.
      zegar(lokalny, wyjscie, p) {
        if (lokalny < 0.4) return;
        const k = easeBack((lokalny - 0.4) / 0.5), m = p.skala / BAZA.skala, r = 108;
        ctx.save(); ctx.globalAlpha = clamp(k) * wyjscie;
        ctx.translate(p.x + 278 * m, PODLOGA - 290 * p.skala); ctx.scale(k * m, k * m);
        ctx.shadowColor = 'rgba(46,55,66,0.16)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
        ctx.fillStyle = K.bialy; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
        ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
        ctx.strokeStyle = K.grafit; ctx.lineWidth = 10; ctx.stroke();
        ctx.fillStyle = K.staw;
        for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 6); rr(-3, -r + 16, 6, i % 3 ? 12 : 22, 3); ctx.fill(); ctx.restore(); }
        const obrot = (lokalny - 0.4) * 5.2; // duża wskazówka: prawie pełny obrót na sekundę
        ctx.lineCap = 'round';
        ctx.save(); ctx.rotate(obrot / 12 + 0.9); ctx.strokeStyle = K.grafit; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -50); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.rotate(obrot); ctx.strokeStyle = K.alarm; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -78); ctx.stroke(); ctx.restore();
        ctx.fillStyle = K.grafit; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      },
      // Karta z listą z danych sceny (scena.wiersze: [nazwa, znaczek, kiedy]). Przy wierszu może wskoczyć znaczek, np. „AI” albo „Ty”.
      lista(lokalny, wyjscie, p, akcent, scena) {
        const wiersze = scena.wiersze, h = 112 + wiersze.length * 104;
        const wejscie = easeOut((lokalny - 0.3) / 0.5), x = 590 + (1 - wejscie) * 80, y = 1500 - h, alfa = wejscie * wyjscie;
        karta(x, y, 394, h, alfa);
        ctx.fillStyle = K.grafit; ctx.font = '700 36px Oxanium'; ctx.textAlign = 'left'; ctx.fillText(scena.listaTytul ?? 'Zadania', x + 36, y + 70);
        wiersze.forEach(([nazwa, znaczek, kiedy], i) => {
          const ry = y + 100 + i * 104, k = znaczek ? easeOut((lokalny - kiedy) / 0.35) : 0, ludzki = znaczek === 'Ty';
          ctx.globalAlpha = alfa;
          ctx.fillStyle = mix('#f7f6f3', ludzki ? '#e9ebee' : '#d9f4f1', k); rr(x + 20, ry, 354, 88, 18); ctx.fill();
          ctx.strokeStyle = mix(K.linia, ludzki ? K.grafit : K.morska, k); ctx.lineWidth = 3 + 2 * k; rr(x + 20, ry, 354, 88, 18); ctx.stroke();
          ctx.fillStyle = K.grafit; ctx.font = '800 29px Nunito'; ctx.textAlign = 'left'; ctx.fillText(nazwa, x + 40, ry + 54);
          if (znaczek && lokalny > kiedy) {
            const skok = easeBack((lokalny - kiedy) / 0.4);
            ctx.save(); ctx.font = '800 26px Nunito';
            const w = ctx.measureText(znaczek).width + 36;
            ctx.translate(x + 362 - w / 2, ry + 44); ctx.scale(skok, skok); ctx.globalAlpha = clamp(skok) * alfa;
            ctx.fillStyle = ludzki ? K.grafit : K.morska; rr(-w / 2, -24, w, 48, 24); ctx.fill();
            ctx.fillStyle = K.bialy; ctx.textAlign = 'center'; ctx.fillText(znaczek, 0, 9);
            ctx.restore();
          }
        });
        ctx.textAlign = 'left'; ctx.globalAlpha = 1;
      },
      // Kartka z kalendarza z dniem z danych sceny (scena.kartka).
      kartka(lokalny, wyjscie, p, akcent, scena) {
        if (lokalny < 0.4) return;
        const k = easeBack((lokalny - 0.4) / 0.5);
        ctx.save(); ctx.translate(787, 1250 + Math.sin(lokalny * 2.2) * 6); ctx.rotate(0.05 * k); ctx.scale(k, k);
        karta(-170, -200, 340, 400, clamp(k) * wyjscie);
        ctx.fillStyle = K.alarm; rr(-170, -200, 340, 100, [28, 28, 0, 0]); ctx.fill();
        ctx.fillStyle = K.bialy; ctx.font = '800 38px Nunito'; ctx.textAlign = 'center'; ctx.letterSpacing = '5px'; ctx.fillText('GRUDZIEŃ', 2, -136); ctx.letterSpacing = '0px';
        ctx.fillStyle = K.grafit; ctx.font = '700 230px Oxanium'; ctx.fillText(String(scena.kartka), 0, 142);
        ctx.restore(); ctx.textAlign = 'left'; ctx.globalAlpha = 1;
      },
    };

    // Wspólne części rekwizytów „ekran pracy”
    function zamowienie(x, y, alfa) {
      karta(x, y, 394, 190, alfa);
      ctx.strokeStyle = K.morska; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      rr(x + 34, y + 36, 56, 40, 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 36, y + 40); ctx.lineTo(x + 62, y + 60); ctx.lineTo(x + 88, y + 40); ctx.stroke();
      ctx.fillStyle = K.grafit; ctx.font = '700 34px Oxanium'; ctx.textAlign = 'left'; ctx.fillText('Zamówienie', x + 108, y + 68);
      pasek(x + 36, y + 106, 270); pasek(x + 36, y + 140, 190, 0.16);
    }
    function strzalka(x, y, alfa, faza) {
      ctx.globalAlpha = alfa; ctx.strokeStyle = K.staw; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.setLineDash([8, 12]); ctx.lineDashOffset = -faza * 26;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 34); ctx.stroke();
      ctx.setLineDash([]); ctx.lineDashOffset = 0;
      ctx.beginPath(); ctx.moveTo(x - 12, y + 26); ctx.lineTo(x, y + 40); ctx.lineTo(x + 12, y + 26); ctx.stroke();
    }
    // komorka(i, j) → { k: wypełnienie 0–1, kolor: null albo kolor wyróżnienia, drga: przesunięcie w px }
    function tabela(x, y, alfa, komorka) {
      karta(x, y, 394, 290, alfa);
      ctx.fillStyle = K.grafit; ctx.font = '700 34px Oxanium'; ctx.textAlign = 'left'; ctx.fillText('Tabela', x + 36, y + 64);
      const szer = [150, 96, 60];
      [0, 1, 2].forEach((i) => {
        const ry = y + 96 + i * 60;
        ctx.globalAlpha = alfa; ctx.fillStyle = K.linia; ctx.fillRect(x + 28, ry, 338, 3);
        let cx = x + 36;
        szer.forEach((w, j) => {
          const { k, kolor, drga } = komorka(i, j);
          if (k > 0) {
            ctx.globalAlpha = alfa * (kolor ? 0.85 : 1);
            if (kolor) { ctx.fillStyle = kolor; rr(cx + drga, ry + 22, (w - 8 * i * (j === 0 ? 1 : 0)) * k, 18, 9); ctx.fill(); }
            else pasek(cx, ry + 22, (w - 8 * i * (j === 0 ? 1 : 0)) * k, 0.34, 18);
          }
          cx += w + 20;
        });
      });
      ctx.globalAlpha = alfa;
    }

    // ── Jedna klatka ──
    function klatka(t) {
      t = clamp(t, 0, czas - 0.0001);
      let i = sceny.findIndex((s) => t < s.t + s.d); if (i < 0) i = sceny.length - 1;
      const scena = sceny[i], poprzednia = sceny[i - 1] ?? scena, lokalny = t - scena.t;
      const ostatnia = i === sceny.length - 1;
      const wyjscie = ostatnia ? 1 : clamp((scena.d - lokalny) / 0.3);
      const ciemne = (poprzednia.tlo ?? 0) + ((scena.tlo ?? 0) - (poprzednia.tlo ?? 0)) * easeInOut(lokalny / 0.5);
      const p = blend(poza(scena.pozaPrzed ?? poprzednia.poza), poza(scena.poza), easeInOut((lokalny - (scena.pozaOd ?? 0)) / 0.6));
      if (scena.radoscOd !== undefined) p.radosc = Math.max(p.radosc, easeInOut((lokalny - scena.radoscOd) / 0.3) * wyjscie);
      // Stempel (np. „BŁĄD”): w chwili uderzenia ekran drży, błyska, a robot podskakuje i kręci głową
      const odStempla = scena.stempel ? lokalny - scena.stempelOd : -1;
      if (odStempla >= 0) p.tilt += Math.sin(odStempla * 21) * 10 * clamp(1 - odStempla / 0.9);

      const tekst = mix(K.grafit, K.kreda, ciemne), akcent = mix(K.morska, K.mieta, ciemne), drugi = mix(K.staw, K.stawJasny, ciemne);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.textAlign = 'left';
      ctx.fillStyle = mix(K.kreda, K.grafit, ciemne); ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = mix(K.linia, K.liniaCiemna, ciemne); ctx.lineWidth = 120;
      ctx.beginPath(); ctx.arc(1030, 1830, 470, 0, Math.PI * 2); ctx.stroke();
      if (odStempla >= 0 && odStempla < 0.4) { const sila = 26 * (1 - odStempla / 0.4); ctx.translate(Math.sin(odStempla * 95) * sila, Math.cos(odStempla * 80) * sila * 0.6); }

      // Nagłówek: logo i numer odcinka
      ctx.save(); ctx.translate(MARGINES, 168); ctx.scale(1.1, 1.1);
      ctx.fillStyle = akcent; ctx.beginPath(); ctx.arc(44, 15, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = tekst; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(ZNAK);
      ctx.strokeStyle = akcent; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(12, 45); ctx.lineTo(28, 45); ctx.stroke();
      ctx.restore();
      ctx.font = '700 50px Oxanium'; ctx.fillStyle = akcent; ctx.fillText('my', MARGINES + 88, 226);
      ctx.fillStyle = tekst; ctx.fillText('tome', MARGINES + 88 + ctx.measureText('my').width, 226);
      ctx.font = '800 30px Nunito'; ctx.letterSpacing = '3px';
      const seria = odcinek.seria.toUpperCase(), ws = ctx.measureText(seria).width;
      ctx.strokeStyle = akcent; ctx.lineWidth = 3; rr(W - MARGINES - ws - 52, 178, ws + 52, 62, 31); ctx.stroke();
      ctx.fillStyle = akcent; ctx.fillText(seria, W - MARGINES - ws - 25, 220); ctx.letterSpacing = '0px';

      // Napisy
      let y = 400;
      if (scena.etykieta) {
        ctx.font = '800 34px Nunito'; ctx.letterSpacing = '5px'; ctx.fillStyle = akcent;
        const wejscie = easeOut(lokalny / 0.4); ctx.globalAlpha = wejscie * wyjscie;
        ctx.fillText(scena.etykieta.toUpperCase(), MARGINES, y - 10); ctx.letterSpacing = '0px'; ctx.globalAlpha = 1;
        y += 62;
      }
      const rozmiar = scena.rozmiar ?? 92, font = `700 ${rozmiar}px Oxanium`;
      const uklad = ulozTekst(scena.tytul, font, W - 2 * MARGINES);
      if (scena.hook) {
        // Hook: cały napis widać już w pierwszej klatce i lekko „uderza” w ekran. Potem stempel albo kreska pod sednem.
        const skok = 1 + 0.09 * (1 - easeOut(lokalny / 0.3));
        ctx.save(); ctx.translate(MARGINES, y + rozmiar); ctx.scale(skok, skok); ctx.translate(-MARGINES, -(y + rozmiar));
        const dol = rysujTekst(uklad, font, MARGINES, y + rozmiar * 0.8, rozmiar * 1.12, tekst, akcent, lokalny, -9, wyjscie, scena.stempel ? 0 : easeInOut((lokalny - 0.7) / 0.45));
        ctx.restore(); y = dol - rozmiar * 0.8;
      } else {
        y = rysujTekst(uklad, font, MARGINES, y + rozmiar * 0.8, rozmiar * 1.12, tekst, akcent, lokalny, 0.15, wyjscie) - rozmiar * 0.8;
      }
      if (scena.stempel) {
        if (odStempla >= 0) {
          const s = 2.8 - 1.8 * easeOut(odStempla / 0.13);
          ctx.save(); ctx.font = '800 150px Oxanium';
          const w = ctx.measureText(scena.stempel).width + 96;
          ctx.globalAlpha = clamp(odStempla / 0.05) * wyjscie; ctx.translate(MARGINES + w / 2 + 12, y + 130); ctx.rotate(-0.07); ctx.scale(s, s);
          ctx.fillStyle = K.alarm; rr(-w / 2, -100, w, 200, 26); ctx.fill();
          ctx.fillStyle = K.bialy; ctx.textAlign = 'center'; ctx.fillText(scena.stempel, 0, 54);
          ctx.restore();
        }
        y += 236;
      }
      if (scena.pod) {
        const rozmiarPod = scena.rozmiarPod ?? 50, fontPod = `${scena.hook ? 700 : 600} ${rozmiarPod}px Nunito`, ukladPod = ulozTekst(scena.pod, fontPod, W - 2 * MARGINES);
        rysujTekst(ukladPod, fontPod, MARGINES, y + rozmiarPod * 1.4, rozmiarPod * 1.32, scena.hook ? tekst : drugi, akcent, lokalny, scena.podOd ?? 0.3 + uklad.linie.length * 0.16, wyjscie);
      }

      if (scena.rekwizyt) REKWIZYTY[scena.rekwizyt](lokalny - (scena.rekwizytOd ?? 0), wyjscie * (scena.rekwizytDo === undefined ? 1 : clamp((scena.rekwizytDo - lokalny) / 0.12)), p, akcent, scena);
      const podskok = odStempla >= 0 && odStempla < 0.3 ? -52 * Math.sin((Math.PI * odStempla) / 0.3) : 0;
      robot(p, t, ciemne, (scena.hook ? (1 - easeBack(lokalny / 0.5)) * 1100 : 0) + podskok);
      if (odStempla >= 0 && odStempla < 0.16) { ctx.fillStyle = `rgba(255,255,255,${0.32 * (1 - odStempla / 0.16)})`; ctx.fillRect(-60, -60, W + 120, H + 120); }
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      // Pasek postępu
      ctx.fillStyle = mix(K.linia, K.liniaCiemna, ciemne); ctx.fillRect(0, 0, W, 12);
      ctx.fillStyle = K.mieta; ctx.fillRect(0, 0, (W * t) / czas, 12);
    }

    const fonty = () => Promise.all(['700 92px Oxanium', '600 50px Nunito', '700 50px Nunito', '800 34px Nunito'].map((f) => document.fonts.load(f, 'aąćęłńóśźż AĄĆĘŁ ?')));

    // Chwile, w których coś się dzieje na ekranie – z nich powstają efekty dźwiękowe.
    const ZDARZENIA = {
      pytajnik: [[0.5, 'pop']],
      kroki: [[0.9, 'tik'], [1.45, 'tik'], [2.0, 'tik']],
      przyklady: [[0.5, 'tik'], [1.0, 'tik'], [1.5, 'tik'], [3.3, 'pop']],
      faktura: [[2.0, 'tik'], [3.0, 'tik']],
      przepisywanie: [[0.6, 'tik'], [2.0, 'tik'], [3.5, 'tik']],
      gotowyWpis: [[1.0, 'szum'], [2.4, 'tik'], [3.1, 'pop']],
      zegar: [[0.6, 'tik'], [1.0, 'tik'], [1.4, 'tik'], [1.8, 'tik'], [2.2, 'tik'], [2.6, 'tik'], [3.0, 'tik']],
      lista: (scena) => scena.wiersze.filter((w) => w[1]).map((w) => [w[2], w[1] === 'Ty' ? 'pop' : 'tik']),
      kartka: [[0.4, 'pop']],
    };
    const zdarzeniaRekwizytu = (scena) => { const z = ZDARZENIA[scena.rekwizyt] ?? []; return typeof z === 'function' ? z(scena) : z; };
    const zdarzenia = () => sceny.flatMap((scena, i) => [
      ...(i > 0 ? [{ t: scena.t - 0.12, typ: 'szum' }] : []),
      ...(scena.hook ? [{ t: scena.t + 0.02, typ: 'uderzenie' }] : []),
      ...(scena.stempel ? [{ t: scena.t + scena.stempelOd, typ: 'blad' }] : []),
      ...(scena.poza === 'gotowe' ? [{ t: scena.t + 0.35, typ: 'dzwonek' }] : []),
      ...zdarzeniaRekwizytu(scena).map(([kiedy, typ]) => ({ t: scena.t + (scena.rekwizytOd ?? 0) + kiedy, typ })),
    ]);
    // Kulminacja: scena z puentą (poza „gotowe”). Do niej muzyka buduje napięcie, w niej je rozładowuje.
    const kulminacja = sceny.find((scena) => scena.poza === 'gotowe')?.t ?? czas * 0.7;

    // Eksport: dźwięk jako WAV, obraz klatka po klatce (PNG). Serwer z eksport.mjs składa z tego film.
    // opcje.tylkoDzwiek – bez klatek; opcje.sciezka – 'muzyka' albo 'glos', żeby sprawdzić je osobno
    async function eksport(nazwa, glosy, opcje = {}) {
      const wav = await window.Dzwiek.renderuj({ czas, zdarzenia: zdarzenia(), glosy, kulminacja, sciezka: opcje.sciezka });
      await fetch('/dzwiek', { method: 'POST', body: wav });
      const ile = opcje.tylkoDzwiek ? 0 : Math.round(czas * FPS);
      for (let i = 0; i < ile; i++) {
        klatka(i / FPS);
        const png = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
        await fetch(`/klatka?i=${i}`, { method: 'POST', body: png });
      }
      await fetch(`/koniec?nazwa=${encodeURIComponent(nazwa)}&fps=${FPS}&klatki=${ile}`, { method: 'POST' });
    }

    function graj() {
      let poczatek = performance.now(), pauza = null;
      const petla = () => { if (pauza === null) klatka(((performance.now() - poczatek) / 1000) % (czas + 1.2)); requestAnimationFrame(petla); };
      canvas.addEventListener('click', () => { if (pauza === null) pauza = performance.now(); else { poczatek += performance.now() - pauza; pauza = null; } });
      petla();
    }

    return { czas, sceny, kulminacja, klatka, fonty, eksport, graj, zdarzenia };
  }

  window.Film = Film;
})();
