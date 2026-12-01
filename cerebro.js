/* NeuroEnf — Cérebro interativo 2D (desenho original em SVG, sem dependências).
   API: window.NeuroCerebro.montar(elemento, { dados, modo: "capa"|"pagina", aoAbrirTema, nomeTema })
   Devolve { selecionar(id, lado), mostrarTerritorio(id), definirVista(v), definirHemisferio(h), fechar(), destruir() } */
(function () {
  'use strict';

  /* ---------- Geometria: Catmull-Rom -> Bézier ---------- */
  const f = n => Math.round(n * 10) / 10;
  const pt = p => f(p[0]) + ' ' + f(p[1]);
  function bz(c, i) {
    const n = c.length, p0 = c[i ? i - 1 : 0], p1 = c[i], p2 = c[i + 1], p3 = c[i + 2 < n ? i + 2 : n - 1];
    return [p1, [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6], p2];
  }
  const cb = (a, b, c) => 'C' + pt(a) + ' ' + pt(b) + ' ' + pt(c);
  function tr(c, a, b) { // trecho de uma curva partilhada, entre dois pontos (em qualquer sentido)
    const i = c.indexOf(a), j = c.indexOf(b); let s = '';
    if (i < 0 || j < 0) throw new Error('NeuroCerebro: trecho inválido');
    if (i < j) for (let k = i; k < j; k++) { const z = bz(c, k); s += cb(z[1], z[2], z[3]); }
    else for (let k = i - 1; k >= j; k--) { const z = bz(c, k); s += cb(z[2], z[1], z[0]); }
    return s;
  }
  const R = (p, ...ps) => 'M' + pt(p) + ps.map(q => typeof q[0] === 'number' ? 'L' + pt(q) : tr(q[0], q[1], q[2])).join('') + 'Z';
  function A(c) { let s = 'M' + pt(c[0]); for (let k = 0; k < c.length - 1; k++) { const z = bz(c, k); s += cb(z[1], z[2], z[3]); } return s; }
  function F(c) {
    const n = c.length, g = i => c[(i + n) % n]; let s = 'M' + pt(c[0]);
    for (let i = 0; i < n; i++) {
      const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
      s += cb([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6], p2);
    }
    return s + 'Z';
  }
  const E = p => [600 - p[0], p[1]];
  const ov = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;

  /* ---------- Realismo: amostragem, sulcos sinuosos, entalhes no contorno ---------- */
  function amostra(c, fechada, passo) {
    const n = c.length, P = passo || 3, out = [];
    const g = i => fechada ? c[((i % n) + n) % n] : c[Math.max(0, Math.min(n - 1, i))];
    const segs = fechada ? n : n - 1;
    for (let i = 0; i < segs; i++) {
      const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
      const k = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / P));
      for (let j = 0; j < k; j++) {
        const t = j / k, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map(d => .5 * (2 * p1[d] + (p2[d] - p0[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * t3)));
      }
    }
    if (!fechada) out.push(c[n - 1]);
    return out;
  }
  let semente = 1;
  const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  // sulco sinuoso: [pontos, amplitude, comprimento de onda] -> pontos amostrados
  function sinuoso(c, amp, onda) {
    const s = amostra(c, false, 3), ph = rnd() * 6.283, ph2 = rnd() * 6.283, O = onda || 24, A0 = amp == null ? 2.2 : amp, r = []; let acc = 0;
    for (let i = 0; i < s.length; i++) {
      const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      if (i) acc += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]);
      const env = Math.min(1, i / 5, (s.length - 1 - i) / 5);
      const o = A0 * env * (Math.sin(acc / O * 6.283 + ph) + .45 * Math.sin(acc / O * 15.7 + ph2));
      r.push([s[i][0] - dy / L * o, s[i][1] + dx / L * o]);
    }
    return r;
  }
  const PL = ps => 'M' + ps.map(pt).join('L');
  // contorno com pequenos entalhes onde os sulcos chegam à superfície
  function entalhar(c, fechada, sulcos, centro, prof) {
    const s = amostra(c, fechada, 2.5), D = prof || 4.5, L = 6.5;
    const ss = [].concat(...sulcos);
    const r = s.map(p => {
      let m = 1e9; ss.forEach(q => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < m) m = d; });
      const k = D * Math.exp(-(m / L) * (m / L)), dx = centro[0] - p[0], dy = centro[1] - p[1], n = Math.hypot(dx, dy) || 1;
      return [p[0] + dx / n * k, p[1] + dy / n * k];
    });
    return 'M' + r.map(pt).join('L') + (fechada ? 'Z' : '');
  }
  // contorno com pequenas ondas (folhas do cerebelo)
  function ondulado(c, centro, periodo, prof) {
    const sp = amostra(c, true, 2); let acc = 0;
    return 'M' + sp.map((p, i) => {
      if (i) acc += Math.hypot(p[0] - sp[i - 1][0], p[1] - sp[i - 1][1]);
      const k = prof * Math.pow(Math.abs(Math.sin(acc / periodo * Math.PI)), .6), dx = centro[0] - p[0], dy = centro[1] - p[1], n = Math.hypot(dx, dy) || 1;
      return pt([p[0] + dx / n * (prof - k), p[1] + dy / n * (prof - k)]);
    }).join('L') + 'Z';
  }
  // reamostrar uma linha de pontos em n pontos igualmente espaçados
  function reamostrar(ps, n) {
    const d = [0]; for (let i = 1; i < ps.length; i++) d.push(d[i - 1] + Math.hypot(ps[i][0] - ps[i - 1][0], ps[i][1] - ps[i - 1][1]));
    const L = d[d.length - 1], r = []; let j = 0;
    for (let k = 0; k < n; k++) { const t = L * k / (n - 1); while (j < d.length - 2 && d[j + 1] < t) j++; const u = (t - d[j]) / ((d[j + 1] - d[j]) || 1); r.push([ps[j][0] + (ps[j + 1][0] - ps[j][0]) * u, ps[j][1] + (ps[j + 1][1] - ps[j][1]) * u]); }
    return r;
  }
  // cerebelo cortado: árvore da vida (ramos brancos) e sulcos das folhas
  function arvoreVida(cpts, raiz, centro, periodo, evitar) {
    const sp = amostra(cpts, true, 2), ramos = [], finos = [], sulcos = []; let acc = 0; const marcas = [];
    sp.forEach((p, i) => { if (i) acc += Math.hypot(p[0] - sp[i - 1][0], p[1] - sp[i - 1][1]); marcas.push(acc); });
    const L = acc, em = t => sp[marcas.findIndex(m => m >= ((t % L) + L) % L)] || sp[sp.length - 1];
    const para = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    const curva = (a, b, k) => { const m = para(a, b, .5), dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1; return [a, [m[0] - dy / n * k, m[1] + dx / n * k], b]; };
    // sulcos das folhas: entalhes curtos a partir da superfície
    for (let t = periodo / 2; t < L; t += periodo) { const p = em(t); if (!evitar(p)) sulcos.push([p, para(p, centro, .11)]); }
    // tronco branco que entra pelo pedúnculo e se divide em ramos, ramúsculos e folhas
    const tronco = para(raiz, centro, .32); ramos.push([raiz, para(raiz, tronco, .5), tronco]);
    const nR = 6;
    for (let k = 0; k < nR; k++) {
      const t0 = L * (k + .5) / nR, p = em(t0); if (evitar(p)) continue;
      const fim = para(tronco, p, .5); ramos.push(curva(tronco, fim, k % 2 ? 5 : -5));
      for (let j = -1; j <= 1; j++) {
        const q = em(t0 + j * L / nR / 3); if (evitar(q)) continue;
        const f2 = para(fim, q, .55); finos.push(curva(fim, f2, j * 3 || 2));
        for (const o of [-1, 1]) { const r = em(t0 + j * L / nR / 3 + o * L / nR / 9); if (!evitar(r)) finos.push([f2, para(f2, r, .45), para(f2, r, .78)]); }
      }
    }
    return { ramos, finos, sulcos };
  }
  // folhas paralelas entre duas curvas (cerebelo)
  function folhas(cima, baixo, n, amp) {
    const r = [];
    for (let k = 1; k <= n; k++) { const t = k / (n + 1); r.push(sinuoso(cima.map((p, i) => [p[0] + (baixo[i][0] - p[0]) * t, p[1] + (baixo[i][1] - p[1]) * t]), amp, 14)); }
    return r;
  }

  /* ---------- Classificação por lobo/estrutura ---------- */
  const GRUPO = {
    'pre-frontal': ['frontal', 0], 'pre-motor': ['frontal', 1], 'motor-primario': ['frontal', 2], broca: ['frontal', 3], paracentral: ['frontal', 2],
    somatossensitivo: ['parietal', 2], 'parietal-superior': ['parietal', 0], 'parietal-inferior': ['parietal', 1],
    'temporal-lateral': ['temporal', 0], auditivo: ['temporal', 2], wernicke: ['temporal', 1],
    occipital: ['occipital', 0], insula: ['insula', 0], cingulo: ['limbico', 0], hipocampo: ['limbico', 1],
    'ganglios-base': ['nucleos', 0], talamo: ['diencefalo', 0], hipotalamo: ['diencefalo', 1],
    'corpo-caloso': ['branca', 0], 'capsula-interna': ['branca', 2], ventriculos: ['lcr', 0],
    cerebelo: ['cerebelo', 0], mesencefalo: ['tronco', 1], ponte: ['tronco', 0], bulbo: ['tronco', 2],
    'cortex-cerebral': ['cortex', 0], 'coroa-radiada': ['branca', 1]
  };
  const GRUPOS = {
    cortex: ['Córtex cerebral', 'Córtex'], frontal: ['Lobo frontal', 'Frontal'], parietal: ['Lobo parietal', 'Parietal'], temporal: ['Lobo temporal', 'Temporal'],
    occipital: ['Lobo occipital', 'Occipital'], insula: ['Ínsula', 'Ínsula'], limbico: ['Sistema límbico', 'Límbico'],
    nucleos: ['Núcleos da base', 'Núcleos da base'], diencefalo: ['Diencéfalo', 'Tálamo e hipotálamo'],
    branca: ['Substância branca', 'Substância branca'], lcr: ['Ventrículos (LCR)', 'Ventrículos'],
    cerebelo: ['Cerebelo', 'Cerebelo'], tronco: ['Tronco cerebral', 'Tronco cerebral']
  };
  const NOMES = {
    'pre-frontal': 'Córtex pré-frontal', 'motor-primario': 'Área motora primária', 'pre-motor': 'Área pré-motora', broca: 'Área de Broca',
    somatossensitivo: 'Área somatossensitiva primária', 'parietal-superior': 'Lóbulo parietal superior', 'parietal-inferior': 'Lóbulo parietal inferior',
    auditivo: 'Córtex auditivo primário', wernicke: 'Área de Wernicke', 'temporal-lateral': 'Córtex temporal lateral', occipital: 'Córtex visual (occipital)',
    insula: 'Ínsula', cerebelo: 'Cerebelo', mesencefalo: 'Mesencéfalo', ponte: 'Ponte', bulbo: 'Bulbo raquidiano', 'corpo-caloso': 'Corpo caloso',
    cingulo: 'Giro do cíngulo', paracentral: 'Lóbulo paracentral', talamo: 'Tálamo', hipotalamo: 'Hipotálamo', hipocampo: 'Hipocampo',
    'ganglios-base': 'Gânglios da base', 'capsula-interna': 'Cápsula interna', ventriculos: 'Ventrículos',
    'cortex-cerebral': 'Córtex cerebral', 'coroa-radiada': 'Coroa radiada (substância branca)'
  };
  const TERR = { aca: ['Artéria cerebral anterior', 'ACA', 'aca'], acm: ['Artéria cerebral média', 'ACM', 'acm'], acp: ['Artéria cerebral posterior', 'ACP', 'acp'], vertebrobasilar: ['Sistema vertebrobasilar', 'VB', 'vb'] };
  const LOBO = { cortex: 'Córtex cerebral', frontal: 'Lobo frontal', parietal: 'Lobo parietal', temporal: 'Lobo temporal', occipital: 'Lobo occipital', insula: 'Ínsula', limbico: 'Sistema límbico',
    profundas: 'Estruturas profundas', comissural: 'Substância branca comissural', ventriculos: 'Ventrículos (LCR)', cerebelo: 'Cerebelo', tronco: 'Tronco cerebral' };
  const VISTAS = [['lateral', 'Lateral'], ['medial', 'Medial'], ['profundas', 'Profundas']];

  /* ---------- Desenho: vista lateral (hemisfério esquerdo, frente à esquerda) ---------- */
  function vistaLateral() {
    const N = [192, 252], F0 = [44, 206], PreCt = [300, 14], Jifs = [255, 192], PreCb = [250, 238], Ct = [340, 14], Cb = [282, 230],
      PostCt = [378, 16], Jips = [346, 128], PostCb = [318, 221], Se = [392, 206], PMt = [250, 14], Jpm = [216, 194], Ba = [160, 200],
      POt = [490, 40], Jipo = [466, 135], Jst = [452, 222], Jsts = [449, 248], POb = [428, 372], Aua = [262, 253], Aup = [336, 236], Ab = [250, 289], Wb = [324, 276];
    const OUT = [N, [165, 256], [120, 257], [82, 250], [56, 234], F0, [47, 166], [66, 124], [100, 87], [146, 57], [204, 38], [266, 29], [326, 28], [386, 36], [441, 56], [489, 88], [527, 132], [551, 183], [559, 231], [551, 270], [530, 298], [494, 316], [448, 328], [398, 337], [342, 342], [286, 341], [236, 332], [198, 317], [172, 298], [160, 280], [166, 268], [180, 260], N];
    const SILS = [N, [220, 245], PreCb, Cb, PostCb, [352, 212], Se], SILI = [N, [222, 256], Aua, [296, 248], Aup, [374, 220], Se];
    const PREC = [PreCt, [292, 40], [282, 76], [272, 112], [262, 150], Jifs, PreCb], CS = [Ct, [332, 40], [320, 72], [314, 104], [302, 140], [296, 176], [288, 206], Cb];
    const POSTC = [PostCt, [370, 44], [358, 82], Jips, [336, 160], [328, 190], PostCb], IFS = [Jifs, Jpm, Ba], PM = [PMt, [243, 40], [234, 80], [226, 120], [220, 160], Jpm], BA = [Ba, [168, 228], N];
    const IPS = [Jips, [385, 121], [425, 124], Jipo], PO = [POt, [478, 84], Jipo, [458, 180], Jst, Jsts, [440, 290], [432, 326], POb], PT = [Se, [422, 212], Jst];
    const STS = [[188, 286], [220, 290], Ab, [295, 284], Wb, [392, 258], [428, 250], Jsts], XA = [Aua, Ab], XP = [Aup, Wb];
    const MP1 = [334, 368], MP2 = [390, 366], PB1 = [338, 428], PB2 = [386, 424], B1 = [348, 478], B2 = [376, 478];
    const MPB = [MP1, [362, 371], MP2], PBB = [PB1, [362, 429], PB2], PA = [MP1, [316, 380], [305, 401], [314, 422], PB1], PP = [PB2, [390, 398], MP2];
    const BA1 = [PB1, [343, 450], B1], BP = [PB2, [381, 450], B2];
    const TC = q => q.map(p => [f(470 + (p[0] - 470) * 1.1 - 4), f(366 + (p[1] - 366) * 1.1 - 10)]);
    const cer = ondulado(TC([[396, 318], [440, 306], [490, 300], [530, 306], [548, 326], [546, 356], [528, 388], [496, 412], [456, 424], [420, 420], [398, 404], [394, 378], [396, 348]]), [474, 368], 11, 2.2);
    const mes = R(MP1, [MPB, MP1, MP2], [392, 322], [338, 318], [330, 342]), pon = R(MP1, [PA, MP1, PB1], [PBB, PB1, PB2], [PP, PB2, MP2], [MPB, MP2, MP1]), bul = R(PB1, [BA1, PB1, B1], B2, [BP, B2, PB2], [PBB, PB2, PB1]);
    semente = 11;
    const SMA = [PREC, CS, POSTC, [Jifs, Jpm, Ba], BA, IPS, STS, SILS, SILI].map(c => amostra(c, false, 3));
    const SME = [
      [[[288, 64], [252, 68], [210, 72], [168, 80], [130, 98], [100, 124]], 2.6], [[[244, 128], [212, 132], [178, 140], [146, 152]], 2.4], [[[128, 162], [100, 170], [76, 186]], 2],
      [[[160, 200], [126, 196], [94, 190], [72, 200]], 2], [[[226, 70], [220, 98]], 1.4], [[[184, 77], [192, 106]], 1.4], [[[140, 92], [150, 118]], 1.2], [[[200, 196], [194, 168]], 1.2],
      [[[72, 232], [112, 242], [150, 246]], 1.5], [[[192, 250], [160, 242]], 1], [[[228, 243], [234, 214]], 1], [[[262, 34], [256, 56]], 1], [[[150, 56], [160, 76]], 1],
      [[[392, 90], [420, 98], [446, 116]], 2], [[[430, 60], [448, 88]], 1.4], [[[398, 40], [404, 70]], 1.2], [[[392, 206], [404, 190], [408, 170], [400, 154]], 1.6],
      [[[449, 248], [454, 226], [450, 200], [440, 184]], 1.6], [[[466, 170], [478, 196]], 1.2], [[[466, 135], [484, 142], [500, 160]], 1.6], [[[352, 190], [366, 172]], 1],
      [[[196, 310], [240, 316], [290, 320], [340, 318], [390, 310], [430, 300], [462, 292]], 2.6], [[[250, 292], [258, 310]], 1], [[[330, 282], [322, 302]], 1], [[[400, 262], [408, 282]], 1],
      [[[226, 322], [240, 336]], 1], [[[176, 284], [190, 298]], 1], [[[300, 324], [312, 338]], 1],
      [[[478, 200], [512, 206], [542, 222]], 2], [[[482, 268], [512, 262], [542, 270]], 2], [[[500, 112], [520, 146], [530, 180]], 1.8], [[[488, 236], [520, 238], [552, 246]], 1.6], [[[524, 290], [540, 300]], 1]
    ].map(([c, a]) => sinuoso(c, a));
    const out = entalhar(OUT, false, SMA.concat(SME), [300, 190], 4) + 'Z';
    const FOL = folhas(TC([[398, 336], [440, 318], [490, 312], [530, 318], [550, 336]]), TC([[398, 404], [424, 424], [462, 430], [506, 414], [542, 368]]), 15, .5);
    const ACAb = [[48, 150], [78, 108], [124, 80], [190, 64], [262, 58], [338, 58], [404, 66], [452, 84], [484, 108]];
    const ACPb = [[484, 108], [472, 150], [464, 200], [456, 248], [440, 290], [400, 318], [340, 326], [280, 326], [226, 316], [196, 302]];
    return {
      vb: 480,
      camadas: [
        { reg: [['cerebelo', cer], ['mesencefalo', mes], ['ponte', pon], ['bulbo', bul]],
          decor: [['nc-fibra', [[322, 392], [350, 395], [386, 392]]], ['nc-fibra', [[320, 408], [350, 411], [386, 409]]]].map(([c, p]) => [c, A(p)]),
          relevo: { area: cer, menor: FOL, maior: [FOL[7]], fino: true, extra: mes + pon + bul, bordas: [mes, pon, bul] },
          luz: cer },
        { clip: out, base: out, contorno: out, luz: out,
          reg: [
            ['pre-frontal', R(PMt, [PM, PMt, Jpm], [IFS, Jpm, Ba], [BA, Ba, N], [OUT, N, F0], [8, 206], [8, 4], [250, 4])],
            ['pre-motor', R(PMt, [PM, PMt, Jpm], [IFS, Jpm, Jifs], [PREC, Jifs, PreCt])],
            ['broca', R(Ba, [IFS, Ba, Jifs], [PREC, Jifs, PreCb], [SILS, PreCb, N], [BA, N, Ba])],
            ['motor-primario', R(PreCt, [PREC, PreCt, PreCb], [SILS, PreCb, Cb], [CS, Cb, Ct])],
            ['somatossensitivo', R(Ct, [CS, Ct, Cb], [SILS, Cb, PostCb], [POSTC, PostCb, PostCt])],
            ['parietal-superior', R(PostCt, [POSTC, PostCt, Jips], [IPS, Jips, Jipo], [PO, Jipo, POt])],
            ['parietal-inferior', R(Jips, [POSTC, Jips, PostCb], [SILS, PostCb, Se], [PT, Se, Jst], [PO, Jst, Jipo], [IPS, Jipo, Jips])],
            ['occipital', R(POt, [PO, POt, POb], [600, 372], [600, 8], [490, 8])],
            ['wernicke', R(Aup, [SILI, Aup, Se], [PT, Se, Jst], [PO, Jst, Jsts], [STS, Jsts, Wb], [XP, Wb, Aup])],
            ['auditivo', R(Aua, [SILI, Aua, Aup], [XP, Aup, Wb], [STS, Wb, Ab], [XA, Ab, Aua])],
            ['temporal-lateral', R(N, [SILI, N, Aua], [XA, Aua, Ab], [STS, Ab, Jsts], [PO, Jsts, POb], [140, 372], [140, 261])],
            ['insula', R(N, [SILS, N, Se], [SILI, Se, N])]
          ],
          relevo: { area: out, maior: SMA, menor: SME, fundos: [R(N, [SILS, N, Se], [SILI, Se, N])] } }
      ],
      terr: {
        acm: ['M0 0H600V480H0Z', 1], aca: ['M8 150L48 150' + tr(ACAb, ACAb[0], ACAb[8]) + 'L484 0L8 0Z', 1],
        acp: ['M600 0L484 0L484 108' + tr(ACPb, ACPb[0], ACPb[9]) + 'L150 420L600 420Z', 1], vertebrobasilar: [cer + mes + pon + bul, 0]
      },
      rot: { aca: [250, 46], acm: [210, 160], acp: [514, 232], vertebrobasilar: [478, 380] }
    };
  }

  /* ---------- Vista medial (corte sagital; frente à esquerda = hemisfério direito) ---------- */
  function vistaMedial() {
    const Nm = [226, 266], F0 = [44, 206], Ro = [208, 236], Sp = [404, 200], Cg0 = [214, 258], Jpcs = [288, 86], Jmr = [372, 94], Io = [440, 198];
    const PCSt = [300, 6], MRt = [394, 6], POtM = [480, 22], Jpc2 = [462, 178], Jcp = [456, 218], OHb = [430, 370];
    const OUTM = [Nm, [196, 264], [160, 262], [118, 258], [80, 250], [56, 234], F0, [47, 166], [66, 124], [100, 87], [146, 57], [204, 38], [266, 29], [326, 28], [386, 36], [441, 56], [489, 88], [527, 132], [551, 183], [559, 231], [548, 266], [522, 290], [482, 302], [440, 306], [400, 307], [360, 310], [320, 314], [284, 312], [252, 304], [228, 294], [214, 282], [216, 272], Nm];
    const CCO = [Ro, [184, 214], [178, 186], [190, 158], [220, 137], [262, 124], [310, 119], [356, 123], [392, 136], [413, 157], [417, 182], Sp];
    const CCI = [Sp, [392, 188], [388, 166], [362, 150], [312, 142], [264, 146], [228, 157], [208, 176], [203, 198], [210, 220], Ro];
    const CG = [Cg0, [186, 246], [160, 214], [150, 178], [160, 140], [188, 110], [232, 92], Jpcs, [330, 86], Jmr, [402, 108], [426, 128], [438, 160], Io];
    const PCS = [Jpcs, [292, 60], [298, 30], PCSt], MR = [Jmr, [382, 70], [388, 44], MRt], POm = [POtM, [472, 78], [466, 128], Jpc2, Jcp];
    const OH = [Jcp, [446, 250], [438, 290], [432, 330], OHb], HUP = [Nm, [250, 282], [290, 284], [336, 272], [370, 252], [392, 228], Sp];
    const MT1 = [380, 224], MT2 = [304, 234], MPm1 = [312, 286], MPm2 = [366, 282], PBm1 = [306, 354], PBm2 = [354, 350], BB1 = [318, 446], BB2 = [348, 446];
    const MES_T = [MT1, [354, 227], [326, 231], MT2], MES_A = [MT2, [303, 256], [307, 274], MPm1], MPB = [MPm1, [340, 288], MPm2];
    const MES_P = [MPm2, [378, 274], [388, 262], [384, 250], [388, 236], MT1], PAm = [MPm1, [298, 298], [291, 320], [294, 342], PBm1], PBB = [PBm1, [330, 356], PBm2];
    const PPm = [PBm2, [358, 322], [362, 298], MPm2], BAm = [PBm1, [312, 382], [316, 412], BB1], BPm = [PBm2, [356, 382], [352, 412], BB2];
    semente = 23;
    const CAL = [[556, 238], [522, 236], [488, 228], [456, 218], [440, 224]];
    const SMA = [CG, PCS, MR, POm, CAL, CCO].map(c => amostra(c, false, 3));
    const SME = [
      [[[70, 130], [94, 142]], 1.2], [[[118, 74], [130, 98]], 1.2], [[[170, 48], [178, 74]], 1.2], [[[236, 34], [240, 62]], 1.2], [[[86, 212], [124, 218], [160, 232]], 1.6],
      [[[100, 180], [112, 156], [130, 134], [156, 116]], 2], [[[58, 196], [74, 186]], 1], [[[200, 66], [228, 64], [256, 62]], 1.6],
      [[[420, 58], [428, 98]], 1.4], [[[398, 146], [420, 150], [436, 164]], 1.4], [[[452, 70], [446, 112]], 1.2],
      [[[506, 140], [520, 186]], 1.6], [[[480, 128], [494, 172]], 1.4], [[[530, 120], [546, 160]], 1.2],
      [[[460, 252], [500, 258], [542, 254]], 1.8], [[[476, 280], [520, 276]], 1.4], [[[226, 288], [262, 298], [300, 300]], 1.4], [[[330, 300], [370, 296], [410, 296]], 1.6]
    ].map(([c, a]) => sinuoso(c, a));
    const out = entalhar(OUTM, false, SMA.concat(SME), [300, 180], 4) + 'Z';
    const CERM = [[392, 296], [420, 314], [468, 316], [514, 314], [542, 330], [548, 360], [532, 396], [498, 422], [452, 434], [414, 428], [392, 412], [384, 390], [396, 368], [414, 342], [400, 318]];
    const cer = ondulado(CERM, [466, 372], 9, 3);
    const AV = arvoreVida(CERM, [404, 362], [466, 372], 9, p => p[0] < 412 && p[1] > 330 && p[1] < 420);
    const VEN = [R(Sp, [CCI, Sp, Ro], [212, 252], Nm, [HUP, Nm, Sp]), F([[360, 292], [396, 296], [420, 340], [398, 372], [354, 352]])];
    const CC = R(Ro, [CCO, Ro, Sp], [CCI, Sp, Ro]);
    const TAL = F([[282, 196], [298, 179], [324, 172], [352, 178], [368, 192], [366, 210], [346, 221], [314, 224], [290, 216]]);
    const HIPO = F([[250, 226], [274, 222], [288, 230], [293, 250], [286, 266], [268, 270], [250, 266], [240, 250]]);
    const ccE = reamostrar(amostra(CCO, false, 3), 60), ccI = reamostrar(amostra(CCI, false, 3).reverse(), 60);
    const ESTRIAS = [.35, .7].map(t => ccE.map((p, i) => [p[0] + (ccI[i][0] - p[0]) * t, p[1] + (ccI[i][1] - p[1]) * t]).slice(3, -3));
    const mes = R(MT1, [MES_T, MT1, MT2], [MES_A, MT2, MPm1], [MPB, MPm1, MPm2], [MES_P, MPm2, MT1]);
    const pon = R(MPm1, [PAm, MPm1, PBm1], [PBB, PBm1, PBm2], [PPm, PBm2, MPm2], [MPB, MPm2, MPm1]), bul = R(PBm1, [BAm, PBm1, BB1], BB2, [BPm, BB2, PBm2], [PBB, PBm2, PBm1]);
    const a0 = [420, 188], t1 = [304, 172], t2 = [196, 272];
    const TB = [a0, [400, 176], [380, 168], [340, 166], t1, [284, 192], [288, 216], [306, 236], [310, 260], [300, 276], [262, 282], [232, 280], t2];
    const ACAf = [t1, [280, 186], [254, 204], [236, 222], [228, 250], Nm];
    return {
      vb: 480,
      camadas: [
        { clip: out, base: out, contorno: out, luz: out,
          reg: [
            ['pre-frontal', R(Cg0, [CG, Cg0, Jpcs], [PCS, Jpcs, PCSt], [8, 6], [8, 206], F0, [OUTM, F0, Nm])],
            ['cingulo', R(Cg0, [CG, Cg0, Io], Sp, [CCO, Sp, Ro])],
            ['paracentral', R(Jpcs, [CG, Jpcs, Jmr], [MR, Jmr, MRt], PCSt, [PCS, PCSt, Jpcs])],
            ['parietal-superior', R(Jmr, [MR, Jmr, MRt], POtM, [POm, POtM, Jpc2], Io, [CG, Io, Jmr])],
            ['occipital', R(POtM, [POm, POtM, Jcp], [OH, Jcp, OHb], [600, 370], [600, 6])],
            ['hipocampo', R(Sp, Io, Jpc2, [POm, Jpc2, Jcp], [OH, Jcp, OHb], [190, 370], [196, 270], Nm, [HUP, Nm, Sp])]
          ],
          relevo: { area: out, maior: SMA, menor: SME } },
        { antes: [['nc-medula', 'M321 440L345 440L344 480L322 480Z']],
          reg: [['ventriculos', VEN], ['corpo-caloso', CC], ['talamo', TAL], ['hipotalamo', HIPO], ['mesencefalo', mes], ['ponte', pon], ['bulbo', bul], ['cerebelo', cer]],
          decor: [['nc-fornix', A([[398, 184], [362, 160], [312, 156], [270, 162], [246, 180], [240, 204], [246, 222]])]].concat(AV.ramos.map(q => ['nc-arvore', A(q)]), AV.finos.map(q => ['nc-arvore nc-arvore-f', A(q)])).concat([['nc-lcr-l', A([[322, 236], [338, 252], [352, 268], [362, 288]])],
            ['nc-branca-d', ov(246, 226, 4.5, 4.5)], ['nc-branca-d', ov(232, 273, 11, 5)], ['nc-hipofise', 'M262 272L258 290' + ov(256, 298, 13, 8)], ['nc-pineal', ov(390, 213, 6, 4)], ['nc-aderencia', ov(322, 198, 10, 7)]]),
          relevo: { area: VEN.join('') + CC + TAL + HIPO + cer + mes + pon + bul, menor: AV.sulcos, finas: ESTRIAS, bordas: [CC, TAL, HIPO, mes, pon, bul, cer], tipo: 'f' } }
      ],
      terr: {
        aca: [R(POtM, [POm, POtM, Jpc2], a0, [TB, a0, t1], [ACAf, t1, Nm], [OUTM, Nm, F0], [8, 206], [8, 6]), 1],
        acp: [R(POtM, [600, 6], [600, 420], [190, 420], t2, [TB, t2, a0], Jpc2, [POm, Jpc2, POtM]), 1],
        vertebrobasilar: [cer + mes + pon + bul, 0]
      },
      rot: { aca: [120, 170], acp: [510, 200], vertebrobasilar: [478, 380] }
    };
  }

  /* ---------- Corte coronal (estruturas profundas; visto de frente: direito à esquerda) ---------- */
  function vistaCoronal() {
    const SL = [[300, 56], [292, 44], [258, 30], [204, 31], [150, 47], [104, 82], [72, 130], [56, 186], [54, 236], [58, 262], [86, 275], [58, 288], [56, 310], [58, 340], [70, 370], [94, 398], [128, 414], [170, 418], [206, 406], [230, 388], [242, 366], [246, 346], [244, 326], [252, 310], [266, 300], [284, 296], [300, 296]];
    const sim = (pts, fn) => [fn(pts), fn(pts.map(E))];
    semente = 37;
    // Sulcos gerados ao longo do contorno: entradas a cada ~20 px, profundidade variável, alguns ramificados
    const SW = [], SWC = [];
    {
      const borda = amostra(SL, false, 2); let acc = 0, prox = 18;
      for (let i = 1; i < borda.length - 1; i++) {
        acc += Math.hypot(borda[i][0] - borda[i - 1][0], borda[i][1] - borda[i - 1][1]);
        if (acc < prox) continue;
        const p = borda[i];
        if ((p[0] > 222 && p[1] > 290) || Math.hypot(p[0] - 70, p[1] - 276) < 22 || (p[0] > 284 && p[1] < 150)) { prox = acc + 6; continue; }
        prox = acc + 26 + rnd() * 10;
        const t = [borda[i + 1][0] - borda[i - 1][0], borda[i + 1][1] - borda[i - 1][1]], n = Math.hypot(t[0], t[1]) || 1;
        const cima = p[1] < 276, c = cima ? [222, 196] : [156, 352];
        let nx = -t[1] / n, ny = t[0] / n; if ((c[0] - p[0]) * nx + (c[1] - p[1]) * ny < 0) { nx = -nx; ny = -ny; }
        const fundo = (cima ? 44 : 32) + rnd() * 22, curv = (rnd() - .5) * 16;
        const m = [p[0] + nx * fundo * .5 - ny * curv * .5, p[1] + ny * fundo * .5 + nx * curv * .5], e = [p[0] + nx * fundo - ny * curv, p[1] + ny * fundo + nx * curv];
        const w = sinuoso([[p[0] - nx * 3, p[1] - ny * 3], m, e], 1, 22); SW.push(w, w.map(E)); SWC.push(cima, cima);
        if (rnd() < .3) { const lado = rnd() < .5 ? 1 : -1, r0 = w[Math.floor(w.length * .55)], r1 = [r0[0] + (nx * .6 - ny * lado * .8) * fundo * .45, r0[1] + (ny * .6 + nx * lado * .8) * fundo * .45];
          const ra = sinuoso([r0, r1], .8, 12); SW.push(ra, ra.map(E)); SWC.push(cima, cima); }
      }
      // face medial (fissura inter-hemisférica): sulcos do cíngulo e paracentral
      [[92, 30], [128, 20]].forEach(([y, L]) => { const w = sinuoso([[296, y], [296 - L * .5, y + 3], [296 - L, y + 2]], 1, 14); SW.push(w, w.map(E)); SWC.push(true, true); });
    }
    const sec = entalhar(SL.concat(SL.slice(1, -1).reverse().map(E)), true, SW, [300, 230], 6);
    const pares = {
      ventriculos: [[[296, 162], [272, 164], [250, 170], [232, 180], [252, 181], [270, 185], [286, 190], [296, 192]], [[198, 322], [212, 313], [228, 311], [239, 317], [224, 318], [208, 322]]],
      'ganglios-base': [[[236, 186], [252, 183], [266, 189], [264, 198], [250, 202], [238, 197]], [[182, 196], [192, 200], [196, 230], [206, 256], [218, 280], [206, 288], [186, 266], [175, 238], [174, 212]], [[200, 206], [212, 232], [226, 258], [238, 280], [228, 284], [214, 262], [204, 236], [200, 216]]],
      'capsula-interna': [[[208, 176], [224, 176], [232, 204], [248, 230], [256, 256], [264, 280], [274, 300], [258, 302], [246, 282], [232, 258], [218, 232], [206, 204]]],
      talamo: [[[262, 210], [276, 200], [294, 200], [295, 232], [294, 264], [282, 276], [268, 272], [260, 252], [258, 230]]],
      hipocampo: [[[206, 332], [220, 324], [234, 328], [240, 340], [234, 352], [220, 356], [208, 348]]],
      insula: [[[146, 204], [154, 200], [160, 228], [160, 262], [154, 284], [144, 280], [146, 262], [148, 232]]]
    };
    // Zonas tocáveis (transparentes) por cima do desenho do corte: substância branca, lobo temporal e córtex
    const reg = [];
    const metade = A(SL) + 'Z', TEMP = 'M40 281L86 279L112 279L134 274L146 262L168 288L206 300L244 306L264 330L264 440L40 440Z';
    const FITA = A(SL.slice(0, 11)) + 'M296 56L296 140';
    const sulcosCima = l => SW.filter((w, i) => (i % 2 === (l === 'dir' ? 0 : 1)) && SWC[i]).map(PL).join('');
    const espelho = d => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => f(600 - x) + ' ' + y);
    for (const lado of ['dir', 'esq']) {
      const e = lado === 'dir' ? (d => d) : espelho;
      reg.push(['coroa-radiada', e(metade), lado, { alvo: 'area' }]);
      reg.push(['temporal-lateral', e(TEMP), lado, { alvo: 'area', clip: 1 }]);
      reg.push(['cortex-cerebral', e(FITA) + sulcosCima(lado), lado, { alvo: 'fita', clip: 1 }]);
    }
    const TRONCO = ['M264 296L300 292L336 296L340 330L338 350L262 350L260 330Z', 'M262 350L338 350L334 380L330 410L270 410L266 380Z', 'M270 410L330 410L326 430L322 478L278 478L274 430Z'];
    reg.push(['mesencefalo', TRONCO[0]], ['ponte', TRONCO[1]], ['bulbo', TRONCO[2]]);
    for (const lado of ['dir', 'esq']) {
      for (const id of ['insula', 'ganglios-base', 'capsula-interna', 'talamo', 'ventriculos', 'hipocampo']) {
        reg.push([id, pares[id].map(p => F(lado === 'dir' ? p : p.map(E))), lado]);
      }
    }
    const VENT = ['dir', 'esq'].flatMap(l => pares.ventriculos.map(p => F(l === 'dir' ? p : p.map(E))));
    const PROFD = ['dir', 'esq'].flatMap(l => ['ganglios-base', 'capsula-interna', 'talamo', 'hipocampo', 'insula'].flatMap(id => pares[id].map(p => F(l === 'dir' ? p : p.map(E)))));
    reg.push(['corpo-caloso', F([[222, 172], [244, 156], [272, 145], [300, 142], [328, 145], [356, 156], [378, 172], [366, 178], [348, 167], [326, 160], [300, 158], [274, 160], [252, 167], [234, 178]])]);
    const fis = [[86, 275], [112, 275], [132, 270], [140, 258], [142, 236], [140, 208]];
    const sd = SW.map(PL).join('') + A([[300, 50], [300, 140]]);
    const fd = sim(fis, A).join('');
    return {
      vb: 480, coronal: true,
      camadas: [
        { antes: [['nc-branca-s', sec], ['nc-cinzenta', sec, 'clip'], ['nc-cinzenta-s', sd, 'clip'], ['nc-cinzenta-s nc-fis', fd, 'clip'], ['nc-sulco', sd, 'clip'], ['nc-fissura', fd, 'clip'],
            ['nc-claustro', sim([[166, 206], [168, 240], [164, 276]], A).join('')], ['nc-lcr-d', 'M297 204h6v64h-6Z'], ['nc-branca-d', ov(300, 197, 9, 4)]],
          clipTexto: sec, contorno: sec, luz: sec, reg,
          relevo: { area: sec, extra: TRONCO.join(''), maior: SW.concat([fis, fis.map(E)].map(q => amostra(q, false, 3)), [[[300, 50], [300, 140]]]), fundos: VENT, bordas: PROFD.concat(TRONCO), tipo: 'c' },
          decor: [['nc-sulco', sim([[214, 342], [222, 334], [232, 340], [224, 348]], A).join('')]] }
      ],
      rotLados: true
    };
  }

  /* ---------- Utilitários ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const txt = v => !v ? '' : Array.isArray(v) ? '<ul>' + v.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '<p>' + esc(v) + '</p>';
  const ICO = {
    x: '<path d="M6 6l12 12M18 6L6 18"/>', seta: '<path d="M9 6l6 6-6 6"/>', olho: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    alerta: '<path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.4v.1"/>', lista: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
    cerebro: '<path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-2 5.2A3 3 0 0 0 7 17.5a2.8 2.8 0 0 0 5 1.3V5.6A2.8 2.8 0 0 0 9 4.5zM15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 2 5.2 3 3 0 0 1-3 4.8 2.8 2.8 0 0 1-5 1.3"/>',
    alca: '<path d="M7 14l5-5 5 5"/>'
  };
  const ico = (n, c) => `<svg class="nc-ico${c ? ' ' + c : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICO[n]}</svg>`;
  function terrIds(v) {
    const ids = []; String(Array.isArray(v) ? v.join(' ') : v || '').toLowerCase().replace(/\b(aca|acm|acp|vertebrobasilar|vb)\b/g, (m, x) => { x = x === 'vb' ? 'vertebrobasilar' : x; if (!ids.includes(x)) ids.push(x); return m; });
    return ids;
  }
  let cache = null, contador = 0;
  const geometria = () => cache || (cache = { lateral: vistaLateral(), medial: vistaMedial(), profundas: vistaCoronal() });

  /* ---------- Montagem ---------- */
  // Capa: atalhos para os lobos (região que abre em cada um)
  const LOBOS_CAPA = [['pre-frontal', 'Frontal'], ['temporal-lateral', 'Temporal'], ['parietal-superior', 'Parietal'], ['occipital', 'Occipital']];
  function montar(raiz, op) {
    op = op || {};
    if (typeof raiz === 'string') raiz = document.querySelector(raiz);
    const dados = op.dados || (typeof CEREBRO_DADOS !== 'undefined' ? CEREBRO_DADOS : window.CEREBRO_DADOS) || {};
    const capa = op.modo === 'capa', px = 'nc' + (++contador), G = geometria();
    const st = { vista: 'lateral', hem: 'esq', terr: false, sel: null, lado: null, selT: null };
    const reg = id => (dados.regioes && dados.regioes[id]) || {};
    const nomeReg = id => reg(id).nome || NOMES[id] || id;
    const nomeTerr = id => (dados.territorios && dados.territorios[id] && dados.territorios[id].nome) || TERR[id][0] + (id === 'vertebrobasilar' ? '' : ' (' + TERR[id][1] + ')');
    const nomeTema = id => (op.nomeTema && op.nomeTema(id)) || (dados.temas && dados.temas[id] && (dados.temas[id].titulo || dados.temas[id].nome)) || String(id).replace(/^tema-/, '').replace(/-/g, ' ').replace(/^./, c => c.toUpperCase());

    const seg = (nome, lista, atual, at) => `<div class="nc-seg" role="group" aria-label="${nome}">${lista.map(([v, r]) => `<button type="button" ${at}="${v}" aria-pressed="${v === atual}">${r}</button>`).join('')}</div>`;
    raiz.innerHTML = `<section class="nc ${capa ? 'nc--capa' : 'nc--pagina'}" aria-label="Cérebro interativo">
${capa ? '' : `<div class="nc-barra">${seg('Vista', VISTAS, 'lateral', 'data-vista')}${seg('Hemisfério', [['esq', 'Esquerdo'], ['dir', 'Direito']], 'esq', 'data-hem')}
<button type="button" class="nc-interruptor" role="switch" aria-checked="false"><span class="nc-pista" aria-hidden="true"></span>Territórios arteriais</button></div>`}
${capa ? '' : '<p class="nc-dica-pag">Toque numa região para ver a função, os sinais de lesão e o que vigiar.</p>'}
<div class="nc-corpo"><figure class="nc-palco"><div class="nc-orient" aria-hidden="true"></div><div class="nc-svg-caixa"></div>
<figcaption class="nc-legenda"></figcaption><p class="nc-vh" aria-live="polite"></p></figure>
${capa ? `<div class="nc-capa-ctl"><button type="button" class="nc-capa-hem" aria-label="Hemisfério esquerdo. Trocar de hemisfério">Hemisfério esquerdo</button>
<div class="nc-capa-lobos" role="group" aria-label="Escolher lobo">${LOBOS_CAPA.map(([id, n]) => `<button type="button" data-lobo="${id}" aria-pressed="false"><i style="background:var(--nc-${GRUPO[id][0]})"></i>${n}</button>`).join('')}</div></div>
<div class="nc-capa-info" aria-live="polite"><p class="nc-capa-txt">Toque numa região para ver a função, os sinais de lesão e o que vigiar.</p></div>
<a class="nc-btn nc-btn--prim nc-capa-explorar" href="#cerebro">${ico('cerebro')}Explorar anatomia e correlações</a>`
    : `<aside class="nc-painel" aria-label="Informação da região" tabindex="-1"></aside>`}</div>
${capa ? '' : `<button type="button" class="nc-btn nc-btn--sec nc-lista-btn" aria-expanded="false">${ico('lista')}Ver regiões em lista</button><div class="nc-lista" hidden></div>`}
<div class="nc-dica" role="tooltip" hidden></div></section>`;
    const $ = s => raiz.querySelector(s), raizNc = $('.nc'), caixa = $('.nc-svg-caixa'), painel = $('.nc-painel'), dica = $('.nc-dica'), vivo = $('.nc-vh');
    let svg = null;

    // Tema (claro/escuro): prefers-color-scheme ou classe .tema-escuro/.tema-claro no <html>
    const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null, html = document.documentElement;
    const fundoEscuro = () => { // capa sobre faixa escura: opção explícita ou deteção da cor de fundo sólida mais próxima
      if (op.sobreEscuro != null) return !!op.sobreEscuro;
      for (let n = raiz; n && n.nodeType === 1; n = n.parentElement) {
        const c = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
        if (c && (c.length < 4 || +c[3] > 0.5)) return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) < 110;
      }
      return false;
    };
    const tema = () => {
      const se = capa && fundoEscuro();
      raizNc.classList.toggle('nc--sobre-escuro', se);
      raizNc.classList.toggle('nc--escuro', !se && (html.classList.contains('tema-escuro') || (!html.classList.contains('tema-claro') && !!(mq && mq.matches))));
    };
    tema(); if (mq && mq.addEventListener) mq.addEventListener('change', tema);
    const obs = window.MutationObserver ? new MutationObserver(tema) : null; if (obs) obs.observe(html, { attributes: true, attributeFilter: ['class'] });

    function desenhar() {
      const v = G[st.vista], esp = (st.vista === 'lateral' && st.hem === 'dir') || (st.vista === 'medial' && st.hem === 'esq');
      let defs = `<filter id="${px}-s" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="2.5" stdDeviation="3" flood-color="#06101F" flood-opacity=".38"/></filter>
${[['', 2.6, 15, '.028 .034', .42, 9], ['f', 1.3, 9, '.05 .07', .1, 4.5], ['c', 1.7, 12, '.045 .055', .2, 3.2]].map(([k, bf, bc, fq, tw, ss]) => `<filter id="${px}-rel${k}" filterUnits="userSpaceOnUse" x="0" y="0" width="600" height="${v.vb}" color-interpolation-filters="sRGB">
<feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="h"/><feGaussianBlur in="h" stdDeviation="${bf}" result="hf"/><feGaussianBlur in="h" stdDeviation="${bc}" result="hc"/>
<feTurbulence type="turbulence" baseFrequency="${fq}" numOctaves="2" seed="9" result="ru"/><feColorMatrix in="ru" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${tw} 0 0 0 0" result="ra"/>
<feComposite in="ra" in2="h" operator="in" result="rb"/><feGaussianBlur in="rb" stdDeviation="1.4" result="rc"/>
<feComposite in="hf" in2="hc" operator="arithmetic" k2=".6" k3=".4" result="h2"/><feComposite in="h2" in2="rc" operator="arithmetic" k2=".8" k3="1" result="h3"/>
<feDiffuseLighting in="h3" surfaceScale="${ss}" diffuseConstant=".92" lighting-color="#fff"><feDistantLight azimuth="235" elevation="38"/></feDiffuseLighting></filter>`).join('')}
<radialGradient id="${px}-l" cx="32%" cy="20%" r="90%"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#06101F" stop-opacity=".18"/></radialGradient>`;
      let corpo = '';
      // Espelho (hemisfério oposto) aplicado a cada peça e não ao relevo: o Chrome do telemóvel calcula mal a luz
      // dentro de um grupo espelhado (ficava preta). Assim a luz vem sempre de cima e da esquerda.
      const MT = esp ? ' transform="matrix(-1 0 0 1 600 0)"' : '', M = x => x ? (esp ? `<g${MT}>${x}</g>` : x) : '';
      v.camadas.forEach((c, i) => {
        const clip = c.clip || c.clipTexto;
        if (clip) defs += `<clipPath id="${px}-c${i}"><path d="${clip}"/></clipPath>`;
        let h = c.base ? `<path class="nc-base" d="${c.base}"/>` : '';
        (c.antes || []).forEach(([cl, d, k]) => { h += `<path class="${cl}" d="${d}"${k ? ` clip-path="url(#${px}-c${i})"` : ''}/>`; });
        c.reg.forEach(([id, d, lado, op]) => {
          const g = GRUPO[id], nm = nomeReg(id) + (lado ? (lado === 'esq' ? ', hemisfério esquerdo' : ', hemisfério direito') : '');
          const at = `class="nc-r" data-regiao="${id}"${lado ? ` data-lado="${lado}"` : ''}${op && op.alvo ? ` data-alvo="${op.alvo}"` : ''}${op && op.clip && clip ? ` clip-path="url(#${px}-c${i})"` : ''} data-tom="${g[1]}" style="--cor:var(--nc-${g[0]})" tabindex="0" role="button" aria-label="${esc(nm)}"`;
          h += Array.isArray(d) ? `<g ${at}>${d.map((x, k) => `<path d="${x}"${id === 'ganglios-base' && k === 2 ? ' class="nc-sub"' : ''}/>`).join('')}</g>` : `<path ${at} d="${d}"/>`;
        });
        h += '<g class="nc-realce"></g>' + (c.decor || []).map(([cl, d]) => `<path class="${cl}" d="${d}"/>`).join('');
        corpo += `<g class="nc-camada"${MT}${c.clip ? ` clip-path="url(#${px}-c${i})"` : ''}>${h}</g>`;
        if (c.relevo) {
          const rv = c.relevo, rid = `${px}-r${i}`, ar = rv.area + (rv.extra || '');
          const linhas = (arr, w) => (arr || []).length ? `<path d="${arr.map(PL).join('')}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` : '';
          defs += `<clipPath id="${rid}"><path d="${ar}"${MT}/></clipPath><clipPath id="${rid}m"><path d="${ar}"/></clipPath>`;
          const tp = rv.tipo || (rv.fino ? 'f' : ''), fino = !!tp;
          corpo += `<g class="nc-relevo" clip-path="url(#${rid})"><g filter="url(#${px}-rel${tp})"><g${MT}><path d="${ar}" fill="#fff"/>${linhas(rv.maior, fino ? 2.4 : 4.6)}${linhas(rv.menor, fino ? 1.5 : 3.4)}${(rv.fundos || []).map(d => `<path d="${d}" fill="#000" stroke="#000" stroke-width="2"/>`).join('')}${(rv.bordas || []).map(d => `<path d="${d}" fill="none" stroke="#000" stroke-width="2.2"/>`).join('')}${(rv.finas || []).length ? `<path d="${rv.finas.map(PL).join('')}" fill="none" stroke="#000" stroke-opacity=".45" stroke-width=".9"/>` : ''}</g></g></g>`;
          if (rv.fundos) corpo += M(`<path class="nc-fundo" d="${rv.fundos.join('')}"/>`);
          const tudo = (rv.maior || []).concat(rv.menor || []);
          if (tudo.length) corpo += M(`<path class="nc-sulco-l${fino ? ' nc-sulco-f' : ''}" d="${tudo.map(PL).join('')}" clip-path="url(#${rid}m)"/>`);
        }
        if (c.contorno) corpo += M(`<path class="nc-contorno" d="${c.contorno}"/>`);
        if (c.luz) corpo += M(`<path class="nc-luz" fill="url(#${px}-l)" d="${c.luz}"/>`);
      });
      let rot = '';
      if (st.terr && v.terr) {
        const cl = v.camadas.find(c => c.clip) ? `${px}-c${v.camadas.findIndex(c => c.clip)}` : '';
        corpo += `<g class="nc-terr"${MT}>` + Object.keys(v.terr).map(t => `<path class="nc-t" data-terr="${t}" style="--cor:var(--nc-${TERR[t][2]})" d="${v.terr[t][0]}"${v.terr[t][1] ? ` clip-path="url(#${cl})"` : ''} tabindex="0" role="button" aria-label="${esc(nomeTerr(t))}"/>`).join('') + '</g>';
        rot = Object.keys(v.rot).map(t => `<text class="nc-t-rot" x="${esp ? 600 - v.rot[t][0] : v.rot[t][0]}" y="${v.rot[t][1]}">${TERR[t][1]}</text>`).join('');
      }
      const nomeV = st.vista === 'profundas' ? 'corte coronal das estruturas profundas' : `face ${st.vista} do hemisfério ${st.hem === 'esq' ? 'esquerdo' : 'direito'}`;
      caixa.innerHTML = `<svg class="nc-svg${v.coronal ? ' nc-ativo-' + st.hem : ''}" viewBox="0 0 600 ${v.vb}" role="group" aria-label="Cérebro: ${nomeV}"><defs>${defs}</defs>${corpo}${rot}</svg>`;
      svg = caixa.firstChild;
      if (st.terr) raizNc.classList.add('nc--terr'); else raizNc.classList.remove('nc--terr');
      const o = $('.nc-orient');
      o.innerHTML = st.vista === 'profundas' ? '<span>Direito</span><span>Corte coronal, visto de frente</span><span>Esquerdo</span>'
        : `<span>${esp ? 'Posterior' : 'Anterior'}</span><span>${capa ? 'Face lateral' : `Hemisfério ${st.hem === 'esq' ? 'esquerdo' : 'direito'} · ${st.vista === 'lateral' ? 'face lateral' : 'face medial'}`}</span><span>${esp ? 'Anterior' : 'Posterior'}</span>`;
      legenda(); marcar(); if (!capa) { barra(); lista(); }
    }

    function legenda() {
      const lg = $('.nc-legenda');
      if (st.terr && G[st.vista].terr) {
        lg.innerHTML = '<ul>' + Object.keys(G[st.vista].terr).map(t => `<li><i style="background:var(--nc-${TERR[t][2]})"></i>${TERR[t][1]}<span class="nc-vh"> — ${esc(nomeTerr(t))}</span></li>`).join('') + '</ul>';
        return;
      }
      const gs = []; G[st.vista].camadas.forEach(c => c.reg.forEach(([id]) => { const g = GRUPO[id][0]; if (!gs.includes(g)) gs.push(g); }));
      gs.sort((a, b) => Object.keys(GRUPOS).indexOf(a) - Object.keys(GRUPOS).indexOf(b));
      lg.innerHTML = capa ? '' : '<ul>' + gs.map(g => `<li><i style="background:var(--nc-${g})"></i>${GRUPOS[g][1]}</li>`).join('') + '</ul>';
    }

    function barra() {
      raiz.querySelectorAll('[data-vista]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vista === st.vista));
      raiz.querySelectorAll('[data-hem]').forEach(b => b.setAttribute('aria-pressed', b.dataset.hem === st.hem));
      const s = $('.nc-interruptor'), sem = st.vista === 'profundas';
      s.setAttribute('aria-checked', st.terr); s.disabled = sem; s.title = sem ? 'Disponível nas vistas lateral e medial' : '';
    }

    function lista() {
      const l = $('.nc-lista'), ids = [];
      G[st.vista].camadas.forEach(c => c.reg.forEach(([id]) => { if (!ids.includes(id)) ids.push(id); }));
      const por = {}; ids.forEach(id => { (por[GRUPO[id][0]] = por[GRUPO[id][0]] || []).push(id); });
      l.innerHTML = Object.keys(GRUPOS).filter(g => por[g]).map(g => `<div class="nc-lista-grupo"><h4><i style="background:var(--nc-${g})"></i>${GRUPOS[g][0]}</h4><ul>${por[g].map(id => `<li><button type="button" class="nc-lista-item" data-abrir-reg="${id}"><span>${esc(nomeReg(id))}</span>${ico('seta')}</button></li>`).join('')}</ul></div>`).join('');
    }

    function clonar(no, cls) {
      const c = no.cloneNode(true); ['tabindex', 'role', 'aria-label'].forEach(a => c.removeAttribute(a));
      c.setAttribute('class', no.getAttribute('class') + ' ' + cls); c.setAttribute('aria-hidden', 'true');
      if (cls === 'nc-copia') c.setAttribute('filter', `url(#${px}-s)`);
      no.closest('.nc-camada').querySelector('.nc-realce').appendChild(c);
    }
    function marcar() {
      if (!svg) return;
      svg.querySelectorAll('.nc-copia').forEach(n => n.remove());
      svg.classList.toggle('nc-com-sel', !!st.sel); // as outras regiões esbatem-se para a selecionada sobressair
      svg.querySelectorAll('.nc-t').forEach(t => { t.classList.toggle('nc-t--sel', t.dataset.terr === st.selT); t.classList.toggle('nc-t--apagado', !!st.selT && t.dataset.terr !== st.selT); });
      if (!st.sel) return;
      svg.querySelectorAll(`.nc-r[data-regiao="${st.sel}"]`).forEach(n => { if (!n.dataset.lado || n.dataset.lado === st.hem) clonar(n, 'nc-copia'); });
    }

    function cab(nome, sub, cor) {
      return `<div class="nc-p-cab"><button type="button" class="nc-p-alca" data-expandir aria-label="Expandir painel">${ico('alca')}</button>
<div class="nc-p-tit"><span class="nc-chip-lobo"><i style="background:${cor}"></i>${esc(sub)}</span><h3 tabindex="-1">${esc(nome)}</h3></div>
<button type="button" class="nc-fechar" data-fechar aria-label="Fechar">${ico('x')}</button></div>`;
    }
    const bloco = (t, v, cl, ic) => v && (!Array.isArray(v) || v.length) ? `<section class="nc-bloco${cl ? ' ' + cl : ''}"><h4>${ic ? ico(ic) : ''}${t}</h4>${txt(v)}</section>` : '';
    const temas = l => l && l.length ? `<section class="nc-bloco"><h4>Temas da NeuroEnf</h4><div class="nc-temas">${l.map(t => `<button type="button" class="nc-tema" data-tema="${esc(t)}"><span>${esc(nomeTema(t))}</span>${ico('seta')}</button>`).join('')}</div></section>` : '';

    function htmlRegiao(id) {
      const r = reg(id), g = GRUPO[id][0];
      let h = cab(nomeReg(id), LOBO[r.lobo] || r.lobo || GRUPOS[g][0], `var(--nc-${g})`) + '<div class="nc-p-corpo">' + bloco('Função', r.funcao);
      if (r.lesao || r.lesaoEsq || r.lesaoDir) {
        h += '<section class="nc-bloco"><h4>Se houver lesão</h4>' + txt(r.lesao);
        (st.hem === 'esq' ? ['esq', 'dir'] : ['dir', 'esq']).forEach(l => {
          const v = r[l === 'esq' ? 'lesaoEsq' : 'lesaoDir']; if (!v) return;
          h += `<div class="nc-lado${l === st.hem ? ' nc-lado--ativo' : ''}"><p class="nc-lado-tit">Hemisfério ${l === 'esq' ? 'esquerdo' : 'direito'}${l === st.hem ? '<span class="nc-marca">Em vista</span>' : ''}</p>${txt(v)}</div>`;
        });
        h += '</section>';
      }
      if (r.territorio) {
        const ids = terrIds(r.territorio), s = Array.isArray(r.territorio) ? r.territorio.join(', ') : String(r.territorio);
        const soIds = /^(\s*(aca|acm|acp|vertebrobasilar|vb)\s*[,;/e]?\s*)+$/i.test(s);
        h += `<section class="nc-bloco"><h4>Território arterial</h4>${soIds ? '' : '<p>' + esc(s) + '</p>'}${ids.length ? '<div class="nc-chips">' + ids.map(t => `<button type="button" class="nc-chip-terr" data-abrir-terr="${t}"><i style="background:var(--nc-${TERR[t][2]})"></i>${esc(nomeTerr(t))}</button>`).join('') + '</div>' : ''}</section>`;
      }
      return h + bloco('O que vigiar', r.vigiar, 'nc-vigiar', 'olho') + temas(r.temas) + '</div>';
    }
    function htmlTerr(id) {
      const t = (dados.territorios && dados.territorios[id]) || {};
      const rs = Object.keys(dados.regioes || {}).filter(r => terrIds(dados.regioes[r].territorio).includes(id));
      return cab(nomeTerr(id), 'Território arterial', `var(--nc-${TERR[id][2]})`) + '<div class="nc-p-corpo">' + bloco('Irriga', t.irriga) + bloco('Sinais de oclusão', t.sinais, 'nc-alarme', 'alerta')
        + bloco('O que vigiar', t.vigiar, 'nc-vigiar', 'olho')
        + (rs.length ? `<section class="nc-bloco"><h4>Regiões neste território</h4><div class="nc-chips">${rs.map(r => `<button type="button" class="nc-chip-terr" data-abrir-reg="${r}"><i style="background:var(--nc-${GRUPO[r] ? GRUPO[r][0] : 'frontal'})"></i>${esc(nomeReg(r))}</button>`).join('')}</div></section>` : '')
        + temas(t.temas) + '</div>';
    }
    const vazio = () => `<div class="nc-p-vazio">${ico('cerebro')}<p><strong>Escolha uma região</strong></p><p>Toque no desenho ou use a lista para ver a função, os sinais de lesão e o que vigiar.</p></div>`;

    function abrirPainel(html, foco) {
      if (capa) return;
      painel.innerHTML = html; painel.classList.add('nc-painel--aberto'); painel.scrollTop = 0;
      if (foco) { const h = painel.querySelector('h3'); if (h) h.focus({ preventScroll: true }); }
      if (window.matchMedia('(max-width: 767px)').matches) { // folha: deixar espaço e manter o desenho visível por cima
        raizNc.style.paddingBottom = painel.offsetHeight + 'px';
        const r = svg.getBoundingClientRect(), topo = window.innerHeight - (parseFloat(getComputedStyle(painel).bottom) || 0) - painel.offsetHeight; // topo final (o painel ainda está a subir)
        const altTopo = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--alt-topo')) || 60;
        if (r.bottom > topo) window.scrollBy({ top: Math.min(r.bottom - topo + 8, r.top - altTopo - 8), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    }

    // Capa: painel compacto com função, lesão (do hemisfério em vista), o que vigiar e território
    const pl = v => !v ? '' : Array.isArray(v) ? v.join('; ') : String(v);
    function marcarLobos() { if (capa) raizNc.querySelectorAll('[data-lobo]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lobo === st.sel))); }
    function infoCapa(id) {
      const r = reg(id), les = [r.lesao, st.hem === 'esq' ? r.lesaoEsq : r.lesaoDir].filter(Boolean).flat();
      const ter = Array.isArray(r.territorio) ? r.territorio.join(', ') : r.territorio;
      // no computador abre logo; no telemóvel fica recolhido (menos deslizar), e mantém-se como o utilizador o deixou
      const d = $('.nc-capa-mais'), aberto = d ? d.open : !!(window.matchMedia && window.matchMedia('(min-width: 961px)').matches);
      $('.nc-capa-info').innerHTML = `<p class="nc-capa-nome"><i style="background:var(--nc-${GRUPO[id][0]})"></i>${esc(nomeReg(id))} · hemisfério ${st.hem === 'esq' ? 'esquerdo' : 'direito'}</p>`
        + (r.funcao ? `<p class="nc-capa-fun">${esc(pl(r.funcao))}</p>` : '')
        + `<details class="nc-capa-mais"${aberto ? ' open' : ''}><summary>Ver lesão e o que vigiar</summary>`
        + (les.length ? `<p class="nc-capa-et">Lesão: o que pode aparecer</p><ul>${les.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '')
        + (r.vigiar ? `<p class="nc-capa-vig"><b>Vigiar:</b> ${esc(pl(r.vigiar))}</p>` : '')
        + (ter ? `<p class="nc-capa-ter">Território: ${esc(ter)}</p>` : '') + '</details>';
      marcarLobos();
    }
    let ultimo = null;
    function selecionar(id, lado, origem) {
      if (!GRUPO[id]) return;
      if (lado && lado !== st.hem) { st.hem = lado; desenhar(); }
      st.sel = id; st.selT = null; ultimo = origem || null; marcar();
      const r = reg(id);
      vivo.textContent = nomeReg(id) + ' selecionado.';
      if (capa) { infoCapa(id); return; }
      abrirPainel(htmlRegiao(id), origem === 'lista');
    }
    function mostrarTerritorio(id, origem) {
      if (!TERR[id]) return;
      st.selT = id; st.sel = null; ultimo = origem || null;
      if (!capa && !st.terr && G[st.vista].terr && G[st.vista].terr[id]) { st.terr = true; desenhar(); } else marcar();
      vivo.textContent = nomeTerr(id) + ' selecionado.';
      abrirPainel(htmlTerr(id));
    }
    function fechar() {
      st.sel = null; st.selT = null; marcar();
      if (capa) { $('.nc-capa-info').innerHTML = '<p class="nc-capa-txt">Toque numa região para ver a função, os sinais de lesão e o que vigiar.</p>'; marcarLobos(); return; }
      painel.classList.remove('nc-painel--aberto', 'nc-painel--alto'); painel.innerHTML = vazio(); raizNc.style.paddingBottom = '';
      if (ultimo && ultimo.isConnected) ultimo.focus(); ultimo = null;
    }

    // Eventos
    const alvo = e => e.target.closest && e.target.closest('[data-regiao],[data-terr]');
    function ativar(n) { if (n.dataset.terr) mostrarTerritorio(n.dataset.terr, n); else selecionar(n.dataset.regiao, n.dataset.lado, n); }
    caixa.addEventListener('click', e => { const n = alvo(e); if (n) ativar(n); });
    if (capa) {
      raizNc.querySelectorAll('[data-lobo]').forEach(b => b.addEventListener('click', () => selecionar(b.dataset.lobo)));
      const bh = raizNc.querySelector('.nc-capa-hem');
      bh.addEventListener('click', () => {
        st.hem = st.hem === 'esq' ? 'dir' : 'esq'; desenhar();
        const t = `Hemisfério ${st.hem === 'esq' ? 'esquerdo' : 'direito'}`; bh.textContent = t; bh.setAttribute('aria-label', t + '. Trocar de hemisfério');
        if (st.sel) infoCapa(st.sel);
      });
    }
    caixa.addEventListener('keydown', e => { const n = alvo(e); if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); ativar(n); } });
    caixa.addEventListener('focusin', e => { const n = alvo(e); if (n && n.matches(':focus-visible') && n.dataset.regiao) clonar(n, 'nc-foco'); });
    caixa.addEventListener('focusout', () => svg && svg.querySelectorAll('.nc-foco').forEach(c => c.remove()));
    caixa.addEventListener('pointermove', e => {
      const n = e.pointerType === 'mouse' && alvo(e);
      if (!n) { dica.hidden = true; return; }
      const b = raizNc.getBoundingClientRect();
      dica.textContent = n.dataset.terr ? nomeTerr(n.dataset.terr) : nomeReg(n.dataset.regiao);
      dica.hidden = false; dica.style.left = (e.clientX - b.left) + 'px'; dica.style.top = (e.clientY - b.top) + 'px';
    });
    caixa.addEventListener('pointerleave', () => { dica.hidden = true; });
    raiz.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !raiz.contains(b)) return;
      if (b.dataset.vista) { st.vista = b.dataset.vista; if (st.vista === 'profundas') st.terr = false; desenhar(); }
      else if (b.dataset.hem) { st.hem = b.dataset.hem; desenhar(); if (st.sel) abrirPainel(htmlRegiao(st.sel)); }
      else if (b.classList.contains('nc-interruptor')) { st.terr = !st.terr; if (!st.terr && st.selT) fechar(); desenhar(); }
      else if (b.classList.contains('nc-lista-btn')) { const l = $('.nc-lista'), a = l.hidden; l.hidden = !a; b.setAttribute('aria-expanded', a); b.lastChild.textContent = a ? 'Esconder lista' : 'Ver regiões em lista'; }
      else if (b.dataset.abrirReg) { if (st.terr && b.closest('.nc-painel')) { st.terr = false; desenhar(); } selecionar(b.dataset.abrirReg, null, b.closest('.nc-lista') ? 'lista' : b); if (b.closest('.nc-lista')) ultimo = b; }
      else if (b.dataset.abrirTerr) mostrarTerritorio(b.dataset.abrirTerr, b);
      else if (b.hasAttribute('data-fechar')) fechar();
      else if (b.hasAttribute('data-expandir')) { const a = painel.classList.toggle('nc-painel--alto'); b.setAttribute('aria-label', a ? 'Reduzir painel' : 'Expandir painel'); }
      else if (b.dataset.tema) { if (op.aoAbrirTema) op.aoAbrirTema(b.dataset.tema); else location.hash = '#tema-' + b.dataset.tema; }
    });
    const tecla = e => { if (e.key === 'Escape' && (st.sel || st.selT) && !(e.target && e.target.matches && e.target.matches('input, textarea, select')) && !(capa && !raiz.contains(e.target))) { e.preventDefault(); fechar(); } };
    document.addEventListener('keydown', tecla);

    if (painel) painel.innerHTML = vazio();
    desenhar();
    if (op.regiaoInicial) selecionar(op.regiaoInicial);
    return {
      selecionar: (id, lado) => selecionar(id, lado), mostrarTerritorio, fechar,
      definirVista: v => { if (G[v]) { st.vista = v; if (v === 'profundas') st.terr = false; desenhar(); } },
      definirHemisferio: h => { if (h === 'esq' || h === 'dir') { st.hem = h; desenhar(); } },
      definirTerritorios: on => { st.terr = !!on && st.vista !== 'profundas'; desenhar(); },
      destruir: () => { document.removeEventListener('keydown', tecla); if (mq && mq.removeEventListener) mq.removeEventListener('change', tema); if (obs) obs.disconnect(); raiz.innerHTML = ''; }
    };
  }

  window.NeuroCerebro = { montar, versao: '1.0' };
})();
