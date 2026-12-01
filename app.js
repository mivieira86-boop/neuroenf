// NeuroEnf — lógica da app (navegação por #hash, pesquisa e escalas)
// Rotas: #inicio, #alarmes, #tema-<id>, #escalas, #escalas-<id>,
// #farmacos, #farmacos-az, #farmaco-<id>, #terapeutica-<temaId>, #guidelines
(function () {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const main = $("#conteudo");
  const lateral = $("#menu");
  const nav = $("#menuNav");
  const veu = $("#veu");
  const botaoMenu = $("#botaoMenu");
  const campoPesquisa = $("#pesquisa");
  const formPesquisa = $("#formPesquisa");
  const vista = $("#vista");
  const navInf = $("#navInferior");
  const botaoMenuInf = $("#botaoMenuInf");
  const LIVRO = "«A Neurologia que Todo Médico Deve Saber» (Nitrini & Bacheschi)";
  // Menu lateral fixo a partir de 961 px; abaixo disso, barra fina + gaveta
  const telemovel = window.matchMedia("(max-width: 960px)");

  // ── Ícones de linha (24×24, traço 1,8, currentColor). O campo «icone» dos temas não é usado. ──
  const ICONES = {
    cerebro: '<path d="M9.5 4.5a3 3 0 0 0-3 3v.2A3 3 0 0 0 4.5 10.5a3 3 0 0 0 1 2.3 3 3 0 0 0 1.5 4.7A3 3 0 0 0 12 19V5.6a3 3 0 0 0-2.5-1.1Z"/><path d="M14.5 4.5a3 3 0 0 1 3 3v.2a3 3 0 0 1 2 2.8 3 3 0 0 1-1 2.3 3 3 0 0 1-1.5 4.7A3 3 0 0 1 12 19"/><path d="M9 10.5c1 .4 2 .2 3-.6M15 10.5c-1 .4-2 .2-3-.6M8.5 15c1-.6 2.2-.7 3.5 0"/>',
    mais: '<path d="M12 5v14M5 12h14"/>',
    relogio: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    verificar: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="m8 9 1.6 1.6L12.5 7.7"/><path d="M14.5 9.2H16.5"/><path d="m8 15 1.6 1.6 2.9-2.9"/><path d="M14.5 15.2H16.5"/>',
    respirar: '<path d="M12 4v7"/><path d="M12 11c-1.5 0-2.5 1-3.2 2.6L7.2 17.4a2.4 2.4 0 0 1-4.2-2.2C4.6 11 6 7.5 9 6.2"/><path d="M12 11c1.5 0 2.5 1 3.2 2.6l1.6 3.8a2.4 2.4 0 0 0 4.2-2.2C19.4 11 18 7.5 15 6.2"/>',
    protocolo: '<path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8L14 3.5Z"/><path d="M14 3.5V8h4.5"/><path d="M8.5 12.5h7M8.5 16h5"/>',
    inicio: '<path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9v11h13V9"/><path d="M10 20v-5.5h4V20"/>',
    escalas: '<rect x="5" y="4.5" width="14" height="16.5" rx="2"/><path d="M9.5 3h5v3h-5z"/><path d="M8.5 11h7M8.5 14.5h7M8.5 18h4"/>',
    alarme: '<path d="M10.3 4.3 2.9 17.2A2 2 0 0 0 4.6 20.2h14.8a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0Z"/><path d="M12 9.5v4.2"/><path d="M12 17h.01"/>',
    pesquisa: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.3-4.3"/>',
    imprimir: '<path d="M7 9V3.5h10V9"/><path d="M7 17H5a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 5 9h14a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 19 17h-2"/><path d="M7 14h10v6.5H7z"/>',
    copiar: '<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5A1.5 1.5 0 0 0 14 3.5H5A1.5 1.5 0 0 0 3.5 5v9A1.5 1.5 0 0 0 5 15.5h3.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
    seta: '<path d="m9.5 6 6 6-6 6"/>',
    voltar: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
    subir: '<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>',
    avancar: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    baixo: '<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>',
    visto: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    limpar: '<path d="M4 7h16"/><path d="M9.5 7V4.5h5V7"/><path d="M6.5 7l1 13h9l1-13"/>',
    relogio: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    onda: '<path d="M3 12h3.5l2-5.5 3.5 11 2.5-7 1.5 1.5H21"/>',
    sirene: '<path d="M6.5 18v-5a5.5 5.5 0 0 1 11 0v5"/><path d="M4.5 18h15v2.5h-15z"/><path d="M12 3v1.5M4.2 6.2l1.1 1.1M19.8 6.2l-1.1 1.1"/>',
    // Precaução: escudo com ponto de exclamação (diferente do triângulo de alarme)
    // Cápsula (guia farmacológico) e ligação externa
    livro: '<path d="M4.5 5.5A2 2 0 0 1 6.5 3.5H19v14H6.5a2 2 0 0 0-2 2z"/><path d="M4.5 19.5a2 2 0 0 0 2 2H19v-4"/><path d="M8.5 7.5h6M8.5 10.5h4"/>',
    capsula: '<path d="m10.5 20.5 10-10a4.95 4.95 0 0 0-7-7l-10 10a4.95 4.95 0 0 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
    externo: '<path d="M14 4.5h5.5V10"/><path d="M19.5 4.5 11 13"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>',
    precaucao: '<path d="M12 3.2 5 5.9v5.6c0 4.3 2.9 7.6 7 9.2 4.1-1.6 7-4.9 7-9.2V5.9Z"/><path d="M12 8.3v4.6"/><path d="M12 16.2h.01"/>',
    // Partes: p1 avaliação, p2 clínica, p3 cuidados transversais, p4 patologias
    avaliacao: '<path d="M6 3.5H4.5v5a4.5 4.5 0 0 0 9 0v-5H12"/><path d="M9 13v1.5a5 5 0 0 0 10 0V12"/><circle cx="19" cy="10" r="2"/>',
    clinica: '<path d="M12 5.2A3 3 0 0 0 6.6 4a3 3 0 0 0-2.4 3.6A3.2 3.2 0 0 0 3.5 13a3.4 3.4 0 0 0 3.3 4.6A3 3 0 0 0 12 19"/><path d="M12 5.2A3 3 0 0 1 17.4 4a3 3 0 0 1 2.4 3.6 3.2 3.2 0 0 1 .7 5.4 3.4 3.4 0 0 1-3.3 4.6A3 3 0 0 1 12 19"/><path d="M12 5.2V19"/><path d="M8 9.5c1 0 2 .7 2 2M16 9.5c-1 0-2 .7-2 2"/>',
    cuidados: '<path d="M12 19.5s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 6.8a4.2 4.2 0 0 1 7.5 2.5c0 5.6-7.5 10.2-7.5 10.2Z"/><path d="M12 10.5v5M9.5 13h5"/>',
    patologias: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v14a1.8 1.8 0 0 0-1.8-1.8H4Z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v14a1.8 1.8 0 0 1 1.8-1.8H20Z"/>'
  };
  const ic = (nome, cls = "") => `<svg class="ic${cls ? " " + cls : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONES[nome] || ""}</svg>`;
  const ICONE_PARTE = { p1: "avaliacao", p2: "clinica", p3: "cuidados", p4: "patologias" };
  const icParte = (parte, cls) => ic(ICONE_PARTE[parte] || "patologias", cls);
  // Rótulos curtos para o menu lateral (o nome completo aparece no início)
  const NOME_CURTO_PARTE = { p1: "Avaliação", p2: "Clínica", p3: "Cuidados transversais", p4: "Patologias A–Z" };
  const nomeParte = id => (PARTES.find(p => p.id === id) || {}).nome || "";
  const ASSINATURA = `<footer class="assinatura" role="contentinfo"><button type="button" class="btn-sec btn-topo" data-acao="topo">${ic("subir")}Voltar ao topo</button><p>© 2026 Maria Isabel Pereira</p></footer>`;
  const marcaSvg = `<img class="marca-sinal" src="data:image/png;base64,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" alt="" width="30" height="30">`;

  const temAlarme = t => (t.seccoes || []).some(s => s.alarme);
  const ePrecaucao = s => !s.alarme && s.tipo === "precaucao";
  // Ordem de apresentação das secções: alarme, precaução, restantes (estável)
  const pesoSeccao = s => s.alarme ? 0 : ePrecaucao(s) ? 1 : 2;
  const ordenarSeccoes = lista => lista.map((s, k) => [s, k]).sort((a, b) => pesoSeccao(a[0]) - pesoSeccao(b[0]) || a[1] - b[1]);
  const nomeCurto = e => e.nome.split(" — ")[0];
  const rotuloEscala = e => nomeCurto(e).replace(/^Escala (de Coma )?de /, "");
  // Rótulo mínimo: sigla entre parênteses quando existe (mRS), senão o rótulo normal
  const SUB_ESCALA = { glasgow: "Consciência", nihss: "Défice neurológico", rankin: "Incapacidade", braden: "Úlcera por pressão", morse: "Risco de queda", barthel: "Autonomia nas AVD", guss: "Deglutição", painad: "Dor (não comunica)" };
  const rotuloCurto = e => { const m = /\(([^)]+)\)\s*$/.exec(nomeCurto(e)); return m ? m[1] : rotuloEscala(e); };
  const origem = t => ({ p1: "Avaliação", p2: "Clínica neurológica", p3: "Enfermagem" })[t.parte] || "Patologia";
  // Escalas ligadas a cada tema (botões no cabeçalho do tema)
  const ESCALAS_DO_TEMA = {
    avc: ["nihss", "glasgow", "rankin", "guss"], "angiopatia-amiloide": ["glasgow", "nihss", "morse"], "encefalopatia-wernicke": ["glasgow", "morse", "guss"], "avc-isquemico": ["nihss", "glasgow", "rankin", "guss"], "avc-hemorragico": ["glasgow", "nihss", "rankin", "guss"], trombectomia: ["nihss", "glasgow", "rankin"], "territorios-arteriais": ["nihss"], tce: ["glasgow"], coma: ["glasgow"], hic: ["glasgow"],
    semiologia: ["glasgow", "barthel"], demencias: ["painad"], sistemicas: [], seguranca: ["morse", "braden"],
    disfagia: [], linguagem: ["nihss", "guss", "painad"], ela: ["guss"], dnm: [],
    alzheimer: ["morse", "barthel", "guss", "painad"], "demencia-vascular": ["morse", "barthel", "guss", "painad"], dcl: ["morse", "guss", "painad"],
    "epilepsia-az": ["glasgow"], parkinson: ["morse", "guss"], "esclerose-multipla": ["morse"], nmo: ["braden", "morse"],
    "miastenia-gravis": ["guss"], miastenia: ["guss"], neuropatias: [], botulismo: ["guss"], sgb: ["guss", "braden"], vasculites: ["glasgow", "nihss", "morse", "braden", "barthel"], "dor": ["painad"], "meningites-encefalites": ["glasgow"], "emergencias-farmacos": ["glasgow", "braden"], sodio: ["glasgow", "morse"], "disseccao-cervical": ["nihss", "glasgow", "guss"], funcionais: ["morse", "braden"], "delirium": ["painad"], "paliativos": ["painad"], "parkinsonismos-atipicos": ["painad"], "huntington": ["painad"], "dcj": ["painad"]
  };
  const escalasDoTema = id => (ESCALAS_DO_TEMA[id] || []).map(x => ESCALAS.find(e => e.id === x)).filter(Boolean);
  // Subtítulo de uma secção de alarme: só quando acrescenta algo ao «Sinais de alarme»
  const subtituloAlarme = s => {
    const r = String(s.t).replace(/^sinais de alarme\s*/i, "").replace(/^[—–-]\s*/, "").replace(/^\((.*)\)$/, "$1").trim();
    return r ? r.charAt(0).toUpperCase() + r.slice(1) : "";
  };

  // ── Guia farmacológico (farmacos.js é opcional: a app funciona sem ele) ──
  const FARM = (typeof FARMACOS !== "undefined" && Array.isArray(FARMACOS) ? FARMACOS : [])
    .filter(f => f && f.id && f.dci);
  const farmaco = id => FARM.find(f => f.id === id);
  const temaPorId = id => TEMAS.find(t => t.id === id);
  const LV = typeof LISTAS !== "undefined" && Array.isArray(LISTAS) ? LISTAS.filter(x => x && x.id && Array.isArray(x.itens)) : [];
  const listaPorId = id => LV.find(x => x.id === id);
  const CIPE_T = typeof CIPE !== "undefined" && CIPE ? CIPE : {};
  const TRINTA_T = typeof TRINTA !== "undefined" && TRINTA ? TRINTA : {};
  const VIGIL_T = typeof VIGILANCIA !== "undefined" && VIGILANCIA ? VIGILANCIA : {};
  const ALERTAS = typeof ALERTAS_FD !== "undefined" && Array.isArray(ALERTAS_FD) ? ALERTAS_FD.filter(a => a && a.texto) : [];
  const REF_T = typeof REFERENCIAS !== "undefined" && REFERENCIAS ? REFERENCIAS : {};
  const DATA_REVISAO = typeof REVISAO_CONTEUDO !== "undefined" ? REVISAO_CONTEUDO : "";
  const alertasDoFarmaco = id => ALERTAS.filter(a => (a.farmacos || []).includes(id));
  const alertasDoTema = id => ALERTAS.filter(a => (a.temas || []).includes(id));
  // Data de revisão: «A rever» passados 24 meses
  const revisaoTema = t => t.revisto || DATA_REVISAO;
  const temaARever = t => { const d = revisaoTema(t); if (!d) return false; const x = new Date(d); x.setMonth(x.getMonth() + 24); return x < new Date(); };
  const mesAnoPT = d => { const x = new Date(d); return isNaN(x) ? "" : x.toLocaleDateString("pt-PT", { month: "long", year: "numeric" }); };

  // ── Glossário (glossario.js é opcional) ──
  const slugGl = x => String(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const GLOSS = (typeof GLOSSARIO !== "undefined" && Array.isArray(GLOSSARIO) ? GLOSSARIO : [])
    .filter(g => g && g.t && g.d).map(g => ({ ...g, id: slugGl(g.t) }))
    .sort((a, b) => a.t.localeCompare(b.t, "pt", { sensitivity: "base" }));
  const termoGl = id => GLOSS.find(g => g.id === id);
  // Formas a reconhecer no texto: o termo (sem o que está entre parênteses), o plural simples e as variantes
  const FORMAS_GL = new Map();
  GLOSS.forEach(g => {
    if (g.ligar === false) return;
    const base = g.t.replace(/\s*\([^)]*\)\s*/g, " ").trim();
    const formas = [base, ...(g.v || [])];
    if (!/\s/.test(base)) {
      if (/ão$/i.test(base)) formas.push(base.replace(/ão$/i, "ões"));
      else if (/[aeiou]$/i.test(base)) formas.push(base + "s");
    }
    formas.forEach(f => { const k = f.toLowerCase(); if (!FORMAS_GL.has(k)) FORMAS_GL.set(k, g); });
  });
  let RE_GL = null;
  try {
    const alt = [...FORMAS_GL.keys()].sort((a, b) => b.length - a.length).map(f => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"));
    if (alt.length) RE_GL = new RegExp("(^|[^\\p{L}\\p{N}])(" + alt.join("|") + ")(?![\\p{L}\\p{N}])", "giu");
  } catch (e) { RE_GL = null; }
  // Termos a não ligar dentro de um tema (o próprio tema já trata deles: ex. «disfagia» no tema da disfagia)
  const ignorarNoTema = new Map();
  function termosDoTitulo(t) {
    if (!t || !RE_GL) return new Set();
    if (ignorarNoTema.has(t.id)) return ignorarNoTema.get(t.id);
    const set = new Set();
    for (const m of String(t.titulo).matchAll(RE_GL)) { const g = FORMAS_GL.get(m[2].toLowerCase().replace(/\s+/g, " ")); if (g) set.add(g.id); }
    ignorarNoTema.set(t.id, set);
    return set;
  }
  // Texto simples → HTML escapado com os termos do glossário como ligações (1.ª ocorrência de cada termo no bloco)
  function comGlossario(raw, usados, ignorar) {
    raw = String(raw);
    if (!RE_GL) return esc(raw);
    let out = "", ultimo = 0;
    RE_GL.lastIndex = 0;
    for (const m of raw.matchAll(RE_GL)) {
      const g = FORMAS_GL.get(m[2].toLowerCase().replace(/\s+/g, " "));
      const ini = m.index + m[1].length, fim = ini + m[2].length;
      if (!g || usados.has(g.id) || (ignorar && ignorar.has(g.id))) continue;
      if (g.nao && new RegExp("^(" + g.nao + ")", "i").test(raw.slice(fim))) continue;
      usados.add(g.id);
      out += esc(raw.slice(ultimo, ini)) + `<a class="termo-gl" href="#glossario-${g.id}" title="${esc(g.t)} — ver no glossário">${esc(m[2])}</a>`;
      ultimo = fim;
    }
    return out + esc(raw.slice(ultimo));
  }

  // ── Secção A–Z: grupos (ex.: Demências) e subgrupos dos temas com várias doenças ──
  const GRUPOS = (typeof GRUPOS_AZ !== "undefined" && Array.isArray(GRUPOS_AZ) ? GRUPOS_AZ : []).filter(g => g && g.id && Array.isArray(g.temas));
  const grupoDoTema = id => GRUPOS.find(g => g.temas.includes(id));
  const ordemPT = (a, b) => a.localeCompare(b, "pt", { sensitivity: "base" });
  function entradasAZ() {
    const ent = [];
    TEMAS.filter(t => t.parte === "p4" && !grupoDoTema(t.id)).forEach(t => ent.push({ tipo: "tema", nome: t.titulo, t }));
    GRUPOS.forEach(g => {
      const temas = g.temas.map(temaPorId).filter(Boolean).sort((a, b) => ordemPT(a.titulo, b.titulo));
      if (temas.length) ent.push({ tipo: "grupo", nome: g.titulo, g, temas });
    });
    return ent.sort((a, b) => ordemPT(a.nome, b.nome));
  }
  // Destino de um subgrupo: outro tema, ou a secção do próprio tema onde a doença está descrita
  function alvoSubtema(t, s) {
    if (s.tema && temaPorId(s.tema)) return { href: `#tema-${esc(s.tema)}`, k: -1 };
    const secs = t.seccoes || [], pr = s.procura || "\u0000";
    let k = secs.findIndex(x => x.t === pr);
    if (k < 0) k = secs.findIndex(x => (x.t || "").includes(pr));
    if (k < 0) k = secs.findIndex(x => JSON.stringify(x).includes(pr));
    return { href: `#tema-${esc(t.id)}`, k };
  }
  // Subtemas (doenças incluídas num tema) por ordem alfabética
  const subtemasDe = t => (t.subtemas || []).filter(s => s && s.nome).slice().sort((a, b) => ordemPT(a.nome, b.nome));
  // Temas de uma parte; as Patologias A–Z por ordem alfabética do título
  const temasParteAlfa = id => {
    const l = TEMAS.filter(t => t.parte === id);
    return id === "p4" ? l.slice().sort((a, b) => ordemPT(a.titulo, b.titulo)) : l;
  };
  // Partes por ordem de apresentação: a secção A–Z primeiro (acesso rápido às patologias)
  const PARTES_ORDEM = PARTES.slice().sort((a, b) => (a.id === "p4" ? -1 : 0) - (b.id === "p4" ? -1 : 0));
  const temasDaParte = id => id === "p4" ? entradasAZ().flatMap(e => e.tipo === "grupo" ? e.temas : [e.t]) : TEMAS.filter(t => t.parte === id);
  // ── Caderno: separadores das áreas (separadores.js é opcional; sem ele a app usa as partes) ──
  const SEPS = (typeof SEPARADORES !== "undefined" && Array.isArray(SEPARADORES) ? SEPARADORES : [])
    .filter(s => s && s.id && s.titulo).map(s => ({ ...s, temas: (s.temas || []).filter(temaPorId) }));
  const sepPorId = id => SEPS.find(s => s.id === id);
  const sepDoTema = id => SEPS.find(s => s.temas.includes(id));
  const rotaSep = s => "#" + (s.rota || "area-" + s.id);
  // Áreas (com cérebro) e índices remissivos (fim do caderno)
  const AREAS = SEPS.filter(s => s.tipo !== "indice");
  const INDICES = SEPS.filter(s => s.tipo === "indice");
  const sepDaRota = r => SEPS.find(s => s.rota && s.rota === r);
  const estiloSep = s => s ? ` style="--sep:${s.cor};--sep-e:${s.corEscuro || s.cor}"` : "";
  // Ordem de leitura («Anterior»/«Seguinte»): a dos separadores, de cima para baixo; temas sem separador no fim
  const ORDEM_PARTES = PARTES_ORDEM.flatMap(p => temasDaParte(p.id));
  const ORDEM_TEMAS = SEPS.length
    ? SEPS.flatMap(s => s.temas.map(temaPorId)).concat(ORDEM_PARTES.filter(t => !sepDoTema(t.id)))
    : ORDEM_PARTES;
  // Terapêutica por tema: só temas existentes e fármacos existentes (ids desconhecidos são ignorados)
  const TERAP = (typeof TERAPEUTICA !== "undefined" && Array.isArray(TERAPEUTICA) ? TERAPEUTICA : [])
    .filter(x => x && temaPorId(x.tema))
    .map(x => ({ ...x, grupos: (x.grupos || []).map(g => ({ t: g.t || "", farmacos: (g.farmacos || []).map(farmaco).filter(Boolean) })).filter(g => g.farmacos.length) }))
    .filter(x => x.grupos.length);
  const terapDoTema = id => TERAP.find(x => x.tema === id);
  const farmacosDoTema = x => [...new Set(x.grupos.flatMap(g => g.farmacos))];
  const usosDoFarmaco = id => TERAP.flatMap(x => x.grupos.filter(g => g.farmacos.some(f => f.id === id)).map(g => ({ tema: temaPorId(x.tema), grupo: g.t })));
  const porDci = (a, b) => a.dci.localeCompare(b.dci, "pt", { sensitivity: "base" });
  const etiquetaRisco = f => f.alto ? `<span class="etq-risco">${ic("alarme")}Alto risco</span>` : "";
  const AVISO_TERAP = "Ferramenta de apoio — confirmar sempre a prescrição e o RCM.";
  const INFOMED = "https://extranet.infarmed.pt/INFOMED-fo/";
  // Índice Nacional Terapêutico (indice.eu): ficha da DCI com endereço direto, sem colar nada.
  // Endereço = nome da DCI sem acentos, com hífenes; exceções verificadas a 18/11/2026.
  const INDICE = "https://www.indice.eu/pt/medicamentos/DCI/";
  const INDICE_PESQUISA = "https://www.indice.eu/pt/pesquisa-google?cx=005759960251267717830:sdfsdols638&ie=utf-8&hl=pt&q=";
  const INDICE_EXCECOES = {
    "ccp": "complexo-de-protrombina", "fitomenadiona": "fitomenadiona-vitamina-k1", "urapidil": "urapidilo",
    "nacl-hipertonico": "cloreto-de-sodio", "kcl-concentrado": "cloreto-de-potassio", "valproato": "acido-valproico-valproato-de-sodio",
    "anfotericina": "anfotericina-b", "lidocaina-penso": "lidocaina", "toxina-botulinica": "toxina-botulinica-a",
    "levodopa-gel": "levodopa-carbidopa", "interferao-beta": "interferao-beta-1a", "glicopirronio": "brometo-de-glicopirronio",
    "insulina": "insulina-humana", "vutrisirano": "vutrisiran", "patisirano": "patisiran", "tiamina": "tiamina-vitamina-b1",
    "ciproheptadina": "cipro-heptadina"
  };
  const INDICE_SO_PESQUISA = { "glicose-hipertonica": "glicose", "cianocobalamina": "cianocobalamina" };
  const slugDci = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  function ligacaoIndice(f) {
    if (INDICE_SO_PESQUISA[f.id]) return { url: INDICE_PESQUISA + encodeURIComponent(INDICE_SO_PESQUISA[f.id]), pesquisa: true };
    return { url: INDICE + (INDICE_EXCECOES[f.id] || slugDci(f.dci)) + "/informacao-geral", pesquisa: false };
  }

  // ── Elementos fixos: marca, ícones dos botões ──
  document.querySelectorAll(".marca").forEach(m => {
    m.innerHTML = `${marcaSvg}<span class="marca-txt"><span class="marca-nome">Neuro<span class="marca-enf">Enf</span></span><span class="marca-sub">Enfermagem em Neurologia</span></span>`;
  });
  $("#pesquisaIc").innerHTML = ic("pesquisa");
  botaoMenu.innerHTML = ic("menu");
  // Barra de navegação inferior (telemóvel): ícones de linha
  navInf.querySelectorAll("[data-ic]").forEach(el => el.insertAdjacentHTML("afterbegin", ic(el.dataset.ic, el.dataset.ic === "alarme" ? "ic-alerta" : "")));
  document.querySelectorAll("#navAbas [data-ic]").forEach(el => el.insertAdjacentHTML("afterbegin", ic(el.dataset.ic)));
  // Faixa do início: fora de #vista, para a pesquisa não ser destruída enquanto se escreve
  const heroi = document.createElement("header");
  heroi.className = "cab-pagina cab-inicio";
  // Contentor do cérebro interativo (cerebro.js monta-o com NeuroCerebro.montar; até lá, um marcador)
  const alvoCerebro = id => `<div id="${id}" class="cerebro-alvo"><div class="cerebro-marcador">${ic("clinica")}<span>Cérebro interativo — em preparação</span></div></div>`;
  // Capa do arquivo: etiqueta com o nome, pesquisa e, ao lado, o cérebro
  heroi.innerHTML = `<div class="ini-cab">
      <p class="ini-olho"><span class="ini-ponto" aria-hidden="true"></span>Guia clínico digital<span class="ini-pilula">Adulto</span></p>
      <div class="ini-marca"><span class="ini-emblema"><img src="icons/neuroenf3-emblema.png" alt="" width="52" height="52"></span><h1 tabindex="-1" class="capa-titulo">Neuro<span class="marca-enf">Enf</span></h1></div>
      <p class="sub">Guia de Enfermagem em Neurologia e Neurocríticos</p>
      <div class="lugar-pesquisa" id="lugarPesquisaInicio"></div></div>
      <section class="ini-cerebro" aria-label="Explorador cerebral">${alvoCerebro("cerebroCapa")}</section>`;

  // A pesquisa vive na faixa do início (enquanto está à vista), no menu lateral (computador) ou na barra de topo (telemóvel).
  // Ao descer a página fica sempre acessível: na barra de topo reduz-se a uma lupa, que volta a abrir o campo.
  const topo = $(".topo");
  const botaoVoltarTopo = document.createElement("button");
  botaoVoltarTopo.type = "button"; botaoVoltarTopo.className = "botao-voltar"; botaoVoltarTopo.setAttribute("aria-label", "Voltar");
  botaoVoltarTopo.innerHTML = ic("voltar");
  topo.insertBefore(botaoVoltarTopo, topo.querySelector(".marca"));
  botaoVoltarTopo.addEventListener("click", () => voltar());
  const botaoLupa = document.createElement("button");
  botaoLupa.type = "button"; botaoLupa.className = "botao-lupa"; botaoLupa.setAttribute("aria-label", "Pesquisar");
  botaoLupa.innerHTML = ic("pesquisa");
  topo.appendChild(botaoLupa);
  let heroiVisivel = true;   // a pesquisa da faixa do início está à vista?
  let pesquisaAberta = false; // o utilizador abriu a pesquisa a partir da lupa
  // Telemóvel/tablet: fora da página inicial, a pesquisa vive numa barra no topo da folha (visível quando se toca
  // na lupa ou há texto). Já não vai para a gaveta do menu, que fechava ao mostrar os resultados e escondia o campo.
  let pesquisaNaPagina = false;
  function mostrarPesquisaPagina() {
    document.body.classList.toggle("pesquisa-visivel", pesquisaNaPagina || campoPesquisa.value !== "");
  }
  function colocarPesquisa() {
    const destino = (heroi.isConnected && heroiVisivel) ? $("#lugarPesquisaInicio") : telemovel.matches ? $("#lugarPesquisaPagina") : $("#lugarPesquisaLateral");
    // Com o campo do cabeçalho do início à vista, a lupa da barra de topo é desnecessária (volta ao descer a página)
    document.body.classList.toggle("pesquisa-no-heroi", heroi.isConnected && heroiVisivel);
    mostrarPesquisaPagina();
    if (formPesquisa.parentNode !== destino) {
      const tinhaFoco = document.activeElement === campoPesquisa;
      destino.appendChild(formPesquisa);
      if (tinhaFoco) campoPesquisa.focus({ preventScroll: true });
    }
    atualizarLupa();
  }
  function atualizarLupa() {
    const noTopo = formPesquisa.parentNode === $("#lugarPesquisaTopo");
    const emUso = pesquisaAberta || document.activeElement === campoPesquisa || campoPesquisa.value !== "";
    const compacta = noTopo && !emUso && (heroi.isConnected || window.scrollY > 24);
    topo.classList.toggle("pesquisa-compacta", compacta);
    topo.classList.toggle("pesquisa-aberta", noTopo && emUso && (heroi.isConnected || window.scrollY > 24));
  }
  // A faixa do início sai do ecrã → a pesquisa passa para a barra de topo (telemóvel) ou para o menu lateral (computador)
  if ("IntersectionObserver" in window) {
    let obs = null;
    const observar = () => {
      if (obs) obs.disconnect();
      obs = new IntersectionObserver(([e]) => {
        if (!heroi.isConnected) return;
        heroiVisivel = e.isIntersecting;
        if (heroiVisivel) pesquisaAberta = false;
        colocarPesquisa();
      }, { rootMargin: telemovel.matches ? "-60px 0px 0px 0px" : "0px" });
      obs.observe(heroi.querySelector("#lugarPesquisaInicio"));
    };
    observar();
    telemovel.addEventListener && telemovel.addEventListener("change", () => { observar(); colocarPesquisa(); });
  }
  let pedidoLupa = 0;
  window.addEventListener("scroll", () => {
    if (pedidoLupa) return;
    pedidoLupa = requestAnimationFrame(() => { pedidoLupa = 0; atualizarLupa(); });
  }, { passive: true });
  botaoLupa.addEventListener("click", () => {
    // Telemóvel: a pesquisa está na gaveta do menu (aberta pelo botão NEURO)
    if (telemovel.matches) {
      // Na página inicial o campo está no cabeçalho da página: vai até ele e escreve-se logo (sem abrir o menu,
      // que o tapava e deixava a gaveta sem campo)
      if (heroi.isConnected) { heroiVisivel = true; colocarPesquisa(); }
      if (campoPesquisa.closest("#lugarPesquisaInicio")) {
        abrirMenu(false);
        campoPesquisa.scrollIntoView({ block: "center", behavior: "auto" });
        campoPesquisa.focus({ preventScroll: true });
        return;
      }
      abrirMenu(false);
      pesquisaNaPagina = true; colocarPesquisa();
      window.scrollTo(0, 0);
      campoPesquisa.focus({ preventScroll: true });
      return;
    }
    pesquisaAberta = true;
    atualizarLupa();
    campoPesquisa.focus({ preventScroll: true });
  });

  // ── Mensagem temporária (substitui alert) ──
  const aviso = $("#avisoEstado");
  let tmpAviso;
  function mostrarAviso(txt) {
    aviso.innerHTML = `${ic("visto")}<span>${esc(txt)}</span>`;
    aviso.classList.add("visivel");
    clearTimeout(tmpAviso);
    tmpAviso = setTimeout(() => aviso.classList.remove("visivel"), 2600);
  }

  // ── Menu lateral ──
  function desenharMenu() {
    const item = (href, rota, icone, txt, cls = "") =>
      `<a href="${href}" data-r="${rota}"${cls ? ` class="${cls}"` : ""}>${icone}<span class="rot">${txt}</span></a>`;
    // «Consulta rápida» sempre visível, com ícones; cada parte é um <details> (temas sem ícone)
    let h = `<h2 class="sec-menu"><span>Consulta rápida</span></h2>`;
    h += item("#inicio", "inicio", ic("inicio"), "Início");
    h += item("#escalas", "escalas", ic("escalas"), "Escalas e avaliação");
    if (listaPorId("lv-deterioracao")) h += `<button type="button" data-acao="deterioracao" class="menu-det" aria-haspopup="dialog">${ic("sirene", "ic-alerta")}<span class="rot">Deterioração aguda</span></button>`;
    h += item("#alarmes", "alarmes", ic("alarme", "ic-alerta"), "Sinais de alarme");
    if (FARM.length) h += item("#farmacos", "farmacos", ic("capsula"), "Guia farmacológico");
    h += item("#guidelines", "guidelines", ic("protocolo"), "Guidelines");
    if (LV.length) h += item("#listas", "listas", ic("verificar"), "Listas de verificação");
    // Com o caderno, as áreas e os índices navegam-se pelos separadores. Só na gaveta do telemóvel/tablet
    // aparece a lista dos separadores com o nome completo (no telemóvel os índices estão juntos em «ÍND»).
    if (SEPS.length) {
      const ligSep = s => { const [n, un] = contaSep(s);
        return `<a href="${rotaSep(s)}" data-r="${esc(s.rota || "area-" + s.id)}" data-sep="${esc(s.id)}" class="area${s.tipo === "indice" ? " area-indice" : ""}"${estiloSep(s)}><span class="area-ponto" aria-hidden="true"></span><span class="rot">${esc(s.titulo)}</span>${n ? `<span class="cont">${n}<span class="so-leitor"> ${un}</span></span>` : ""}</a>`; };
      h += `<div class="menu-areas"><h2 class="sec-menu"><span>Separadores</span></h2>${AREAS.map(ligSep).join("")}`;
      if (INDICES.length) h += `<h2 class="sec-menu"><span>Índices</span></h2>${INDICES.map(ligSep).join("")}`;
      nav.innerHTML = h + `</div>`;
      return;
    }
    const subMenu = (chave, titulo, n, corpo) =>
      `<details class="sub-menu" ${chave}><summary><span class="rot">${titulo}</span><span class="cont">${n}<span class="so-leitor"> ${n === 1 ? "doença" : "doenças"}</span></span>${ic("seta", "ic-sum")}</summary><div class="sub-itens">${corpo}</div></details>`;
    // Os Cuidados de enfermagem transversais estão no início; no menu não se repetem
    const FORA_DO_MENU = ["p3"];
    PARTES_ORDEM.forEach(p => {
      const temas = temasDaParte(p.id);
      if (!temas.length || FORA_DO_MENU.includes(p.id)) return;
      const ligIndice = (href, r, nome, n, un) => `<a class="sec-menu sec-menu-link" href="${href}" data-r="${r}"><span class="sec-nome">${nome}</span><span class="traco" aria-hidden="true"></span><span class="cont">${n}<span class="so-leitor"> ${un}</span></span>${ic("seta", "ic-sum")}</a>`;
      // Patologias A–Z e Glossário abrem uma página própria com índice de letras
      if (p.id === "p4") {
        h += ligIndice("#patologias", "patologias", esc(NOME_CURTO_PARTE[p.id] || p.nome), temas.length, "temas");
        if (GLOSS.length) h += ligIndice("#glossario", "glossario", "Glossário", GLOSS.length, "termos");
        return;
      }
      // As Patologias A–Z ficam fechadas: a lista só aparece quando se toca no título
      h += `<details class="grupo-menu" data-parte="${esc(p.id)}"${p.id === "p4" ? "" : " open"}>
        <summary class="sec-menu"><span class="sec-nome">${esc(NOME_CURTO_PARTE[p.id] || p.nome)}</span><span class="traco" aria-hidden="true"></span><span class="cont">${temas.length}<span class="so-leitor"> temas</span></span>${ic("seta", "ic-sum")}</summary>`;
      if (p.id === "p4") {
        entradasAZ().forEach(e => {
          if (e.tipo === "grupo") {
            h += subMenu(`data-grupo="${esc(e.g.id)}"`, esc(e.nome), e.temas.length,
              e.temas.map(t => item(`#tema-${esc(t.id)}`, `tema-${esc(t.id)}`, "", esc(t.titulo), "tema sub")).join(""));
          } else if (subtemasDe(e.t).length) {
            const t = e.t, subs = subtemasDe(t);
            h += subMenu(`data-tema="${esc(t.id)}"`, esc(t.titulo), subs.length,
              item(`#tema-${esc(t.id)}`, `tema-${esc(t.id)}`, "", "Visão geral do tema", "tema sub geral") +
              subs.map(s => { const a = alvoSubtema(t, s); return `<a href="${a.href}" class="tema sub"${a.k >= 0 ? ` data-seccao="${a.k}"` : ""}><span class="rot">${esc(s.nome)}</span></a>`; }).join(""));
          } else h += item(`#tema-${esc(e.t.id)}`, `tema-${esc(e.t.id)}`, "", esc(e.t.titulo), "tema");
        });
      } else temas.forEach(t => { h += item(`#tema-${esc(t.id)}`, `tema-${esc(t.id)}`, "", esc(t.titulo), "tema"); });
      h += `</details>`;
    });
    nav.innerHTML = h;
  }
  const gruposMenu = () => [...nav.querySelectorAll("details.grupo-menu")];
  const grupoAtual = () => { const a = nav.querySelector('a.tema[aria-current="page"]'); return a ? a.closest("details.grupo-menu") : null; };
  function marcarMenu(rota) {
    [...nav.querySelectorAll("a"), ...navInf.querySelectorAll("a")].forEach(a => {
      if (a.dataset.r === rota) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    // Num tema, a área a que pertence fica marcada na lista de separadores do menu
    const st = rota.startsWith("tema-") ? sepDoTema(rota.slice(5)) : null;
    if (st) { const a = nav.querySelector(`a.area[data-sep="${st.id}"]`); if (a) a.setAttribute("aria-current", "true"); }
    // No computador, garantir que a parte do tema atual está aberta (as outras ficam como estão)
    const g = grupoAtual();
    if (g && !telemovel.matches && g.dataset.parte !== "p4") g.open = true;
    // Abrir o subgrupo (Demências, Parkinsonismos atípicos…) da doença atual
    const atual = nav.querySelector('a.tema[aria-current="page"]');
    const sub = atual ? atual.closest("details.sub-menu") : null;
    nav.querySelectorAll("details.sub-menu").forEach(d => { d.open = d === sub; });
  }
  function abrirMenu(abrir) {
    const mudou = abrir !== menuAberto();
    lateral.classList.toggle("aberto", abrir);
    document.body.classList.toggle("menu-aberto", abrir);
    veu.hidden = !abrir;
    // Com a gaveta aberta, o conteúdo por trás fica inerte (leitores de ecrã e teclado)
    main.inert = abrir;
    botaoMenu.setAttribute("aria-expanded", String(abrir));
    botaoMenu.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    botaoMenuInf.setAttribute("aria-expanded", String(abrir));
    if (mudou || !botaoMenu.firstChild) botaoMenu.innerHTML = ic(abrir ? "fechar" : "menu");
    if (abrir) {
      // Na gaveta só fica aberta a parte do tema atual
      const g = grupoAtual();
      // As Patologias A–Z nunca abrem sozinhas (só fecham se o tema atual não for de lá)
      gruposMenu().forEach(d => { if (d.dataset.parte === "p4") { if (d !== g) d.open = false; } else d.open = d === g; });
      let atual = nav.querySelector('a[aria-current="page"]') || nav.querySelector("a");
      const fechado = atual && atual.closest("details.grupo-menu:not([open])");
      if (fechado) atual = fechado.querySelector("summary");
      if (atual) { atual.scrollIntoView({ block: "center" }); atual.focus({ preventScroll: true }); }
    }
  }
  const menuAberto = () => lateral.classList.contains("aberto");
  // No telemóvel o botão do menu está na barra inferior; no tablet, na barra de topo
  const botaoMenuVisivel = () => botaoMenu.getClientRects().length ? botaoMenu : botaoMenuInf;
  // Foco preso na gaveta: botão do menu + elementos visíveis da gaveta
  function prenderFoco(ev) {
    const alvos = [botaoMenuVisivel(), ...lateral.querySelectorAll("a[href], summary, button, input")]
      .filter(el => el === botaoMenuVisivel() || el.getClientRects().length);
    if (!alvos.length) return;
    const i = alvos.indexOf(document.activeElement);
    let j;
    if (i < 0) j = ev.shiftKey ? alvos.length - 1 : 0;
    else j = (i + (ev.shiftKey ? -1 : 1) + alvos.length) % alvos.length;
    ev.preventDefault();
    alvos[j].focus();
  }

  // ── Caderno: separadores à direita da folha ──
  const abas = $("#abas"), folha = $("#folha"), folhaCab = $("#folhaCab");
  // Telemóvel: sombra no fundo do carril quando há separadores escondidos abaixo
  const verMaisAbas = () => abas.classList.toggle("ha-mais", abas.scrollHeight - abas.clientHeight - abas.scrollTop > 4);
  abas.addEventListener("scroll", verMaisAbas, { passive: true });
  window.addEventListener("resize", verMaisAbas);
  function desenharAbas() {
    if (!SEPS.length) { abas.hidden = true; return; }
    const aba = s => {
      const [n, un] = contaSep(s), nome = `${s.titulo}${n ? `, ${n} ${un}` : ""}`;
      return `<li class="li-${esc(s.id)}"><a class="aba aba-${esc(s.id)}${s.tipo === "indice" ? " aba-indice" : ""}" href="${rotaSep(s)}" data-sep="${esc(s.id)}"${estiloSep(s)} aria-label="${esc(nome)}" title="${esc(s.titulo)}">`
        + `<span class="aba-curto" aria-hidden="true">${esc(s.curto || s.titulo.slice(0, 3))}</span><span class="aba-nome" aria-hidden="true">${esc(s.titulo)}</span>`
        + `${n ? `<span class="aba-cont" aria-hidden="true">${n}</span>` : ""}</a></li>`;
    };
    let h = `<ul class="abas-areas">${AREAS.map(aba).join("")}</ul>`;
    // Índices remissivos: três separadores neutros (tablet e computador) ou um só «ÍND» (telemóvel)
    if (INDICES.length) h += `<p class="abas-rotulo" id="abasRotulo" aria-hidden="true">Índices</p><ul class="abas-indices" aria-label="Índices remissivos">${INDICES.map(aba).join("")}`
      + `<li class="li-indices-grupo"><a class="aba aba-indice aba-indices-grupo" href="#indices" data-sep="indices"${estiloSep(INDICES[0])} aria-label="Índices: Patologias A–Z, Glossário e Guia farmacológico" title="Índices">`
      + `<span class="aba-curto" aria-hidden="true">ÍND</span><span class="aba-nome" aria-hidden="true">Índices</span></a></li></ul>`;
    abas.innerHTML = h;
  }
  // Marca o separador da página atual, pinta a folha com a sua cor e escreve o cabeçalho da folha.
  // Ao mudar de separador, a folha «vira» (animação curta; desligada com prefers-reduced-motion).
  let sepAnterior;
  function marcarCaderno(rota, r = rota) {
    const tema = rota.startsWith("tema-") ? rota.slice(5) : "";
    const grupoInd = rota === "indices" && INDICES.length;
    const s = tema ? sepDoTema(tema) : rota.startsWith("area-") ? sepPorId(rota.slice(5)) : grupoInd ? INDICES[0] : sepDaRota(rota) || null;
    const indice = !!s && (s.tipo === "indice");
    // Página própria do separador → "page"; página dentro dele (tema, ficha, termo) → "true"
    const atual = s && ("#" + r === rotaSep(s) || (grupoInd && r === "indices")) ? "page" : "true";
    abas.querySelectorAll("a.aba").forEach(a => {
      const marcar = s && (grupoInd ? a.dataset.sep === "indices" : a.dataset.sep === s.id || (indice && a.dataset.sep === "indices"));
      if (marcar) a.setAttribute("aria-current", a.dataset.sep === "indices" && !grupoInd ? "true" : atual); else a.removeAttribute("aria-current");
    });
    folha.classList.toggle("com-sep", !!s);
    folha.classList.toggle("indice", indice);
    folha.classList.toggle("capa", rota === "inicio");
    if (s) { folha.style.setProperty("--sep", s.cor); folha.style.setProperty("--sep-e", s.corEscuro || s.cor); }
    else { folha.style.removeProperty("--sep"); folha.style.removeProperty("--sep-e"); }
    // Cor da área também na barra de topo (estilo «app bar» da área ativa)
    const raizEst = document.documentElement.style;
    if (s && !indice) { raizEst.setProperty("--area", s.cor); raizEst.setProperty("--area-e", s.corEscuro || s.cor); }
    else { raizEst.removeProperty("--area"); raizEst.removeProperty("--area-e"); }
    // Cabeçalho da folha: área (ligação ao índice do separador) e posição no caderno
    if (indice) {
      // Índice remissivo: cabeçalho neutro; numa ficha ou num termo, ligação de volta ao índice
      const nome = grupoInd ? "Índices" : s.titulo;
      folhaCab.innerHTML = `<span class="folha-cab-area">Índice remissivo</span>${atual === "page" ? `<span class="folha-cab-pag">${esc(nome)}</span>`
        : `<a class="folha-cab-pag folha-cab-lig" href="${rotaSep(s)}">${esc(nome)}<span class="so-leitor"> — abrir o índice</span></a>`}`;
      folhaCab.hidden = false;
    } else if (s) {
      const i = AREAS.indexOf(s), p = tema ? s.temas.indexOf(tema) + 1 : 0;
      folhaCab.innerHTML = tema
        ? `<a class="folha-cab-area" href="${rotaSep(s)}">${esc(s.titulo)}<span class="so-leitor"> — índice da área</span></a><span class="folha-cab-pag">Tema ${p} de ${s.temas.length}</span>`
        : `<span class="folha-cab-area">Separador ${i + 1} de ${AREAS.length}</span>${s.temas.length ? `<span class="folha-cab-pag">Índice</span>` : ""}`;
      folhaCab.hidden = false;
    } else { folhaCab.hidden = true; folhaCab.innerHTML = ""; }
    // Telemóvel: o título da área/página e a pílula de posição vão para a barra de topo (como nas maquetas)
    {
      const tt = $("#topoTitulo"), tp = $("#topoPag");
      if (tt) {
        const h1 = vista.querySelector("h1");
        if (!indice && !s && rota === "inicio") tt.innerHTML = '<span class="topo-emblema"><img src="icons/neuroenf3-emblema.png" alt="" width="26" height="26"></span>Neuro<span class="marca-enf">Enf</span>';
        else tt.textContent = indice ? "Índices" : s ? s.titulo : (h1 ? h1.textContent.trim() : "NeuroEnf");
        const pag = folhaCab.hidden ? "" : (folhaCab.querySelector(".folha-cab-pag") || {}).textContent || "";
        tp.textContent = pag; tp.hidden = !pag;
      }
      const barra = $("#barraAcao");
      if (barra) {
        // Via Verde só onde faz sentido (AVC agudo isquémico); hemorragia, TVC, PRES, etc. ficam com «Deterioração aguda»
        const temaAtual = (rota.match(/^tema-(.+)$/) || [])[1];
        const avc = s && s.id === "avc" && (!temaAtual || ["avc", "avc-isquemico", "trombectomia", "territorios-arteriais"].includes(temaAtual));
        barra.innerHTML = avc
          ? `<span class="barra-acao-txt"><span class="barra-acao-ponto" aria-hidden="true"></span>Suspeita de AVC? Registar a hora de início</span><a class="barra-acao-btn" href="#lista-lv-pre-trombolise">${ic("relogio")}Via Verde AVC</a>`
          : `<button type="button" class="barra-det" data-acao="deterioracao" aria-haspopup="dialog"><span class="det-ponto" aria-hidden="true"></span><span class="det-txt"><span class="det-etq">Protocolo crítico</span><span class="det-tit">Deterioração aguda</span></span><span class="det-acionar">${ic("sirene")}Acionar</span></button>`;
      }
    }
    const id = indice ? "indices" : s ? s.id : (rota === "inicio" ? "#capa" : "");
    virarDir = "";
    if (sepAnterior !== undefined && id !== sepAnterior) {
      const ordem = x => x === "indices" ? SEPS.length : SEPS.findIndex(y => y.id === x);
      const atras = ordem(id) < ordem(sepAnterior);
      virarDir = atras ? "tras" : "frente";
      // Sem View Transitions (ou movimento reduzido): a folha nova entra a rodar um pouco
      if (!emTransicao) { folha.classList.remove("virar", "virar-tras"); void folha.offsetWidth; folha.classList.add(atras ? "virar-tras" : "virar"); }
    }
    sepAnterior = id;
  }
  folha.addEventListener("animationend", ev => { if (ev.target === folha) folha.classList.remove("virar", "virar-tras"); });
  // ── Virar a página do caderno ao mudar de separador (View Transitions: a folha antiga levanta-se e roda pela
  //    lombada, à esquerda; para trás, a folha anterior pousa por cima). Só a folha anima; separadores e barras mudam já.
  let virarDir = "", emTransicao = false;
  const raizHtml = document.documentElement;
  const semMovimento = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  // Separador de destino, previsto a partir do endereço (null = não se sabe; nesse caso não há transição)
  function sepPrevisto() {
    if (pesquisaAtual.trim()) return null;
    const r = decodeURIComponent(location.hash.replace(/^#/, "")) || "inicio";
    if (r === "inicio") return "#capa";
    if (r === "indices") return "indices";
    if (r.startsWith("tema-")) { const s = sepDoTema(r.slice(5)); return s ? s.id : ""; }
    if (r.startsWith("area-")) return sepPorId(r.slice(5)) ? r.slice(5) : null;
    const s = sepDaRota(r);
    return s ? (s.tipo === "indice" ? "indices" : s.id) : null;
  }
  function mudarPagina(fn) {
    const destino = sepPrevisto();
    if (!document.startViewTransition || semMovimento() || document.hidden || destino === null || sepAnterior === undefined || destino === sepAnterior) { fn(); return; }
    let vt;
    try {
      vt = document.startViewTransition(() => {
        emTransicao = true;
        try { fn(); } finally { emTransicao = false; }
        raizHtml.classList.toggle("vt-frente", virarDir === "frente");
        raizHtml.classList.toggle("vt-tras", virarDir === "tras");
        if (!virarDir) raizHtml.classList.add("vt-nada");
      });
    } catch (e) { fn(); return; }
    const limpar = () => raizHtml.classList.remove("vt-frente", "vt-tras", "vt-nada");
    vt.ready.catch(() => {}); vt.updateCallbackDone.catch(() => {});
    vt.finished.then(limpar, limpar);
  }

  // ── Vistas ──
  const linha =(href, titulo, sub, { icone = "", extra = "", cls = "", attrs = "" } = {}) =>
    `<a class="linha${cls ? " " + cls : ""}" href="${href}"${attrs}>${icone}<span class="linha-txt"><span class="linha-tit">${titulo}</span>${sub ? `<span class="linha-sub">${sub}</span>` : ""}</span>${extra}${ic("seta", "ic-seta")}</a>`;

  // ── Início (estrutura do protótipo React): cérebro na faixa, protocolos imediatos, Glasgow rápida, índices ──
  const PROTOCOLOS = [
    { cat: "AVC agudo", etiqueta: "Hora de início", ic: "relogio", tom: "beringela", titulo: "Via Verde AVC", sub: "Trombólise EV e trombectomia", rodape: "Lista de verificação", href: "#lista-lv-pre-trombolise" },
    { cat: "Epilepsia", etiqueta: "Crise ≥ 5 min", ic: "onda", tom: "verde", titulo: "Estado de mal epilético", sub: "Segurança, via aérea, glicemia, tempo", rodape: "Ver passos", href: "#lista-lv-crise-estado-mal" },
    { cat: "TCE e HIC", etiqueta: "Neurocrítico", ic: "precaucao", tom: "vermelho", titulo: "Hipertensão intracraniana", sub: "Alarmes, cabeceira a 30°, PIC", rodape: "Abrir tema", href: "#tema-hic" },
    { cat: "TCE e HIC", etiqueta: "Avaliação", ic: "cerebro", tom: "beringela", titulo: "Traumatismo cranioencefálico", sub: "Glasgow, pupilas, vigilância", rodape: "Abrir tema", href: "#tema-tce" },
  ].filter(p => !p.href.startsWith("#lista-") || listaPorId(p.href.slice(7)));
  const CHIPS = ["Todos", "AVC agudo", "Epilepsia", "TCE e HIC"];
  let chipAtual = "Todos";
  const cartaoProtocolo = p => `<a class="prot" href="${p.href}" data-cat="${esc(p.cat)}"${chipAtual !== "Todos" && p.cat !== chipAtual ? " hidden" : ""}>
      <span class="prot-etq prot-${p.tom}">${ic(p.ic)}${esc(p.etiqueta)}</span>
      <span class="prot-tit">${esc(p.titulo)}</span><span class="prot-sub">${esc(p.sub)}</span>
      <span class="prot-rod"><span>${esc(p.rodape)}</span>${ic("seta", "ic-seta")}</span></a>`;
  // Glasgow-Pupilas rápida (estado da sessão)
  const GCS_OP = [
    { k: "o", nome: "Abertura ocular", op: [[4, "Espontânea"], [3, "Ao som"], [2, "À pressão"], [1, "Nenhuma"], ["NT", "Não testável"]] },
    { k: "v", nome: "Resposta verbal", op: [[5, "Orientada"], [4, "Confusa"], [3, "Palavras"], [2, "Sons"], [1, "Nenhuma"], ["NT", "Não testável"]] },
    { k: "m", nome: "Resposta motora", op: [[6, "Obedece"], [5, "Localiza"], [4, "Flexão normal"], [3, "Flexão anormal"], [2, "Extensão"], [1, "Nenhuma"]] },
  ];
  const GCS_PUP = [[0, "Ambas reagem"], [1, "Uma não reage"], [2, "Nenhuma reage"]];
  const gcs = { aberto: false, o: null, v: null, m: null, p: 0 };
  function gcsHTML() {
    const nt = [gcs.o, gcs.v, gcs.m].includes("NT"), falta = [gcs.o, gcs.v, gcs.m].includes(null);
    const total = nt || falta ? null : gcs.o + gcs.v + gcs.m, baixo = total !== null && total <= 8;
    const mostra = nt ? "NT" : falta ? "—" : total;
    let h = `<div class="gcs-cab"><span class="gcs-num${baixo ? " gcs-baixo" : ""}${falta && !nt ? " gcs-vazio" : ""}" aria-label="${nt ? "Glasgow com componente não testável" : falta ? "Glasgow por avaliar" : "Glasgow " + total}">${mostra}</span>
      <span class="gcs-txt"><span class="gcs-tit">Glasgow-Pupilas</span><span class="gcs-sub">Ocular, verbal, motora e pupilas</span></span>
      <button type="button" class="btn-sec gcs-abrir" data-gcs="abrir" aria-expanded="${gcs.aberto}" aria-controls="gcsCorpo">${gcs.aberto ? "Fechar" : "Avaliar"}</button></div>`;
    if (!gcs.aberto) return h;
    const grupo = (nome, k, op) => `<fieldset class="gcs-grupo"><legend>${nome}</legend><div class="gcs-ops">${op.map(([n, t]) =>
      `<button type="button" data-gcs="${k}" data-v="${n}" aria-pressed="${gcs[k] === n}">${typeof n === "number" && k !== "p" ? `<b>${n}</b> ` : ""}${t}</button>`).join("")}</div></fieldset>`;
    h += `<div class="gcs-corpo" id="gcsCorpo">${GCS_OP.map(g => grupo(g.nome, g.k, g.op)).join("")}${grupo("Pupilas (reação à luz)", "p", GCS_PUP)}
      <p class="gcs-res" aria-live="polite"><span>Glasgow <b>${total === null ? "—" : total}</b> <span class="gcs-comp">(O${gcs.o ?? "?"} V${gcs.v ?? "?"} M${gcs.m ?? "?"})</span></span><span>GCS-P <b class="gcs-p">${total === null ? "—" : total - gcs.p}</b></span></p>
      ${falta && !nt ? `<p class="gcs-nota">Escolha os três componentes para obter o total.</p>` : ""}
      ${baixo ? `<p class="gcs-alerta">${ic("alarme")}Glasgow ≤ 8: via aérea em risco. Chamar a EEMI e o médico de imediato.</p>` : ""}
      <p class="gcs-nota">Comparar com o registo de base. Comunicar de imediato qualquer descida, sobretudo na motora, pupilas desiguais ou novo défice.</p>
      <p class="gcs-nota">Componente não testável (intubação, edema palpebral): registar NT e não somar.</p>
      <a class="gcs-ver" href="#escalas-glasgow">Escala completa com registo${ic("seta", "ic-ref")}</a></div>`;
    return h;
  }
  function vistaInicio() {
    document.title = "NeuroEnf — Guia de Enfermagem em Neurologia";
    let h = `<section class="bloco bloco-prot" aria-labelledby="t-prot">
      <div class="prot-topo"><h2 class="etiqueta" id="t-prot">Protocolos imediatos</h2><a class="prot-todos" href="#listas">Ver todos${ic("seta", "ic-ref")}</a></div>
      <div class="chips prot-chips" role="group" aria-label="Filtrar protocolos">${CHIPS.map(c => `<button type="button" class="chip" data-chip="${esc(c)}" aria-pressed="${c === chipAtual}">${esc(c)}</button>`).join("")}</div>
      <div class="prot-grelha">${PROTOCOLOS.map(cartaoProtocolo).join("")}</div></section>`;
    if (listaPorId("lv-deterioracao")) h += `<button type="button" class="det-cartao" data-acao="deterioracao" aria-haspopup="dialog">
      <span class="det-ponto" aria-hidden="true"></span><span class="det-txt"><span class="det-etq">Protocolo crítico</span><span class="det-tit">Deterioração aguda</span></span>
      <span class="det-acionar">${ic("sirene")}Acionar</span></button>`;
    h += `<section class="cartao gcs" id="gcsRapida" aria-label="Glasgow-Pupilas rápida">${gcsHTML()}</section>`;
    if (SEPS.length) {
      h += `<section class="bloco bloco-indices-capa" aria-label="Índices"><details class="cartao cartao-recolhido indice-capa"><summary>${ic("livro", "ic-tipo")}<span class="rec-tit">Índice</span><span class="rec-cont">${AREAS.length}<span class="so-leitor"> separadores</span></span>${ic("seta", "ic-seta")}</summary><div class="rec-corpo"><ol class="sumario sumario-capa">`;
      h += AREAS.map(s => { const [n, un] = contaSep(s); return `<li><a class="sumario-item" href="${rotaSep(s)}"${estiloSep(s)}><span class="sumario-marca" aria-hidden="true"></span><span class="sumario-txt"><span class="sumario-tit">${esc(s.titulo)}</span></span><span class="pontos" aria-hidden="true"></span>${n ? `<span class="sumario-num">${n}<span class="so-leitor"> ${un}</span></span>` : ""}${ic("seta", "ic-seta")}</a></li>`; }).join("");
      h += `</ol></div></details>`;
      if (INDICES.length) h += `<details class="cartao cartao-recolhido indice-capa"><summary>${ic("patologias", "ic-tipo")}<span class="rec-tit">Índice remissivo</span><span class="rec-cont">${INDICES.length}<span class="so-leitor"> índices</span></span>${ic("seta", "ic-seta")}</summary><div class="rec-corpo"><ol class="sumario sumario-capa sumario-indices">${INDICES.map(s => { const [n, un] = contaSep(s);
        return `<li><a class="sumario-item" href="${rotaSep(s)}"${estiloSep(s)}><span class="sumario-marca" aria-hidden="true"></span><span class="sumario-txt"><span class="sumario-tit">${esc(s.titulo)}</span></span><span class="pontos" aria-hidden="true"></span><span class="sumario-num">${n}<span class="so-leitor"> ${un}</span></span>${ic("seta", "ic-seta")}</a></li>`; }).join("")}</ol></div></details>`;
      h += `</section>`;
    }
    h += `<p class="nota-aviso">${ic("info")}<span>Apoio à prática: não substitui os protocolos do serviço nem a prescrição médica.</span></p>`;
    h += `<p class="rodape">Conteúdo original escrito para a equipa de enfermagem, com base em ${LIVRO}. Inclui ainda cuidados de enfermagem transversais e patologias específicas.</p>`;
    return h;
  }
  // ── Acesso rápido (separador «Rápido» da barra de baixo) ──
  function vistaRapido() {
    document.title = "Acesso rápido — NeuroEnf";
    const temasAlarme = TEMAS.filter(t => t.parte !== "p4" && temAlarme(t)).length;
    let h = `<header class="cab-pagina"><h1 tabindex="-1">Acesso rápido</h1><p class="sub">Urgências e ferramentas de cabeceira</p></header>
      <section class="bloco bloco-rapido" aria-label="Urgências"><div class="lista lista-rapida">`;
    if (listaPorId("lv-deterioracao")) h += `<button type="button" class="linha linha-alarme linha-deterioracao" data-acao="deterioracao" aria-haspopup="dialog">${ic("alarme", "ic-linha ic-alerta")}<span class="linha-txt"><span class="linha-tit">Deterioração neurológica aguda</span><span class="linha-sub">O que fazer já, passo a passo</span></span>${ic("seta", "ic-seta")}</button>`;
    h += linha("#alarmes", "Sinais de alarme", `${temasAlarme} temas`, { icone: ic("alarme", "ic-linha ic-alerta"), cls: "linha-alarme" });
    const r = [];
    if (ESCALAS.length) r.push(linha("#escalas", "Escalas", `${ESCALAS.length} ${ESCALAS.length === 1 ? "escala" : "escalas"}`, { icone: ic("escalas", "ic-linha"), cls: "linha-escalas" }));
    if (FARM.length) r.push(linha("#farmacos", "Fármacos", `${FARM.length} ${FARM.length === 1 ? "fármaco" : "fármacos"}`, { icone: ic("capsula", "ic-linha"), cls: "linha-farmacos" }));
    r.push(linha("#guidelines", "Guidelines", "Nacionais e internacionais", { icone: ic("protocolo", "ic-linha"), cls: "linha-protocolos" }));
    if (LV.length) r.push(linha("#listas", "Listas", "Listas de verificação", { icone: ic("verificar", "ic-linha"), cls: "linha-listas" }));
    h += `<div class="lista-grelha">${r.join("")}</div></div></section>
      <section class="cartao lembretes" aria-labelledby="t-lemb"><h2 class="etiqueta" id="t-lemb">Lembretes de turno</h2><ul>
        <li>Anisocoria nova ou pupila que deixa de reagir: comunicar de imediato.</li>
        <li>Glasgow por componentes (O-V-M), sempre comparado com o registo de base.</li>
        <li>Défice súbito: registar a hora de início ou a última vez que foi visto bem.</li></ul></section>
      <p class="nota-aviso">${ic("info")}<span>Apoio à prática: não substitui os protocolos do serviço nem a prescrição médica.</span></p>`;
    return h;
  }

  // Número de entradas de um separador: temas numa área; doenças, termos ou fármacos num índice
  const contaSep = s => s.rota === "patologias" ? [temasDaParte("p4").length, "temas"] : s.rota === "glossario" ? [GLOSS.length, "termos"]
    : s.rota === "farmacos" ? [FARM.length, "fármacos"] : [s.temas.length, s.temas.length === 1 ? "tema" : "temas"];

  // Índice (k) da primeira secção de alarme, tal como vistaTema numera as secções
  // (a tabela de vigilância, quando é acrescentada, entra em primeiro lugar)
  const deslocVig = t => !(t.seccoes || []).some(s => /^Vigilância: o que/.test(s.t)) && VIGIL_T[t.id] && VIGIL_T[t.id].length ? 1 : 0;
  const kAlarme = t => { const k = (t.seccoes || []).findIndex(s => s.alarme); return k < 0 ? -1 : k + deslocVig(t); };

  // ── Página de um separador: atalhos da área (alarmes, escalas, guidelines) e índice dos temas ──
  function vistaArea(id) {
    const s = sepPorId(id);
    if (!s || s.rota) return null;
    document.title = `${s.titulo} — NeuroEnf`;
    const temas = s.temas.map(temaPorId);
    const comAl = temas.filter(temAlarme);
    const escs = [...new Set(temas.flatMap(t => ESCALAS_DO_TEMA[t.id] || []))].map(x => ESCALAS.find(e => e.id === x)).filter(Boolean);
    const gls = [...new Map(temas.flatMap(t => glDoTema(t.id)).map(x => [x.url, x])).values()].sort((a, b) => (b.ano || 0) - (a.ano || 0));
    let h = `<header class="cab-pagina cab-area"><h1 tabindex="-1">${esc(s.titulo)}</h1>
      <p class="sub">${temas.length} ${temas.length === 1 ? "tema" : "temas"}${comAl.length ? ` · ${comAl.length} com sinais de alarme` : ""}</p></header>`;
    if (comAl.length) {
      h += `<details class="cartao alarme cartao-recolhido atalho-alarmes"><summary>${ic("alarme", "ic-tipo")}<span class="rec-tit">Sinais de alarme</span><span class="rec-cont">${comAl.length}<span class="so-leitor"> temas</span></span>${ic("seta", "ic-seta")}</summary>
        <div class="rec-corpo"><ul class="lista-atalhos">${comAl.map(t => { const k = kAlarme(t);
          return `<li><a href="#tema-${esc(t.id)}"${k >= 0 ? ` data-seccao="${k}"` : ""}><span>${esc(t.titulo)}</span>${ic("seta", "ic-seta")}</a></li>`; }).join("")}</ul></div></details>`;
    }
    if (escs.length || gls.length) {
      h += `<div class="atalhos-area">`;
      if (escs.length) h += `<div class="escalas-tema" role="group" aria-label="Escalas desta área">${escs.map(e =>
        `<a class="btn-sec" href="#escalas-${esc(e.id)}">${ic("escalas")}<span><span class="so-leitor">Escala </span>${esc(rotuloCurto(e))}</span></a>`).join("")}</div>`;
      h += `</div>`;
      if (gls.length) h += grupoGL("Guidelines desta área", gls.map(x => linhaGL(x, false)).join(""), gls.length);
    }
    h += `<section class="bloco bloco-sumario" aria-labelledby="t-sum"><h2 class="etiqueta" id="t-sum">Índice</h2><ol class="sumario">`;
    h += temas.map((t, i) => { const subs = subtemasDe(t);
      return `<li><a class="sumario-item" href="#tema-${esc(t.id)}"><span class="sumario-txt"><span class="sumario-tit">${esc(t.titulo)}</span>${subs.length ? `<span class="sumario-sub">${subs.length} ${subs.length === 1 ? "doença incluída" : "doenças incluídas"}</span>` : ""}</span><span class="pontos" aria-hidden="true"></span><span class="sumario-num"><span class="so-leitor">página </span>${i + 1}</span>${ic("seta", "ic-seta")}</a></li>`; }).join("");
    return h + `</ol></section>`;
  }

  // ── Índices remissivos (no telemóvel, o separador «ÍND» abre esta página) ──
  const IC_INDICE = { patologias: "patologias", glossario: "livro", farmacos: "capsula" };
  const SUB_INDICE = { patologias: "Doenças por ordem alfabética", glossario: "Termos de semiologia e enfermagem", farmacos: "Por doença ou de A a Z" };
  function vistaIndices() {
    document.title = "Índices — NeuroEnf";
    return `<header class="cab-pagina"><h1 tabindex="-1">Índices</h1><p class="sub">Índice remissivo do caderno</p></header>
      <div class="lista lista-indices">${INDICES.map(s => { const [n, un] = contaSep(s);
        return linha(rotaSep(s), esc(s.titulo), `${esc(SUB_INDICE[s.rota] || "")}${n ? ` · ${n} ${un}` : ""}`, { icone: ic(IC_INDICE[s.rota] || "livro", "ic-linha"), cls: "linha-indice" }); }).join("")}</div>`;
  }

  // ── Separador «Cérebro» ──
  function vistaCerebro() {
    document.title = "Cérebro — NeuroEnf";
    return `<header class="cab-pagina"><h1 tabindex="-1">Cérebro</h1>
      <p class="sub">Regiões do cérebro e temas relacionados.</p></header>${alvoCerebro("cerebroPagina")}
      <p class="rodape">Para a localização das lesões, ver também <a href="#tema-topografia">Topografia</a> e <a href="#tema-territorios-arteriais">Territórios arteriais</a>.</p>`;
  }
  // Monta o cérebro interativo (cerebro.js) nos contentores à vista; sem cerebro.js fica o marcador
  function montarCerebro() {
    if (typeof NeuroCerebro === "undefined" || !NeuroCerebro || typeof NeuroCerebro.montar !== "function") return;
    document.querySelectorAll(".cerebro-alvo").forEach(el => {
      if (el.dataset.montado) return;
      el.dataset.montado = "1";
      try { NeuroCerebro.montar(el, { dados: typeof CEREBRO_DADOS !== "undefined" ? CEREBRO_DADOS : undefined, modo: el.id === "cerebroCapa" ? "capa" : "pagina", regiaoInicial: el.id === "cerebroCapa" ? "pre-frontal" : undefined, sobreEscuro: el.id === "cerebroCapa" ? false : undefined, aoAbrirTema: id => irPara("#tema-" + id), nomeTema: id => (temaPorId(id) || {}).titulo || id }); }
      catch (e) { delete el.dataset.montado; console.warn("Cérebro interativo:", e); }
    });
  }

  // ── Referências «…» a outros temas ou secções: passam a botão que leva diretamente lá ──
  const normRef = x => String(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
  const ALIAS_REF = { "avc hemorragico e hsa": "avc-hemorragico", "esclerose multipla, neuromielite otica e outras doencas desmielinizantes": "desmielinizantes" };
  function resolverRef(q, t) {
    const nq = normRef(q);
    if (nq.length < 3) return null;
    if (t) { const k = (t.seccoes || []).findIndex(x => normRef(x.t) === nq); if (k >= 0) return { href: `#tema-${t.id}`, k }; }
    let alvo = TEMAS.find(x => normRef(x.titulo) === nq) || temaPorId(ALIAS_REF[nq]);
    if (!alvo && nq.length >= 10) { const c = TEMAS.filter(x => normRef(x.titulo).startsWith(nq)); if (c.length === 1) alvo = c[0]; }
    if (!alvo || (t && alvo.id === t.id)) return null;
    return { href: `#tema-${alvo.id}`, k: -1 };
  }
  function textoComRefs(raw, t) {
    raw = String(raw);
    let out = "", ultimo = 0;
    const usados = new Set(), ign = termosDoTitulo(t);
    const gl = x => comGlossario(x, usados, ign);
    for (const m of raw.matchAll(/«([^«»]{3,140})»/g)) {
      const alvo = resolverRef(m[1], t);
      if (!alvo) continue;
      out += gl(raw.slice(ultimo, m.index)) + `<a class="ref-ligacao" href="${alvo.href}"${alvo.k >= 0 ? ` data-seccao="${alvo.k}"` : ""}>${esc(m[1])}${ic("seta", "ic-ref")}</a>`;
      ultimo = m.index + m[0].length;
    }
    return out + gl(raw.slice(ultimo));
  }

  // ── Secções recolhíveis: nos temas extensos só se veem os títulos; ao tocar abre-se o conteúdo ──
  const tamanhoTema = secs => secs.reduce((n, x) => n + (x.itens || []).join(" ").length + ((x.tabela && x.tabela.lin) || []).flat().join(" ").length + (x.esquema ? 600 : 0) + (x.marchas ? 600 : 0) + (x.escala ? 800 : 0), 0);
  const temaRecolhivel = secs => secs.length >= 2 && tamanhoTema(secs) > 700;

  function blocoSeccao(s, k, t, recolher) {
    const prec = ePrecaucao(s);
    if (recolher) {
      const n = (s.itens || []).length + ((s.tabela && s.tabela.lin) || []).length + (s.gl || []).length;
      return `<details class="cartao seccao-rec${s.alarme ? " alarme" : prec ? " precaucao" : ""}" id="sec-${k}">
      <summary>${s.alarme ? ic("alarme", "ic-sec") : prec ? ic("precaucao", "ic-sec") : ""}<h2 id="sec-${k}-t" tabindex="-1">${esc(s.t)}</h2>${n ? `<span class="rec-cont">${n}</span>` : ""}${ic("seta", "ic-seta")}</summary>
      <div class="sec-corpo">${corpoSeccao(s, t)}</div></details>`;
    }
    
    return `<section class="cartao${s.alarme ? " alarme" : prec ? " precaucao" : ""}" id="sec-${k}" aria-labelledby="sec-${k}-t">
      ${s.alarme && !/alarme/i.test(s.t) ? `<p class="faixa-alarme">${ic("alarme")}Sinal de alarme</p>` : ""}
      ${prec ? `<p class="faixa-precaucao">${ic("precaucao")}Precaução</p>` : ""}
      <h2 id="sec-${k}-t" tabindex="-1">${s.alarme && /alarme/i.test(s.t) ? ic("alarme") : ""}${esc(s.t)}</h2>${corpoSeccao(s, t)}</section>`;
  }
  // Esquema anatómico (SVG original, em esquemas.js)
  const esquemaHTML = id => {
    const e = (typeof ESQUEMAS !== "undefined" && ESQUEMAS) ? ESQUEMAS[id] : null;
    if (!e) return "";
    const leg = (e.legenda || []).map(l => `<li><span class="amostra ${esc(l.cls)}" aria-hidden="true"></span>${esc(l.txt)}</li>`).join("");
    return `<figure class="esquema"><div class="esquema-svg">${e.svg}</div><figcaption><strong>${esc(e.titulo)}</strong><ul class="legenda">${leg}</ul></figcaption></figure>`;
  };
  // Conteúdo de uma secção (lista e/ou tabela)
  function corpoSeccao(s, t) {
    let h = "";
    if (s.marchas) h += s.marchas.map(id => cartaoMarcha(id, s.tema)).join("");
    if (s.escala) h += escalaEmbutida(s.escala);
    if (s.esquema) h += esquemaHTML(s.esquema);
    if (s.lista) h += listaVerifHTML(listaPorId(s.lista), true);
    if (s.aviso) h += `<p class="nota-terap aviso-seccao">${ic("info")}<span>${textoComRefs(s.aviso, t)}</span></p>`;
    if (s.itens) h += `<ul>${s.itens.map(i => `<li>${textoComRefs(i, t)}</li>`).join("")}</ul>`;
    if (s.iddsi) h += iddsiHTML();
    if (s.gl) h += `<ul class="gl-lista">${s.gl.map(x => linhaGL(x, true)).join("")}</ul><p class="gl-mais"><a href="#guidelines">Ver todas as guidelines${ic("seta", "ic-ref")}</a></p>`;
    if (s.tabela) {
      const cab = s.tabela.cab || [];
      // Quadros comparativos (3+ colunas de texto): no telemóvel, cada linha passa a cartão com o nome de cada coluna
      const empilhar = s.tabela.empilhar || cab.length >= 4;
      h += `<div class="tabela-envolvente${empilhar ? " tabela-empilhada" : ""}" role="region" aria-label="Tabela: ${esc(s.t)}" tabindex="0"><table>`;
      if (cab.length) h += `<thead><tr>${cab.map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>`;
      h += `<tbody>` + (s.tabela.lin || []).map(l => `<tr>${l.map((c, i) => i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td${cab[i] ? ` data-rot="${esc(cab[i])}"` : ""}>${textoComRefs(c, t)}</td>`).join("")}</tr>`).join("");
      h += `</tbody></table></div>`;
      if (s.tabela.nota) h += `<p class="nota">${textoComRefs(s.tabela.nota, t)}</p>`;
    }
    return h;
  }

  // ── Níveis IDDSI (International Dysphagia Diet Standardisation Initiative, www.iddsi.org) ──
  const IDDSI = [
    { n: "7", cor: "n7", beb: "", ali: "Normal · Mole", como: "Normal: alimentos do dia a dia. Mole: macios e fáceis de mastigar, sem pedaços duros, rijos ou fibrosos." },
    { n: "6", cor: "n6", beb: "", ali: "Macio e pedaços pequenos", como: "Pedaços até 1,5 × 1,5 cm no adulto (a unha do polegar), macios e húmidos, que se desfazem com a pressão do garfo. É preciso mastigar." },
    { n: "5", cor: "n5", beb: "", ali: "Picado e húmido", como: "Pedaços muito pequenos (no adulto, até 4 mm de largura e 15 mm de comprimento), húmidos e ligados, que se esmagam com a língua. Mastigação mínima." },
    { n: "4", cor: "n4", beb: "Extremamente espesso", ali: "Puré", como: "Come-se à colher, liso e sem grumos; cai da colher de uma só vez quando se inclina e mantém a forma no prato. O garfo deixa marcas na superfície. Não é preciso mastigar." },
    { n: "3", cor: "n3", beb: "Moderadamente espesso", ali: "Liquidificado", como: "Bebe-se do copo ou come-se à colher, sem pedaços; escorre devagar entre os dentes do garfo. Na seringa ficam mais de 8 mL." },
    { n: "2", cor: "n2", beb: "Ligeiramente espesso", ali: "", como: "Escorre depressa da colher; é preciso esforço para beber pela palhinha. Na seringa ficam 4 a 8 mL." },
    { n: "1", cor: "n1", beb: "Muito ligeiramente espesso", ali: "", como: "Mais espesso do que a água, mas passa pela palhinha. Na seringa ficam 1 a 4 mL." },
    { n: "0", cor: "n0", beb: "Fino", ali: "", como: "Escorre como a água. Na seringa fica menos de 1 mL." }
  ];
  function iddsiHTML() {
    let h = `<figure class="iddsi-fig"><a href="imagens/iddsi-diagrama.webp" target="_blank" rel="noopener" aria-label="Abrir o diagrama IDDSI em tamanho grande"><img src="imagens/iddsi-diagrama.webp" width="1400" height="1158" loading="lazy" alt="Diagrama IDDSI: alimentos do nível 3 ao 7 (Liquidificado, Puré, Picado e húmido, Macio e pedaços pequenos, Mole e Normal) e bebidas do nível 0 ao 4 (Fino, Muito ligeiramente espesso, Ligeiramente espesso, Moderadamente espesso e Extremamente espesso), com os alimentos de textura variável ao lado dos níveis 5 a 7."></a><figcaption>Diagrama IDDSI Completo 2.2 (abril de 2026), versão portuguesa. © The International Dysphagia Diet Standardisation Initiative 2019, <a href="https://iddsi.org/framework/" target="_blank" rel="noopener">iddsi.org/framework</a>. Licenciado por CreativeCommons Attribution-Sharealike 4.0 (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>). Não são permitidas obras derivadas além da tradução. Esta app não é um recurso oficial da IDDSI.</figcaption></figure>`;
    h += `<ol class="iddsi" aria-label="Níveis IDDSI, do 7 ao 0">`;
    h += IDDSI.map(x => `<li class="iddsi-nivel"><span class="iddsi-num ${x.cor}" aria-hidden="true">${x.n}</span><div><p class="iddsi-nome"><span class="so-leitor">Nível ${x.n}: </span>${x.ali ? `<span class="iddsi-ali">${esc(x.ali)}</span>` : ""}${x.ali && x.beb ? `<span class="iddsi-sep"> · </span>` : ""}${x.beb ? `<span class="iddsi-beb">${esc(x.beb)}</span>` : ""}</p><p class="iddsi-como">${esc(x.como)}</p></div></li>`).join("");
    h += `<li class="iddsi-nivel iddsi-trans"><span class="iddsi-num ntr" aria-hidden="true">T</span><div><p class="iddsi-nome"><span class="iddsi-ali">Alimentos de textura variável</span></p><p class="iddsi-como">Começam firmes e amolecem ou derretem com a saliva ou o calor (ex.: bolacha tipo wafer). Só se indicados pela terapia da fala.</p></div></li></ol>`;
    h += `<p class="iddsi-legenda"><span class="iddsi-ali">Alimentos</span> · <span class="iddsi-beb">Bebidas</span></p>`;
    h += `<p class="nota">Teste da seringa (bebidas, níveis 0 a 3): seringa de bico fino de 10 mL cheia, deixar escorrer 10 segundos e ver quanto fica. Nos níveis 4 a 7 usam-se os testes do garfo e da colher. A consistência prescrita é sempre a da avaliação da deglutição. Fonte: IDDSI, Diagrama Completo 2.2 (2026), www.iddsi.org.</p>`;
    return h;
  }

  // ── Marchas (marchas.js é opcional) ──
  const TEM_MARCHAS = typeof MARCHAS !== "undefined" && typeof MARCHAS_DO_TEMA !== "undefined";
  const marchasDoTema = id => TEM_MARCHAS ? (MARCHAS_DO_TEMA[id] || []).filter(m => MARCHAS[m]) : [];
  function cartaoMarcha(id, temaAtual) {
    const m = MARCHAS[id];
    const outros = Object.keys(MARCHAS_DO_TEMA).filter(tid => tid !== temaAtual && tid !== "semiologia" && MARCHAS_DO_TEMA[tid].includes(id))
      .map(tid => TEMAS.find(x => x.id === tid)).filter(Boolean);
    const idH = `marcha-${esc(id)}-t`;
    return `<article class="marcha" aria-labelledby="${idH}">
      <h3 id="${idH}">${esc(m.nome)}</h3>
      <figure class="marcha-anim" data-marcha="${esc(id)}">
        <div class="nm-tela" role="img" aria-label="Animação esquemática da ${esc(m.nome.toLowerCase())}, vista de lado e de frente"></div>
        <figcaption><span>Animação esquemática</span><span class="nm-botoes">
          <button type="button" class="btn-sec nm-btn" data-nm="pausa">Pausar</button>
          <button type="button" class="btn-sec nm-btn" data-nm="lento" aria-pressed="false">Lento</button></span></figcaption>
      </figure>
      <p class="marcha-sub">O que observar</p>
      <ul>${m.observar.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <p class="marcha-surge"><strong>Onde surge:</strong> ${esc(m.surge)}</p>
      ${m.cuidados.length ? `<p class="marcha-sub">Cuidados de enfermagem</p><ul>${m.cuidados.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${outros.length ? `<p class="marcha-ver">Ver também: ${outros.map(o => `<a href="#tema-${esc(o.id)}">${esc(o.titulo)}</a>`).join(" · ")}</p>` : ""}
    </article>`;
  }

  // ── Guidelines nacionais e internacionais ──
  // guidelines.js traz a lista de base (funciona sem rede). Com rede, a app vai buscar guidelines.json
  // (sempre ao servidor) e guarda a versão mais recente neste dispositivo.
  const dataPT = d => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ""); return m ? `${m[3]}/${m[2]}/${m[1]}` : (d || ""); };
  const ETQ_REVER = `<span class="etq-rever">A rever</span>`;
  const CHAVE_GL = "neuroenf-guidelines";
  const glValido = d => d && typeof d === "object" && Array.isArray(d.itens) && /^\d{4}-\d{2}-\d{2}/.test(d.atualizado || "");
  let GL = typeof GUIDELINES_BASE !== "undefined" && glValido(GUIDELINES_BASE) ? GUIDELINES_BASE : { atualizado: "", itens: [], sociedades: [] };
  try { const g = JSON.parse(localStorage.getItem(CHAVE_GL) || "null"); if (glValido(g) && g.atualizado >= GL.atualizado) GL = g; } catch (e) { /* armazenamento indisponível */ }
  let glEstado = "guardada"; // guardada | atualizada | sem-rede
  let glFiltro = "todas", glTexto = "";
  const GL_GRUPOS = ["AVC", "Epilepsia e estado de mal", "Cefaleias", "Doenças do movimento", "Demências, défice cognitivo e delirium", "Doenças desmielinizantes", "Doenças neuromusculares", "Infeções do SNC e encefalites", "Neurocríticos e urgência", "Neurossonologia", "Sono", "Neuro-oncologia", "Reabilitação, disfagia e cuidados de enfermagem", "Cuidados paliativos"];
  const glItens = () => (GL.itens || []).filter(x => x && x.titulo && x.url);
  const glNovo = x => { if (!x.novo) return false; const d = new Date(x.novo); d.setDate(d.getDate() + 90); return d >= new Date(); };
  const glDoTema = id => glItens().filter(x => (x.temas || []).includes(id)).sort((a, b) => (b.ano || 0) - (a.ano || 0));
  function atualizarGuidelines() {
    if (location.protocol === "file:") { glEstado = "local"; return; }
    if (!navigator.onLine || typeof fetch !== "function") { glEstado = "sem-rede"; return; }
    fetch("guidelines.json?t=" + Date.now(), { cache: "no-store" }).then(r => r.ok ? r.json() : null).then(d => {
      if (!glValido(d)) return;
      glEstado = "atualizada";
      const mudou = d.atualizado !== GL.atualizado || JSON.stringify(d.itens) !== JSON.stringify(GL.itens);
      if (d.atualizado >= GL.atualizado) { GL = d; try { localStorage.setItem(CHAVE_GL, JSON.stringify(d)); } catch (e) { /* sem espaço */ } }
      const r = location.hash.replace(/^#/, "");
      if (mudou && (r === "guidelines" || r.startsWith("tema-") || r.startsWith("area-"))) { const y = window.scrollY; render(); window.scrollTo(0, y); }
      else { const e = document.querySelector(".gl-estado"); if (e) { e.className = "gl-estado gl-estado-atualizada"; e.innerHTML = `${ic("visto")}<span>Lista atualizada agora</span>`; } }
    }).catch(() => { glEstado = "sem-rede"; });
  }
  window.addEventListener("online", atualizarGuidelines);
  const glNorm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const ambGL = x => x.ambito === "nacional" ? "nacional" : "internacional";
  function linhaGL(x, semTemas) {
    const temas = (x.temas || []).map(temaPorId).filter(Boolean);
    return `<li class="gl-item" data-amb="${ambGL(x)}" data-txt="${esc(glNorm([x.titulo, x.entidade, x.nota, x.grupo, x.ano].join(" ")))}">
      <a class="gl-titulo" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.titulo)}${ic("externo", "ic-ref")}<span class="so-leitor"> (abre noutro separador)</span></a>
      <p class="gl-meta"><span class="gl-amb gl-${ambGL(x) === "nacional" ? "nac" : "int"}">${ambGL(x) === "nacional" ? "Nacional" : "Internacional"}</span>${esc(x.entidade || "")}${x.ano ? ` · ${esc(String(x.ano))}` : ""}${glNovo(x) ? ` <span class="gl-novo">Novo</span>` : ""}</p>
      ${x.nota ? `<p class="gl-nota">${esc(x.nota)}</p>` : ""}
      ${temas.length && !semTemas ? `<p class="gl-temas">Na app: ${temas.map(t => `<a href="#tema-${esc(t.id)}">${esc(t.titulo)}</a>`).join(" · ")}</p>` : ""}
    </li>`;
  }
  const grupoGL = (titulo, lis, n) => `<details class="cartao seccao-rec gl-grupo"><summary><h2 tabindex="-1">${esc(titulo)}</h2><span class="rec-cont">${n}</span>${ic("seta", "ic-seta")}</summary>
      <div class="sec-corpo"><ul class="gl-lista">${lis}</ul></div></details>`;
  function vistaGuidelines() {
    document.title = "Guidelines — NeuroEnf";
    const itens = glItens();
    const estado = glEstado === "atualizada" ? "Lista atualizada agora" : glEstado === "sem-rede" ? "Sem rede: a mostrar a lista guardada neste dispositivo" : glEstado === "local" ? "Lista incluída nesta versão da app" : "A procurar atualizações…";
    let h = `<header class="cab-pagina">
        <h1 tabindex="-1">Guidelines</h1>
        <p class="sub">Nacionais e internacionais · ${itens.length} documentos${GL.atualizado ? ` · lista revista a ${esc(dataPT(GL.atualizado.slice(0, 10)))}` : ""}</p>
        <p class="gl-estado gl-estado-${glEstado}" role="status">${ic(glEstado === "sem-rede" ? "info" : "visto")}<span>${estado}</span></p>
      </header>
      <section class="cartao gl-filtros" aria-label="Filtrar guidelines">
        <div class="gl-chips" role="group" aria-label="Âmbito">
          ${[["todas", "Todas"], ["nacional", "Nacionais"], ["internacional", "Internacionais"]].map(([v, r]) => `<button type="button" class="gl-chip" data-gl-filtro="${v}" aria-pressed="${glFiltro === v}">${r}</button>`).join("")}
        </div>
        <label class="so-leitor" for="glTexto">Procurar nas guidelines</label>
        <input id="glTexto" class="gl-procurar" type="search" placeholder="Procurar (ex.: trombólise, ESO, 2025)" value="${esc(glTexto)}" autocomplete="off">
      </section><div id="glGrupos">`;
    const grupos = GL_GRUPOS.concat([...new Set(itens.map(x => x.grupo))].filter(g => g && !GL_GRUPOS.includes(g)));
    grupos.forEach(g => {
      const lst = itens.filter(x => x.grupo === g).sort((a, b) => (ambGL(a) === ambGL(b) ? 0 : ambGL(a) === "nacional" ? -1 : 1) || (b.ano || 0) - (a.ano || 0));
      if (lst.length) h += grupoGL(g, lst.map(linhaGL).join(""), lst.length);
    });
    const soc = (GL.sociedades || []).filter(s => s && s.nome && s.url);
    if (soc.length) h += grupoGL("Sociedades e entidades", soc.map(s => `<li class="gl-item" data-amb="${ambGL(s)}" data-txt="${esc(glNorm([s.nome, s.area].join(" ")))}"><a class="gl-titulo" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.nome)}${ic("externo", "ic-ref")}<span class="so-leitor"> (abre noutro separador)</span></a><p class="gl-meta"><span class="gl-amb gl-${ambGL(s) === "nacional" ? "nac" : "int"}">${ambGL(s) === "nacional" ? "Nacional" : "Internacional"}</span>${esc(s.area || "")}</p></li>`).join(""), soc.length);
    h += `</div><p class="vazio gl-vazio" hidden>Nenhuma guideline corresponde à procura.</p>
      <p class="rodape">As guidelines abrem no site da entidade que as publica. Confirmar sempre a versão em vigor e seguir os protocolos do hospital e a prescrição. Esta lista é revista periodicamente e atualiza-se sozinha sempre que a app tem rede.</p>`;
    setTimeout(glAplicar, 0);
    return h;
  }
  // Filtra sem redesenhar a página (mantém o foco e a posição)
  function glAplicar() {
    const raiz = document.getElementById("glGrupos");
    if (!raiz) return;
    const txt = glNorm(glTexto.trim());
    let total = 0;
    raiz.querySelectorAll(".gl-grupo").forEach(g => {
      let n = 0;
      g.querySelectorAll(".gl-item").forEach(li => {
        const ok = (glFiltro === "todas" || li.dataset.amb === glFiltro) && (!txt || li.dataset.txt.includes(txt));
        li.hidden = !ok; if (ok) n++;
      });
      g.hidden = !n; total += n;
      const c = g.querySelector(".rec-cont"); if (c) c.textContent = n;
      if (txt && n) g.open = true;
    });
    document.querySelectorAll("[data-gl-filtro]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.glFiltro === glFiltro)));
    const v = document.querySelector(".gl-vazio"); if (v) v.hidden = total > 0;
  }
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-gl-filtro]");
    if (b) { glFiltro = b.dataset.glFiltro; glAplicar(); }
    // Deterioração aguda: abre o modal com a lista de verificação
    const det = ev.target.closest('[data-acao="deterioracao"]');
    if (det) { ev.preventDefault(); abrirDeterioracao(det); return; }
    // Início: filtros dos protocolos imediatos
    const chip = ev.target.closest("[data-chip]");
    if (chip) {
      chipAtual = chip.dataset.chip;
      document.querySelectorAll("[data-chip]").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.chip === chipAtual)));
      document.querySelectorAll(".prot[data-cat]").forEach(c => { c.hidden = chipAtual !== "Todos" && c.dataset.cat !== chipAtual; });
      return;
    }
    // Início: Glasgow-Pupilas rápida
    const g = ev.target.closest("[data-gcs]");
    if (g) {
      const k = g.dataset.gcs;
      if (k === "abrir") gcs.aberto = !gcs.aberto; else gcs[k] = g.dataset.v === "NT" ? "NT" : Number(g.dataset.v);
      const caixa = $("#gcsRapida"); if (!caixa) return;
      caixa.innerHTML = gcsHTML();
      const f = k === "abrir" ? caixa.querySelector(".gcs-abrir") : caixa.querySelector(`[data-gcs="${k}"][data-v="${g.dataset.v}"]`);
      if (f) f.focus({ preventScroll: true });
    }
  });

  // ── Modal «Deterioração aguda»: lista de verificação com hora de início e progresso (só nesta sessão) ──
  // Partilha as marcas e as horas com a lista «Deterioração neurológica aguda» (estadoLV), só nesta sessão
  const detEstado = { inicio: null, confirmar: false };
  const detSt = () => estadoLV["lv-deterioracao"] || (estadoLV["lv-deterioracao"] = {});
  let detUltimo = null;
  const detModal = document.createElement("div");
  detModal.className = "det-modal"; detModal.hidden = true;
  document.body.appendChild(detModal);
  const horaPT = d => d.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
  function detDesenhar() {
    const lv = listaPorId("lv-deterioracao"); if (!lv) return;
    const st = detSt(), n = lv.itens.filter((_, i) => st[i]).length, total = lv.itens.length;
    detModal.innerHTML = `<div class="det-caixa" role="dialog" aria-modal="true" aria-labelledby="detTit" aria-describedby="detResumo">
      <header class="det-cab"><div class="det-cab-l"><span class="det-ic">${ic("sirene")}</span><div><p class="det-etq">Protocolo crítico</p><h2 id="detTit">${esc(lv.titulo)}</h2></div></div>
        <button type="button" class="det-fechar" data-det="fechar" aria-label="Fechar">${ic("fechar")}</button>
        <div class="det-meta"><span class="det-hora">${ic("relogio")}Início: ${detEstado.inicio ? horaPT(detEstado.inicio) : "--:--"}</span><span aria-live="polite">${n} de ${total} feitos</span></div>
        <div class="det-prog" aria-hidden="true"><span style="width:${(n / total) * 100}%"></span></div></header>
      <div class="det-corpo"><p id="detResumo" class="det-resumo">${esc(lv.resumo || "")}</p><ol class="det-passos">${lv.itens.map((x, i) => `<li><label class="det-passo${st[i] ? " feito" : ""}"><input type="checkbox" data-det-passo="${i}"${st[i] ? " checked" : ""}><span class="det-num" aria-hidden="true">${st[i] ? ic("visto") : i + 1}</span><span class="det-p-txt">${esc(x)}${st[i] ? `<time class="det-p-hora">${esc(st[i])}</time>` : ""}</span></label></li>`).join("")}</ol>
        <p class="det-nota">As marcas e as horas ficam só neste dispositivo enquanto a app está aberta. Registar no processo clínico.</p></div>
      <footer class="det-rod"><button type="button" class="btn-sec" data-det="recomecar">${detEstado.confirmar ? "Confirmar: limpar tudo" : "Recomeçar"}</button><a class="btn-sec det-lista-sec" href="#lista-lv-deterioracao" data-det="lista">Lista</a><button type="button" class="det-lista" data-det="copiar">${ic("copiar")}<span>Copiar registo</span></button></footer></div>`;
  }
  function detTexto() {
    const lv = listaPorId("lv-deterioracao"), st = detSt();
    return [`${lv.titulo}${detEstado.inicio ? " — início " + horaPT(detEstado.inicio) : ""}`, ...lv.itens.map((x, i) => `${st[i] ? "[x] " + st[i] : "[ ]      "} ${i + 1}. ${x}`)].join("\n");
  }
  function abrirDeterioracao(origem) {
    if (!listaPorId("lv-deterioracao")) { location.hash = "#lista-lv-deterioracao"; return; }
    detUltimo = origem || document.activeElement;
    if (!detEstado.inicio) detEstado.inicio = new Date();
    detEstado.confirmar = false;
    detDesenhar(); detModal.hidden = false; document.body.classList.add("modal-aberto");
    const f = detModal.querySelector(".det-fechar"); if (f) f.focus();
  }
  function fecharDeterioracao() {
    if (detModal.hidden) return;
    detModal.hidden = true; document.body.classList.remove("modal-aberto");
    // Se a lista estiver aberta por trás, mostra as marcas e as horas feitas no modal
    document.querySelectorAll('.lista-verif[data-lv="lv-deterioracao"]').forEach(caixa => {
      const st = detSt();
      caixa.querySelectorAll("input[data-lv-i]").forEach(cb => { const i = Number(cb.dataset.lvI); cb.checked = !!st[i]; const t = cb.closest("li").querySelector(".lv-hora"); if (t) t.textContent = st[i] || ""; });
      atualizarLV(caixa);
    });
    if (detUltimo && detUltimo.isConnected) detUltimo.focus();
  }
  detModal.addEventListener("click", ev => {
    if (ev.target === detModal) { fecharDeterioracao(); return; }
    const a = ev.target.closest("[data-det]"); if (!a) return;
    const acao = a.dataset.det;
    if (acao === "fechar" || acao === "lista") { fecharDeterioracao(); return; }
    if (acao === "recomecar") {
      if (!detEstado.confirmar) { detEstado.confirmar = true; detDesenhar(); detModal.querySelector('[data-det="recomecar"]').focus(); return; }
      estadoLV["lv-deterioracao"] = {}; detEstado.inicio = new Date(); detEstado.confirmar = false;
      detDesenhar(); detModal.querySelector('[data-det="recomecar"]').focus(); return;
    }
    if (acao === "copiar") {
      const span = a.querySelector("span"), txt = detTexto();
      const ok = () => { span.textContent = "Copiado"; setTimeout(() => { if (span.isConnected) span.textContent = "Copiar registo"; }, 1800); };
      try { navigator.clipboard.writeText(txt).then(ok, () => { span.textContent = "Não foi possível copiar"; }); } catch (e) { span.textContent = "Não foi possível copiar"; }
    }
  });
  detModal.addEventListener("change", ev => {
    const i = ev.target.dataset && ev.target.dataset.detPasso; if (i === undefined) return;
    const k = Number(i), st = detSt();
    if (ev.target.checked) st[k] = horaAgora(); else delete st[k];
    detEstado.confirmar = false;
    detDesenhar(); const c = detModal.querySelector(`[data-det-passo="${k}"]`); if (c) c.focus();
  });
  document.addEventListener("keydown", ev => {
    if (detModal.hidden) return;
    if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); fecharDeterioracao(); return; }
    if (ev.key === "Tab") {
      const f = [...detModal.querySelectorAll("button, a[href], input")];
      const a = f[0], z = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === a) { ev.preventDefault(); z.focus(); }
      else if (!ev.shiftKey && document.activeElement === z) { ev.preventDefault(); a.focus(); }
    }
  }, true);
  document.addEventListener("input", ev => {
    if (ev.target.id === "glTexto") { glTexto = ev.target.value; glAplicar(); }
  });

  // ── Listas de verificação: marcar à cabeceira; a hora de cada ponto fica registada (só nesta sessão) ──
  const estadoLV = {};
  const horaAgora = () => new Date().toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
  function listaVerifHTML(x, embutida) {
    if (!x) return "";
    const st = estadoLV[x.id] || {};
    const feitos = x.itens.filter((_, i) => st[i]).length;
    return `<div class="lista-verif" data-lv="${esc(x.id)}">
      ${!embutida && x.resumo ? `<p class="resumo">${esc(x.resumo)}</p>` : ""}
      <div class="lv-barra"><p class="lv-progresso" role="status" aria-live="polite"><strong>${feitos}</strong> de ${x.itens.length} feitos</p>
        <div class="lv-acoes"><button type="button" class="btn-sec" data-lv-acao="copiar">${ic("copiar")}<span>Copiar</span></button><button type="button" class="btn-sec" data-lv-acao="limpar">${ic("fechar")}<span>Limpar</span></button></div></div>
      <ol class="lv-itens">${x.itens.map((it, i) => `<li><label><input type="checkbox" data-lv-i="${i}"${st[i] ? " checked" : ""}><span class="lv-txt">${textoComRefs(it)}</span><time class="lv-hora">${st[i] ? esc(st[i]) : ""}</time></label></li>`).join("")}</ol>
      <p class="lv-nota">${ic("info")}<span>As marcas e as horas ficam só neste dispositivo enquanto a app está aberta. Registar no processo clínico.</span></p></div>`;
  }
  function atualizarLV(caixa) {
    const x = listaPorId(caixa.dataset.lv); if (!x) return;
    const st = estadoLV[x.id] || {};
    const feitos = x.itens.filter((_, i) => st[i]).length;
    const pr = caixa.querySelector(".lv-progresso");
    if (pr) pr.innerHTML = `<strong>${feitos}</strong> de ${x.itens.length} feitos`;
    caixa.classList.toggle("lv-completa", feitos === x.itens.length);
  }
  main.addEventListener("change", ev => {
    const cb = ev.target.closest && ev.target.closest("input[data-lv-i]");
    if (!cb) return;
    const caixa = cb.closest(".lista-verif"), id = caixa.dataset.lv, i = Number(cb.dataset.lvI);
    const st = estadoLV[id] || (estadoLV[id] = {});
    if (cb.checked) st[i] = horaAgora(); else delete st[i];
    const t = cb.closest("li").querySelector(".lv-hora"); if (t) t.textContent = st[i] || "";
    atualizarLV(caixa);
  });
  main.addEventListener("click", ev => {
    const b = ev.target.closest && ev.target.closest("[data-lv-acao]");
    if (!b) return;
    const caixa = b.closest(".lista-verif"), x = listaPorId(caixa.dataset.lv); if (!x) return;
    const st = estadoLV[x.id] || {};
    if (b.dataset.lvAcao === "limpar") {
      delete estadoLV[x.id];
      caixa.querySelectorAll("input[data-lv-i]").forEach(c => { c.checked = false; });
      caixa.querySelectorAll(".lv-hora").forEach(t => { t.textContent = ""; });
      atualizarLV(caixa);
    } else if (b.dataset.lvAcao === "copiar") {
      const txt = `${x.titulo} (${new Date().toLocaleDateString("pt-PT")}):\n` + x.itens.map((it, i) => `${st[i] ? "[x] " + st[i] : "[ ]"} ${it}`).join("\n");
      copiarTexto(txt, b);
    }
  });
  function copiarTexto(txt, botao) {
    const ok = () => { const sp = botao.querySelector("span"); if (!sp) return; const o = sp.textContent; sp.textContent = "Copiado"; setTimeout(() => { sp.textContent = o; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, () => {});
    else { const a = document.createElement("textarea"); a.value = txt; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); ok(); } catch (e) {} a.remove(); }
  }
  function vistaListas() {
    document.title = "Listas de verificação — NeuroEnf";
    let h = `<header class="cab-pagina"><h1 tabindex="-1">Listas de verificação</h1>
      <p class="sub">Para marcar à cabeceira, por ordem. Cada lista também aparece no tema respetivo.</p></header>`;
    if (!LV.length) return h + `<p class="sub">Ainda não há listas.</p>`;
    h += `<section class="bloco"><div class="lista">` + LV.map(x => {
      const t = temaPorId(x.tema);
      return linha(`#lista-${esc(x.id)}`, esc(x.titulo), `${x.itens.length} pontos${t ? " · " + esc(t.titulo) : ""}`, { icone: ic("verificar", "ic-linha") });
    }).join("") + `</div></section>`;
    return h;
  }
  function vistaLista(id) {
    const x = listaPorId(id);
    if (!x) return null;
    document.title = `${x.titulo} — NeuroEnf`;
    const t = temaPorId(x.tema);
    return `<header class="cab-tema"><a class="voltar" href="#listas">${ic("voltar")}<span>Listas de verificação</span></a>
      <div class="cab-tema-linha"><div class="cab-tema-txt"><h1 tabindex="-1">${esc(x.titulo)}</h1>
      ${t ? `<p class="meta">Tema: <a href="#tema-${esc(t.id)}">${esc(t.titulo)}</a></p>` : ""}</div>
      <button type="button" class="btn-sec btn-imprimir" data-acao="imprimir">${ic("imprimir")}<span>Imprimir</span></button></div></header>
      <section class="cartao">${listaVerifHTML(x, false)}</section>
      <p class="rodape">Lista de apoio; segue sempre o protocolo do hospital e a prescrição.</p>`;
  }

  // ── Patologias A–Z: índice de letras (fechadas), com filtro; grupos (AVC, Demências) e doenças incluídas por baixo ──
  let filtroPat = "";
  function vistaPatologias() {
    const parte = PARTES.find(p => p.id === "p4");
    const nome = parte ? (NOME_CURTO_PARTE.p4 || parte.nome) : "Patologias A–Z";
    document.title = `${nome} — NeuroEnf`;
    const ent = entradasAZ();
    if (!ent.length) return semDados(nome);
    const letras = new Map();
    ent.forEach(e => {
      const l = semAcentos(e.nome).charAt(0).toUpperCase();
      if (!letras.has(l)) letras.set(l, []);
      letras.get(l).push(e);
    });
    const subLig = (href, txt, k = -1) => `<a class="pat-sub" href="${href}"${k >= 0 ? ` data-seccao="${k}"` : ""}>${txt}${ic("seta", "ic-seta")}</a>`;
    let h = `<header class="cab-pagina"><h1 tabindex="-1">${esc(nome)}</h1>
        <div class="filtro-farm">
          <label class="so-leitor" for="filtroPat">Filtrar patologias</label>
          <span class="pesquisa-ic" aria-hidden="true">${ic("pesquisa")}</span>
          <input id="filtroPat" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="Filtrar patologias (ex.: epilepsia)">
        </div>
        <p class="sub filtro-estado" id="estadoPat" role="status" aria-live="polite"></p>
      </header><div class="lista-az lista-pat">`;
    letras.forEach((lista, l) => {
      h += `<details class="grupo-letra grupo-letra-rec grupo-pat">
        <summary><h2 class="letra">${esc(l)}</h2><span class="pontos" aria-hidden="true"></span><span class="rec-cont">${lista.length}</span>${ic("seta", "ic-seta")}</summary><div class="lista">`;
      lista.forEach(e => {
        if (e.tipo === "grupo") {
          const filtro = textoFiltro(e.nome, ...e.temas.map(t => t.titulo));
          h += `<div class="pat-entrada" data-filtro="${filtro}"><p class="pat-grupo"><span>${esc(e.nome)}</span><span class="rec-cont">${e.temas.length}</span></p>
            <div class="pat-subs">${e.temas.map(t => subLig(`#tema-${esc(t.id)}`, esc(t.titulo))).join("")}</div></div>`;
        } else {
          const t = e.t, subs = subtemasDe(t);
          const filtro = textoFiltro(t.titulo, ...subs.map(x => x.nome));
          h += `<div class="pat-entrada" data-filtro="${filtro}">${linha(`#tema-${esc(t.id)}`, esc(t.titulo), subs.length ? `${subs.length} doenças incluídas` : "")}`;
          if (subs.length) h += `<div class="pat-subs">${subs.map(x => { const a = alvoSubtema(t, x); return subLig(a.href, esc(x.nome), a.k); }).join("")}</div>`;
          h += `</div>`;
        }
      });
      h += `</div></details>`;
    });
    return h + `</div>`;
  }
  function ligarPatologias() {
    const campo = $("#filtroPat"), estado = $("#estadoPat");
    if (!campo) return;
    campo.value = filtroPat;
    const aplicar = () => {
      filtroPat = campo.value;
      const q = semAcentos(campo.value.trim());
      let n = 0;
      vista.querySelectorAll("details.grupo-pat").forEach(d => {
        let vis = 0;
        d.querySelectorAll(".pat-entrada").forEach(el => { const ok = !q || bateFiltro(el.dataset.filtro, q); el.hidden = !ok; if (ok) vis++; });
        d.hidden = !vis; n += vis;
        if (q && vis) { if (!d.open) { d.open = true; d.dataset.auto = "1"; } }
        else if (!q && d.dataset.auto) { d.open = false; delete d.dataset.auto; }
      });
      estado.textContent = q ? (n ? `${n} ${n === 1 ? "resultado" : "resultados"}` : "Nenhuma patologia com esse nome.") : "";
    };
    campo.addEventListener("input", aplicar);
    if (filtroPat) aplicar();
  }

  // ── Glossário: termos por ordem alfabética, agrupados por letra (fechadas), com filtro ──
  let filtroGl = "";
  function vistaGlossario(alvoId) {
    document.title = "Glossário — NeuroEnf";
    if (!GLOSS.length) return semDados("Glossário");
    const alvo = alvoId ? termoGl(alvoId) : null;
    const letras = new Map();
    GLOSS.forEach(g => {
      const l = semAcentos(g.t).charAt(0).toUpperCase();
      if (!letras.has(l)) letras.set(l, []);
      letras.get(l).push(g);
    });
    let h = `<header class="cab-pagina">
        <h1 tabindex="-1">Glossário</h1>
        <div class="filtro-farm">
          <label class="so-leitor" for="filtroGl">Filtrar termos</label>
          <span class="pesquisa-ic" aria-hidden="true">${ic("pesquisa")}</span>
          <input id="filtroGl" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="Filtrar termos (ex.: afasia)">
        </div>
        <p class="sub filtro-estado" id="estadoGl" role="status" aria-live="polite"></p>
      </header><div class="lista-az lista-gl">`;
    letras.forEach((lista, l) => {
      const aberta = alvo && lista.includes(alvo);
      h += `<details class="grupo-letra grupo-letra-rec grupo-gl" id="gl-letra-${esc(l)}"${aberta ? " open" : ""}>
        <summary><h2 class="letra">${esc(l)}</h2><span class="pontos" aria-hidden="true"></span><span class="rec-cont">${lista.length}</span>${ic("seta", "ic-seta")}</summary><dl class="glossario">`;
      h += lista.map(g => `<div class="termo${g === alvo ? " destaque" : ""}" id="gl-${g.id}" data-filtro="${textoFiltro(g.t, (g.v || []).join(" "))}"><dt tabindex="-1">${esc(g.t)}</dt><dd>${esc(g.d)}</dd></div>`).join("");
      h += `</dl></details>`;
    });
    h += `</div><p class="rodape">Lista de termos baseada num glossário de semiologia; definições redigidas para a NeuroEnf e completadas com termos de semiologia neurológica usados na app. Não substitui a avaliação clínica.</p>`;
    return h;
  }
  function ligarGlossario(alvoId) {
    const campo = $("#filtroGl"), estado = $("#estadoGl");
    if (!campo) return;
    campo.value = filtroGl;
    const aplicar = () => {
      filtroGl = campo.value;
      const q = semAcentos(campo.value.trim());
      let n = 0;
      vista.querySelectorAll("details.grupo-gl").forEach(d => {
        let vis = 0;
        d.querySelectorAll(".termo").forEach(el => { const ok = !q || bateFiltro(el.dataset.filtro, q); el.hidden = !ok; if (ok) vis++; });
        d.hidden = !vis; n += vis;
        if (q && vis) { if (!d.open) { d.open = true; d.dataset.auto = "1"; } }
        else if (!q && d.dataset.auto) { d.open = false; delete d.dataset.auto; }
      });
      estado.textContent = q ? (n ? `${n} ${n === 1 ? "termo" : "termos"}` : "Nenhum termo com esse nome.") : "";
    };
    campo.addEventListener("input", aplicar);
    if (filtroGl) aplicar();
    vista.querySelectorAll(".letras-gl a").forEach(a => a.addEventListener("click", ev => {
      ev.preventDefault();
      const d = document.getElementById("gl-letra-" + a.dataset.letra);
      if (!d || d.hidden) return;
      d.open = true; d.scrollIntoView({ block: "start" });
      const s = d.querySelector("summary"); if (s) s.focus({ preventScroll: true });
    }));
    if (alvoId) {
      const el = document.getElementById("gl-" + alvoId);
      if (el) { el.scrollIntoView({ block: "center" }); const dt = el.querySelector("dt"); if (dt) dt.focus({ preventScroll: true }); return true; }
    }
    return false;
  }

  function vistaTema(id) {
    const i = TEMAS.findIndex(t => t.id === id);
    if (i < 0) return null;
    const t = TEMAS[i], io = ORDEM_TEMAS.indexOf(t), ant = ORDEM_TEMAS[io - 1], seg = ORDEM_TEMAS[io + 1];
    const grupo = grupoDoTema(t.id), subs = subtemasDe(t);
    const seccoes = (t.seccoes || []).slice();
    const extra = [];
    const temTabVig = seccoes.some(s => /^Vigilância: o que/.test(s.t));
    if (!temTabVig && VIGIL_T[t.id] && VIGIL_T[t.id].length) seccoes.unshift({ t: "Vigilância: o que, quando e quando comunicar", tabela: { cab: ["Vigiar", "Frequência", "Comunicar se"], lin: VIGIL_T[t.id], empilhar: true } });
    if (t.id === "semiologia" && typeof MRC !== "undefined") {
      extra.push({ t: "Escala de força muscular (MRC)", tabela: { cab: ["Grau", "Descrição"], lin: MRC.map(([g, d]) => [String(g), d]) } });
    }
    const marchasTema = marchasDoTema(t.id);
    if (marchasTema.length) extra.push({ t: marchasTema.length > 1 ? "Marchas" : "Marcha", marchas: marchasTema, tema: t.id });
    LV.filter(x => x.tema === t.id && !seccoes.some(s => s.lista === x.id)).forEach(x => extra.push({ t: `Lista de verificação: ${x.titulo}`, lista: x.id }));
    const cp = CIPE_T[t.id];
    if (cp && cp.focos && cp.focos.length) extra.push({ t: "Focos de enfermagem (CIPE)", itens: cp.focos });
    if (cp && cp.registar && cp.registar.length) extra.push({ t: "O que registar", itens: cp.registar });
    const glT = glDoTema(t.id);
    if (glT.length) extra.push({ t: "Guidelines", gl: glT });
    const todas = seccoes.concat(extra);
    document.title = `${t.titulo} — NeuroEnf`;
    const escTema = escalasDoTema(t.id);
    const terTema = terapDoTema(t.id);
    let h = `<header class="cab-tema">
        <a class="voltar" href="#inicio">${ic("voltar")}<span>${esc(nomeParte(t.parte) || "Início")}</span></a>
        <div class="cab-tema-linha">
          <div class="cab-tema-txt">
            <h1 tabindex="-1">${esc(t.titulo)}</h1>
            <p class="meta">${sepDoTema(t.id) ? esc(sepDoTema(t.id).titulo) : t.parte === "p4" ? "Patologia específica" : esc(nomeParte(t.parte))} · ${todas.length} ${todas.length === 1 ? "secção" : "secções"}</p>
            ${REF_T[t.id] || revisaoTema(t) ? `<p class="meta meta-revisao">${REF_T[t.id] && REF_T[t.id] !== "—" ? `Referência: ${esc(REF_T[t.id])} · ` : ""}${revisaoTema(t) ? `Revisto em ${esc(mesAnoPT(revisaoTema(t)))}` : ""}${temaARever(t) ? ` ${ETQ_REVER}` : ""}</p>` : ""}
          </div>
          <button type="button" class="btn-sec btn-imprimir" data-acao="imprimir">${ic("imprimir")}<span>Imprimir</span></button>
        </div>
        ${escTema.length || terTema ? `<div class="botoes-tema">${escTema.length ? `<span class="etiqueta etiqueta-escalas">Escalas rápidas</span><div class="escalas-tema" role="group" aria-label="Escalas deste tema">${escTema.map(e =>
          `<a class="btn-sec" href="#escalas-${esc(e.id)}">${ic("escalas")}<span class="btn-tile-txt"><span><span class="so-leitor">Escala </span>${esc(rotuloCurto(e))}</span>${SUB_ESCALA[e.id] ? `<small>${esc(SUB_ESCALA[e.id])}</small>` : ""}</span></a>`).join("")}</div>` : ""}${terTema
          ? `<a class="btn-sec btn-terap" href="#terapeutica-${esc(t.id)}">${ic("capsula")}<span>Terapêutica e farmacologia</span></a>` : ""}</div>` : ""}
        <p class="resumo">${textoComRefs(t.resumo, t)}</p>
      </header>`;
    // Alarmes primeiro, depois precauções, depois as restantes (os índices k mantêm-se)
    const ordem = ordenarSeccoes(todas);
    const tr = TRINTA_T[t.id];
    if (tr && ((tr.prioridades || []).length || (tr.alarmes || []).length)) {
      const kAl = todas.findIndex(s => s.alarme);
      h += `<section class="cartao em30" aria-labelledby="em30-t"><h2 id="em30-t">${ic("relogio")}Em 30 segundos</h2><div class="em30-grelha">
        ${(tr.prioridades || []).length ? `<div class="em30-col"><p class="etiqueta">Fazer já</p><ol>${tr.prioridades.map(x => `<li>${textoComRefs(x, t)}</li>`).join("")}</ol></div>` : ""}
        ${(tr.alarmes || []).length ? `<div class="em30-col em30-alarmes"><p class="etiqueta">${ic("alarme")}Alarmes</p><ul>${tr.alarmes.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${kAl >= 0 ? `<a class="em30-ver" href="#tema-${esc(t.id)}" data-seccao="${kAl}">Ver o que fazer em cada alarme${ic("seta", "ic-ref")}</a>` : ""}</div>` : ""}
      </div></section>`;
    }
    // Lista do grupo depois do «Em 30 segundos», para os alarmes ficarem mais perto do topo
    h += `${grupo ? `<nav class="grupo-tema" aria-label="Doenças do grupo ${esc(grupo.titulo)}"><span class="etiqueta">Grupo ${esc(grupo.titulo)}</span><ul>${grupo.temas.map(temaPorId).filter(Boolean).sort((a, b) => ordemPT(a.titulo, b.titulo)).map(x =>
          `<li><a href="#tema-${esc(x.id)}"${x.id === t.id ? ` aria-current="page"` : ""}>${esc(x.titulo)}</a></li>`).join("")}</ul></nav>` : ""}
        ${subs.length ? `<nav class="grupo-tema" aria-label="Doenças incluídas neste tema"><span class="etiqueta">Inclui</span><ul>${subs.map(s => { const a = alvoSubtema(t, s);
          return `<li><a href="${a.href}"${a.k >= 0 ? ` data-seccao="${a.k}"` : ""}>${esc(s.nome)}${s.tema ? `<span class="so-leitor"> (tema próprio)</span>` : ""}</a></li>`; }).join("")}</ul></nav>` : ""}`;
    const recolher = temaRecolhivel(todas);
    if (recolher) {
      h += `<div class="barra-seccoes"><span class="etiqueta">${todas.length} secções</span><button type="button" class="btn-sec btn-abrir-tudo" data-acao="abrir-tudo" aria-pressed="false">${ic("baixo")}<span>Abrir tudo</span></button></div>`;
    } else if (todas.length > 1) {
      h += `<nav class="nesta-pagina" aria-label="Nesta página"><span class="etiqueta">Nesta página</span><ul class="separadores-sec">`;
      h += ordem.map(([s, k]) => s.alarme
        ? `<li><button type="button" class="sep-alarme" data-ir="${k}">${ic("alarme")}${esc(s.t)}${/alarme/i.test(s.t) ? "" : `<span class="so-leitor"> (sinal de alarme)</span>`}</button></li>`
        : ePrecaucao(s)
          ? `<li><button type="button" class="sep-precaucao" data-ir="${k}">${ic("precaucao")}${esc(s.t)}<span class="so-leitor"> (precaução)</span></button></li>`
          : `<li><button type="button" data-ir="${k}">${esc(s.t)}</button></li>`).join("");
      h += `</ul></nav>`;
    }
    h += ordem.map(([s, k]) => blocoSeccao(s, k, t, recolher)).join("");
    const rel = (t.relacionados || []).map(temaPorId).filter(Boolean);
    if (rel.length) h += `<nav class="ver-tambem" aria-label="Ver também"><span class="etiqueta">Ver também</span><ul>${rel.map(x => `<li><a href="#tema-${esc(x.id)}">${esc(x.titulo)}</a></li>`).join("")}</ul></nav>`;
    h += `<p class="rodape">${t.cap ? `Para aprofundar: ${LIVRO}. Texto desta app escrito para a equipa de enfermagem; não reproduz o livro.` : "Tema escrito para a equipa de enfermagem. Confirmar com as normas DGS e os protocolos do hospital."}</p>
      <nav class="navegar" aria-label="Tema anterior e seguinte">
      ${ant ? `<a class="ant" href="#tema-${esc(ant.id)}">${ic("voltar")}<span><small>Anterior</small>${esc(ant.titulo)}</span></a>` : ""}
      ${seg ? `<a class="seg" href="#tema-${esc(seg.id)}"><span><small>Seguinte</small>${esc(seg.titulo)}</span>${ic("avancar")}</a>` : ""}</nav>`;
    return h;
  }

  function vistaAlarmes() {
    document.title = "Sinais de alarme — NeuroEnf";
    const secs = (t, f) => (t.seccoes || []).map((s, k) => [s, k]).filter(([s]) => f(s));
    // Um cartão por tema: o nome do tema é o título; a cor fica na faixa lateral e no ícone
    const cartao = (t, lista, tipo) => {
      const id = `al-${esc(t.id)}-${tipo}`;
      // Recolhido: só o nome do tema à vista; ao tocar abre a lista de sinais (ou de precauções)
      let c = `<details class="cartao ${tipo} cartao-lista cartao-recolhido" id="sec-${esc(t.id)}-${tipo}">
        <summary id="${id}">${ic(tipo === "alarme" ? "alarme" : "precaucao", "ic-tipo")}<span class="rec-tit">${esc(t.titulo)}</span><span class="rec-cont">${lista.reduce((n, [s]) => n + (s.itens || []).length, 0)}</span>${ic("seta", "ic-seta")}</summary>
        <div class="rec-corpo">`;
      lista.forEach(([s]) => {
        const sub = tipo === "alarme" ? subtituloAlarme(s) : s.t;
        if (sub) c += `<h3>${esc(sub)}</h3>`;
        c += corpoSeccao(s, t);
      });
      return c + `<p class="rec-abrir"><a href="#tema-${esc(t.id)}" data-seccao="${lista[0][1] + deslocVig(t)}">Abrir o tema ${ic("seta", "ic-seta")}</a></p></div></details>`;
    };
    // As Patologias A–Z não se repetem aqui: os sinais de alarme estão em cada patologia (menu «Patologias A–Z»)
    const grupos = PARTES.filter(p => p.id !== "p4").map(p => ({ p, itens: temasParteAlfa(p.id).map(t => [t, secs(t, s => s.alarme)]).filter(([, l]) => l.length) }))
      .filter(g => g.itens.length);
    const precs = TEMAS.slice().sort((a, b) => ordemPT(a.titulo, b.titulo)).map(t => [t, secs(t, ePrecaucao)]).filter(([, l]) => l.length);
    const nTemas = grupos.reduce((n, g) => n + g.itens.length, 0);
    let h = `<header class="cab-pagina"><h1 tabindex="-1">Sinais de alarme</h1>
      ${nTemas ? `<p class="sub">${nTemas} temas${precs.length ? ` · ${precs.length} precauções com fármacos` : ""}</p>` : ""}</header>`;
    if (!nTemas && !precs.length) return h + `<p class="sub">Ainda não há secções de alarme definidas.</p>`;
    h += `<nav class="nesta-pagina" aria-label="Ir para"><span class="etiqueta">Ir para</span><ul class="separadores-sec">`;
    h += grupos.map(g => `<li><button type="button" data-ir="p-${esc(g.p.id)}">${esc(NOME_CURTO_PARTE[g.p.id] || g.p.nome)}<span class="cont">${g.itens.length}</span></button></li>`).join("");
    if (precs.length) h += `<li><button type="button" class="sep-precaucao" data-ir="p-precaucoes">${ic("precaucao")}Precauções com fármacos<span class="cont">${precs.length}</span></button></li>`;
    h += `</ul></nav>`;
    const nPat = temasDaParte("p4").filter(temAlarme).length;
    if (nPat) h += `<p class="nota-terap nota-alarmes-az">${ic("info")}<span>Os sinais de alarme das ${nPat} patologias estão dentro de cada uma, na secção «Sinais de alarme» (sempre a primeira). <a href="#patologias">Abrir as Patologias A–Z</a></span></p>`;
    grupos.forEach(g => {
      h += `<section class="grupo-lista" id="sec-p-${esc(g.p.id)}" aria-labelledby="g-${esc(g.p.id)}">
        <p class="etiqueta" id="g-${esc(g.p.id)}" tabindex="-1">${esc(g.p.nome)}</p>
        ${g.itens.map(([t, l]) => cartao(t, l, "alarme")).join("")}</section>`;
    });
    if (precs.length) {
      h += `<section class="grupo-lista" id="sec-p-precaucoes" aria-labelledby="g-precaucoes">
        <p class="etiqueta etiqueta-precaucao" id="g-precaucoes" tabindex="-1">Precauções com fármacos</p>
        ${precs.map(([t, l]) => cartao(t, l, "precaucao")).join("")}</section>`;
    }
    return h;
  }

  // ── Guia farmacológico ──
  const semDados = titulo => `<header class="cab-pagina"><h1 tabindex="-1">${esc(titulo)}</h1>
    <p class="sub">O guia farmacológico ainda não tem conteúdo.</p></header>`;
  const textoFiltro = (...xs) => esc(semAcentos(xs.join(" ")));
  let filtroFarm = "";

  // Cabeçalho comum: título, separadores «Por doença» / «A–Z» e filtro
  function cabFarmacos(vista) {
    const sub = `${FARM.length} ${FARM.length === 1 ? "fármaco" : "fármacos"}${TERAP.length ? ` · ${TERAP.length} ${TERAP.length === 1 ? "tema" : "temas"} com terapêutica` : ""}`;
    return `<header class="cab-pagina"><h1 tabindex="-1">Guia farmacológico</h1><p class="sub">${sub}</p></header>
      <nav class="separadores" aria-label="Organização do guia">
        <a href="#farmacos"${vista === "doenca" ? ' aria-current="page"' : ""}>Por doença</a>
        <a href="#farmacos-az"${vista === "az" ? ' aria-current="page"' : ""}>A–Z</a></nav>
      <div class="filtro-farm">
        <label class="so-leitor" for="filtroFarm">${vista === "az" ? "Filtrar por fármaco ou classe" : "Filtrar por doença, fármaco ou classe"}</label>
        <span class="pesquisa-ic" aria-hidden="true">${ic("pesquisa")}</span>
        <input id="filtroFarm" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search"
          placeholder="${vista === "az" ? "Filtrar por fármaco ou classe" : "Filtrar por doença, fármaco ou classe"}">
      </div>
      <p class="sub filtro-estado" id="estadoFiltro" role="status" aria-live="polite"></p>`;
  }

  function vistaFarmacos(vista) {
    document.title = "Guia farmacológico — NeuroEnf";
    if (!FARM.length) return semDados("Guia farmacológico");
    let h = cabFarmacos(vista);
    if (vista === "az") {
      const letras = new Map();
      FARM.slice().sort(porDci).forEach(f => {
        const l = semAcentos(f.dci).charAt(0).toUpperCase();
        if (!letras.has(l)) letras.set(l, []);
        letras.get(l).push(f);
      });
      h += `<div class="lista-az">`;
      letras.forEach((lista, l) => {
        h += `<details class="grupo-letra grupo-letra-rec" data-filtro-grupo>
          <summary><h2 class="letra" id="letra-${esc(l)}">${esc(l)}</h2><span class="pontos" aria-hidden="true"></span><span class="rec-cont">${lista.length}</span>${ic("seta", "ic-seta")}</summary><div class="lista">`;
        h += lista.map(f => linha(`#farmaco-${esc(f.id)}`, esc(f.dci), esc(f.classe || ""),
          { extra: etiquetaRisco(f), attrs: ` data-filtro="${textoFiltro(f.dci, f.classe || "")}"` })).join("");
        h += `</div></details>`;
      });
      h += `</div>`;
    } else {
      if (!TERAP.length) return h + `<p class="sub">Ainda não há terapêutica associada a temas. Veja a lista <a href="#farmacos-az">A–Z</a>.</p>`;
      PARTES.forEach(p => {
        const lista = TEMAS.filter(t => t.parte === p.id).sort((a, b) => ordemPT(a.titulo, b.titulo)).map(t => [t, terapDoTema(t.id)]).filter(([, x]) => x);
        if (!lista.length) return;
        h += `<section class="bloco grupo-doencas" data-filtro-grupo aria-labelledby="pd-${esc(p.id)}">
          <h2 class="etiqueta" id="pd-${esc(p.id)}">${esc(p.nome)}</h2><div class="lista lista-doencas">`;
        lista.forEach(([t, x]) => {
          const n = farmacosDoTema(x).length;
          h += `<details class="doenca" data-filtro-tema="${textoFiltro(t.titulo)}">
            <summary><span class="doenca-tit">${esc(t.titulo)}</span><span class="cont">${n} ${n === 1 ? "fármaco" : "fármacos"}</span>${ic("seta", "ic-sum")}</summary>
            <div class="doenca-corpo">`;
          x.grupos.forEach(g => {
            h += `<div class="grupo-farm" data-filtro-sub="${textoFiltro(g.t)}"><h3>${esc(g.t)}</h3><ul class="chips">`;
            h += g.farmacos.map(f => `<li data-filtro="${textoFiltro(f.dci, f.classe || "")}"><a class="chip${f.alto ? " chip-risco" : ""}" href="#farmaco-${esc(f.id)}">${esc(f.dci)}${etiquetaRisco(f)}</a></li>`).join("");
            h += `</ul></div>`;
          });
          if (x.nota) h += `<p class="nota">${esc(x.nota)}</p>`;
          h += `<a class="btn-ligacao" href="#terapeutica-${esc(t.id)}">Ver terapêutica de ${esc(t.titulo)}${ic("seta")}</a></div></details>`;
        });
        h += `</div></section>`;
      });
    }
    setTimeout(() => ligarFiltroFarm(vista), 0);
    return h;
  }

  // Filtro: sem redesenhar a página (o foco fica no campo). Com 2–3 letras procura no início das palavras.
  function bateFiltro(txt, q) {
    if (!q) return true;
    if (q.length > 3) return txt.includes(q);
    return new RegExp("(^|[^a-z0-9])" + escRe(q)).test(txt);
  }
  function ligarFiltroFarm(vista) {
    const campo = $("#filtroFarm"), estado = $("#estadoFiltro");
    if (!campo) return;
    campo.value = filtroFarm;
    const aplicar = () => {
      filtroFarm = campo.value;
      const q = semAcentos(campo.value.trim());
      let n = 0;
      if (vista === "az") {
        main.querySelectorAll(".grupo-letra").forEach(sec => {
          let vis = 0;
          sec.querySelectorAll("[data-filtro]").forEach(el => { const ok = bateFiltro(el.dataset.filtro, q); el.hidden = !ok; if (ok) vis++; });
          sec.hidden = !vis; n += vis;
          // abrir as letras com resultados enquanto há filtro; ao limpar, fechar as que o filtro abriu
          if (q && vis) { if (!sec.open) { sec.open = true; sec.dataset.auto = "1"; } }
          else if (!q && sec.dataset.auto) { sec.open = false; delete sec.dataset.auto; }
        });
      } else {
        main.querySelectorAll(".grupo-doencas").forEach(sec => {
          let temas = 0;
          sec.querySelectorAll("details.doenca").forEach(d => {
            const todoTema = bateFiltro(d.dataset.filtroTema, q);
            let vis = 0;
            d.querySelectorAll(".grupo-farm").forEach(g => {
              const todoGrupo = todoTema || bateFiltro(g.dataset.filtroSub, q);
              let gv = 0;
              g.querySelectorAll("[data-filtro]").forEach(li => { const ok = todoGrupo || bateFiltro(li.dataset.filtro, q); li.hidden = !ok; if (ok) gv++; });
              g.hidden = !gv; vis += gv;
            });
            d.hidden = !vis;
            if (vis) temas++;
            // Abrir os temas que correspondem; ao limpar, fechar os que o filtro abriu
            if (q && vis) { if (!d.open) { d.open = true; d.dataset.auto = "1"; } }
            else if (!q && d.dataset.auto) { d.open = false; delete d.dataset.auto; }
          });
          sec.hidden = !temas; n += temas;
        });
      }
      const unid = vista === "az" ? ["fármaco", "fármacos"] : ["tema", "temas"];
      estado.textContent = q ? (n ? `${n} ${n === 1 ? unid[0] : unid[1]}` : "Sem resultados para este filtro.") : "";
    };
    campo.addEventListener("input", aplicar);
    campo.addEventListener("keydown", ev => { if (ev.key === "Escape" && campo.value) { ev.stopPropagation(); campo.value = ""; aplicar(); } });
    aplicar();
  }

  function vistaFarmaco(id) {
    const f = farmaco(id);
    if (!f) {
      document.title = "Fármaco não encontrado — NeuroEnf";
      return `<header class="cab-pagina"><h1 tabindex="-1">Fármaco não encontrado</h1>
        <p class="sub">Este fármaco não está no guia. <a href="#farmacos-az">Ver a lista A–Z</a>.</p></header>`;
    }
    document.title = `${f.dci} — NeuroEnf`;
    const usos = usosDoFarmaco(f.id);
    const li = ligacaoIndice(f);
    let h = `<header class="cab-tema cab-farmaco">
        <a class="voltar" href="#farmacos">${ic("voltar")}<span>Guia farmacológico</span></a>
        <h1 tabindex="-1"><span id="dciFarmaco">${esc(f.dci)}</span></h1>
        <p class="meta meta-farmaco">${f.classe ? `<span>${esc(f.classe)}</span>` : ""}${etiquetaRisco(f)}</p>
        <div class="acoes-farmaco">
          <div class="botoes-farmaco">
            <a class="btn-pri" href="${esc(li.url)}" target="_blank" rel="noopener">${ic("externo")}<span>${li.pesquisa ? "Pesquisar" : "Ver ficha"} no Índice Nacional Terapêutico</span><span class="so-leitor"> (abre noutro separador)</span></a>
            <a class="btn-sec" href="${INFOMED}" target="_blank" rel="noopener" data-acao="infomed" data-dci="${esc(f.dci)}" aria-describedby="explicaInfomed">${ic("externo")}<span>Abrir no INFOMED (INFARMED)</span><span class="so-leitor"> (abre noutro separador)</span></a>
          </div>
          <p class="msg-copia" id="msgInfomed" role="status" aria-live="polite"></p>
          <p class="nota-infomed" id="explicaInfomed"><strong>Índice Nacional Terapêutico</strong>: abre logo a ficha da DCI (site privado). <strong>INFOMED</strong>: fonte oficial com o RCM; não permite abrir a ficha diretamente, por isso a DCI é copiada — toque na caixa de pesquisa, «Colar», e escolha a DCI na lista.</p>
        </div>
      </header>`;
    if (f.alerta) h += `<section class="alerta-farmaco" aria-labelledby="alertaFarm"><p class="faixa-precaucao" id="alertaFarm">${ic("precaucao")}Atenção</p><p class="alerta-txt">${textoComRefs(f.alerta)}</p></section>`;
    const alD = alertasDoFarmaco(f.id);
    if (alD.length) h += `<section class="cartao precaucao alertas-fd" aria-labelledby="alFD"><p class="faixa-precaucao" id="alFD">${ic("precaucao")}Atenção em doenças</p><ul>${alD.map(a =>
      `<li>${textoComRefs(a.texto)}<span class="fd-temas">Em: ${(a.temas || []).map(temaPorId).filter(Boolean).map(x => `<a href="#tema-${esc(x.id)}">${esc(x.titulo)}</a>`).join(" · ")}</span></li>`).join("")}</ul></section>`;
    const notas = Array.isArray(f.notas) ? f.notas : (f.notas ? [f.notas] : []);
    if (notas.length) h += `<section class="cartao" aria-labelledby="cuidadosFarm"><h2 id="cuidadosFarm">Cuidados de enfermagem</h2><ul>${notas.map(n => `<li>${textoComRefs(n)}</li>`).join("")}</ul></section>`;
    if (usos.length) {
      h += `<section class="cartao cartao-usos" aria-labelledby="usosFarm"><h2 id="usosFarm">Usado em</h2><div class="lista lista-usos">`;
      h += usos.map(u => linha(`#terapeutica-${esc(u.tema.id)}`, esc(u.tema.titulo), esc(u.grupo), { icone: icParte(u.tema.parte, "ic-linha") })).join("");
      h += `</div></section>`;
    }
    h += `<p class="rodape">${esc(AVISO_TERAP)}</p>`;
    return h;
  }

  function vistaTerapeutica(temaId) {
    const t = temaPorId(temaId), x = terapDoTema(temaId);
    if (!t || !x) {
      document.title = "Terapêutica — NeuroEnf";
      return `<header class="cab-pagina"><h1 tabindex="-1">Terapêutica</h1>
        <p class="sub">Este tema ainda não tem terapêutica no guia. <a href="#farmacos">Ver o guia farmacológico</a>.</p></header>`;
    }
    document.title = `Terapêutica — ${t.titulo} — NeuroEnf`;
    const n = farmacosDoTema(x).length;
    let h = `<header class="cab-tema">
        <a class="voltar" href="#tema-${esc(t.id)}">${ic("voltar")}<span>${esc(t.titulo)}</span></a>
        <h1 tabindex="-1">Terapêutica — ${esc(t.titulo)}</h1>
        <p class="meta">${n} ${n === 1 ? "fármaco" : "fármacos"} · <a href="#farmacos">Guia farmacológico</a></p>
        <p class="nota-aviso">${ic("info")}<span>${esc(AVISO_TERAP)}</span></p>
      </header>`;
    const recolherT = x.grupos.length > 2 && n > 8;
    x.grupos.forEach((g, k) => {
      const corpo = g.farmacos.map(f => linha(`#farmaco-${esc(f.id)}`, esc(f.dci), esc(f.classe || ""), { icone: ic("capsula", "ic-linha"), extra: etiquetaRisco(f) })).join("");
      h += recolherT
        ? `<details class="cartao grupo-terap"${k === 0 ? " open" : ""}><summary><h2 id="gt-${k}">${esc(g.t)}</h2><span class="rec-cont">${g.farmacos.length}</span>${ic("seta", "ic-seta")}</summary><div class="lista">${corpo}</div></details>`
        : `<section class="bloco-terap" aria-labelledby="gt-${k}"><h2 class="etiqueta" id="gt-${k}">${esc(g.t)}</h2><div class="lista">${corpo}</div></section>`;
    });
    if (x.nota) h += `<p class="nota-terap">${ic("info")}<span>${textoComRefs(x.nota, t)}</span></p>`;
    const alT = alertasDoTema(t.id);
    if (alT.length) h += `<section class="cartao precaucao alertas-fd" aria-labelledby="alTD"><p class="faixa-precaucao" id="alTD">${ic("precaucao")}Fármacos a evitar ou usar com cuidado neste tema</p><ul>${alT.map(a =>
      `<li>${textoComRefs(a.texto, t)}<span class="fd-temas">Fármacos: ${(a.farmacos || []).map(id => FARM.find(f => f.id === id)).filter(Boolean).map(f => `<a href="#farmaco-${esc(f.id)}">${esc(f.dci)}</a>`).join(" · ")}</span></li>`).join("")}</ul></section>`;
    h += `<p class="rodape">Em cada fármaco: «Ver ficha no Índice Nacional Terapêutico» abre logo a ficha; «Abrir no INFOMED» leva à informação oficial (RCM).</p>`;
    return h;
  }

  // Copiar a DCI no clique do botão INFOMED (a ligação abre na mesma)
  function copiarDci(dci) {
    const msg = $("#msgInfomed");
    const ok = () => { if (msg) msg.innerHTML = `${ic("visto")}<span>${esc(dci)} copiado — no INFOMED, toque na caixa de pesquisa, «Colar» e escolha a DCI na lista.</span>`; };
    const falha = () => {
      // Alternativa: deixar a DCI selecionada na página para copiar à mão
      try {
        const alvo = $("#dciFarmaco"), sel = window.getSelection();
        if (alvo && sel) { sel.removeAllRanges(); const r = document.createRange(); r.selectNodeContents(alvo); sel.addRange(r); }
      } catch (e) { /* sem seleção possível */ }
      if (msg) msg.innerHTML = `${ic("info")}<span>Não foi possível copiar — a DCI ficou selecionada: copie-a e cole na pesquisa do INFOMED.</span>`;
    };
    const execCopia = () => {
      const ta = document.createElement("textarea");
      ta.value = dci; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let r = false;
      try { r = document.execCommand("copy"); } catch (e) { r = false; }
      ta.remove();
      return r;
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(dci).then(ok, () => { if (execCopia()) ok(); else falha(); });
      } else if (execCopia()) ok();
      else falha();
    } catch (e) {
      falha();
    }
  }

  // ── Escalas ──
  const codigoItem = (it, k) => {
    let m = /\(([A-Z]{1,3})\)\s*$/.exec(it.nome);
    if (m) return { cod: m[1], letra: true };
    m = /^(\d+[a-z]?)\./.exec(it.nome);
    return { cod: m ? m[1] : String(k + 1), letra: false };
  };
  const eNT = txt => /^NT\b/.test(txt);

  // Itens de uma escala (rádios), com títulos de etapa quando existem
  function itensEscala(e) {
    let h = "";
    e.itens.forEach((it, k) => {
      const et = (e.etapas || []).findIndex(x => x.de === k);
      if (et >= 0) {
        const x = e.etapas[et];
        h += `<div class="etapa-escala" id="etapa-${et}"><h3>${esc(x.titulo)}</h3><span class="etapa-estado" id="estadoEtapa-${et}"></span>${x.texto ? `<p class="etapa-txt">${esc(x.texto)}</p>` : ""}</div>`;
      }
      h += `<fieldset class="item-escala" id="item-${k}"><legend><span>${esc(it.nome)}</span> <span class="estado" aria-hidden="true"></span></legend><div class="opcoes">`;
      it.opcoes.forEach(([v, txt], j) => {
        h += `<label><input type="radio" name="i${k}" value="${esc(v)}" data-j="${j}"><span class="txt">${esc(txt)}${eNT(txt) ? "" : `<span class="so-leitor"> (${esc(v)} ${Number(v) === 1 ? "ponto" : "pontos"})</span>`}</span><span class="pts" aria-hidden="true">${eNT(txt) ? "–" : esc(v)}</span></label>`;
      });
      h += `</div></fieldset>`;
    });
    return h;
  }
  // Escala dentro de um tema (ex.: GUSS na Disfagia): mesmo formulário e resultado da página de escalas
  function escalaEmbutida(id) {
    const e = ESCALAS.find(x => x.id === id);
    if (!e) return "";
    setTimeout(() => ligarEscala(e), 0);
    return `<div class="escala-embutida">${e.descricao ? `<p class="descricao">${esc(e.descricao)}</p>` : ""}
      <form id="formEscala" novalidate>${itensEscala(e)}</form>${e.nota ? `<p class="nota">${esc(e.nota)}</p>` : ""}
      <div class="resultado" id="resultado" role="region" aria-label="Resultado da escala"></div>
      <p class="so-leitor" id="anuncioEscala" aria-live="polite"></p></div>`;
  }

  function vistaEscalas(id) {
    if (!ESCALAS.length) return `<header class="cab-pagina"><h1 tabindex="-1">Escalas e avaliação</h1><p class="sub">Sem escalas definidas.</p></header>`;
    const e = ESCALAS.find(x => x.id === id) || ESCALAS[0];
    document.title = `${nomeCurto(e)} — NeuroEnf`;
    // Separadores: rótulo curto no telemóvel (mRS); máscara à direita quando há mais
    const rotSep = x => rotuloCurto(x) === rotuloEscala(x) ? esc(rotuloEscala(x))
      : `<span class="rot-longo">${esc(rotuloEscala(x))}</span><span class="rot-curto" aria-hidden="true">${esc(rotuloCurto(x))}</span>`;
    let h = `<header class="cab-pagina"><h1 tabindex="-1">Escalas e avaliação</h1></header>
      <nav class="separadores" id="separadoresEscalas" aria-label="Escolher escala">${ESCALAS.map(x =>
        `<a href="#escalas-${esc(x.id)}"${x.id === e.id ? ' aria-current="page"' : ""}>${rotSep(x)}</a>`).join("")}</nav>`;
    h += `
<section class="cartao cartao-escala" aria-labelledby="tituloEscala"><h2 id="tituloEscala">${esc(e.nome)}</h2>
      ${e.descricao ? `<p class="descricao">${esc(e.descricao)}</p>` : ""}${e.aviso ? `<p class="nota-terap aviso-seccao">${ic("info")}<span>${esc(e.aviso)}</span></p>` : ""}
      <form id="formEscala" novalidate>`;
    h += itensEscala(e);
    h += `</form>${e.nota ? `<p class="nota">${esc(e.nota)}</p>` : ""}</section>
      <div class="resultado" id="resultado" role="region" aria-label="Resultado da escala"></div>
      <p class="so-leitor" id="anuncioEscala" aria-live="polite"></p>`;
    setTimeout(() => { ligarEscala(e); ligarSeparadores(); }, 0);
    return h;
  }

  // Esbatimento à direita enquanto houver separadores escondidos; o atual fica à vista
  function ligarSeparadores() {
    const sep = $("#separadoresEscalas");
    if (!sep) return;
    const atual = sep.querySelector('[aria-current="page"]');
    if (atual && atual.offsetLeft + atual.offsetWidth > sep.clientWidth - 40) sep.scrollLeft = atual.offsetLeft + atual.offsetWidth - sep.clientWidth + 48;
    const mascara = () => sep.classList.toggle("tem-mais", sep.scrollLeft + sep.clientWidth < sep.scrollWidth - 2);
    sep.addEventListener("scroll", mascara, { passive: true });
    mascara();
  }
  window.addEventListener("resize", () => { const sep = $("#separadoresEscalas"); if (sep) sep.classList.toggle("tem-mais", sep.scrollLeft + sep.clientWidth < sep.scrollWidth - 2); });

  function ligarEscala(e) {
    const form = $("#formEscala"), out = $("#resultado");
    if (!form || !out) return;
    const escolhido = k => {
      const s = form.querySelector(`input[name=i${k}]:checked`);
      if (!s) return null;
      const [v, txt] = e.itens[k].opcoes[Number(s.dataset.j)];
      return { v: Number(v), txt };
    };
    // Escalas por etapas (ex.: GUSS): só se passa à etapa seguinte com a pontuação mínima da anterior
    const ETAPAS = e.etapas || [];
    const etapaDe = k => ETAPAS.findIndex(x => k >= x.de && k <= x.ate);
    function estadoEtapas() {
      const est = [];
      ETAPAS.forEach((x, i) => {
        let soma = 0, resp = 0;
        for (let k = x.de; k <= x.ate; k++) { const r = escolhido(k); if (r) { resp++; soma += r.v; } }
        const n = x.ate - x.de + 1;
        const ativa = i === 0 || (est[i - 1].ativa && est[i - 1].completa && est[i - 1].soma >= ETAPAS[i - 1].minimo);
        est.push({ ativa, soma, completa: resp === n, resp, n });
      });
      return est;
    }
    // Texto para colar no registo de enfermagem
    function textoRegisto(total, interp) {
      if (ETAPAS.length) {
        const est = estadoEtapas();
        const det = ETAPAS.map((x, i) => `${x.titulo.replace(/^\d+\.\s*/, "").replace(/\s*\(.*\)$/, "")} ${est[i].ativa && est[i].completa ? est[i].soma : "—"}`).join(", ");
        return `${nomeCurto(e)}: ${total}/20 (${det}) — ${interp}`;
      }
      const resp = e.itens.map((it, k) => ({ ...codigoItem(it, k), r: escolhido(k) }));
      const val = x => eNT(x.r.txt) ? "NT" : String(x.r.v);
      let det = "";
      if (e.itens.length === 1) det = ` (${resp[0].r.txt})`;
      else if (resp.every(x => x.letra)) det = ` (${resp.map(x => x.cod + val(x)).join(" ")})`;
      else det = `. Itens: ${resp.map(x => `${x.cod}=${val(x)}`).join(", ")}`;
      return `${nomeCurto(e)}: ${total}${det} — ${interp}`;
    }
    let ultimoTexto = "";
    const atualizar = () => {
      let total = 0, resp = 0, primeiroEmFalta = -1, obrigatorios = e.itens.length, paragem = -1;
      if (ETAPAS.length) {
        // desativar (e limpar) as etapas a que ainda não se pode passar
        let est = estadoEtapas();
        ETAPAS.forEach((x, i) => {
          for (let k = x.de; k <= x.ate; k++) {
            const fs = form.querySelector(`#item-${k}`);
            if (!fs) continue;
            if (!est[i].ativa) fs.querySelectorAll("input").forEach(inp => { inp.checked = false; });
            fs.disabled = !est[i].ativa;
            fs.classList.toggle("bloqueado", !est[i].ativa);
          }
        });
        est = estadoEtapas();
        obrigatorios = 0;
        ETAPAS.forEach((x, i) => {
          if (est[i].ativa) obrigatorios += est[i].n;
          if (est[i].ativa && est[i].completa && est[i].soma < x.minimo && paragem < 0) paragem = i;
          const el = $(`#estadoEtapa-${i}`), bloco = $(`#etapa-${i}`);
          let txt = "", cls = "";
          if (!est[i].ativa) { txt = paragem >= 0 && i > paragem ? "Não fazer — o teste parou" : `Só com ${ETAPAS[i - 1].minimo} pontos na etapa anterior`; cls = "bloq"; }
          else if (est[i].completa) { txt = `${est[i].soma}/${x.minimo}${est[i].soma < x.minimo ? " — PARAR" : " — passa"}`; cls = est[i].soma < x.minimo ? "parar" : "passa"; }
          else if (est[i].resp) txt = `${est[i].soma} pontos até agora`;
          if (el) { el.textContent = txt; el.className = "etapa-estado" + (cls ? " " + cls : ""); }
          if (bloco) bloco.classList.toggle("bloqueada", !est[i].ativa);
        });
      }
      e.itens.forEach((_, k) => {
        const r = escolhido(k);
        const fs = form.querySelector(`#item-${k}`);
        const exigido = !ETAPAS.length || !fs || !fs.disabled;
        if (r) { resp++; total += r.v; } else if (exigido && primeiroEmFalta < 0) primeiroEmFalta = k;
        if (fs) {
          fs.querySelector(".estado").innerHTML = r ? ic("visto") : "";
          fs.classList.toggle("respondido", !!r);
          fs.classList.remove("em-falta");
        }
      });
      const falta = obrigatorios - resp;
      let nivel = "", h = "";
      const compacto = e.itens.every((it, k) => codigoItem(it, k).letra) && falta === 0
        ? e.itens.map((it, k) => codigoItem(it, k).cod + (eNT(escolhido(k).txt) ? "NT" : escolhido(k).v)).join(" ") : "";
      h += `<div class="bloco-total"><span class="rot-total">${compacto ? esc(compacto) : (falta ? "Total parcial" : "Total")}</span><span class="total">${total}</span></div>`;
      if (falta === 0) {
        const [n, txt] = e.interpretar(total);
        nivel = n;
        ultimoTexto = textoRegisto(total, txt);
        if (paragem >= 0) h += `<p class="paragem">${ic("alarme")}<span>Teste parado na etapa «${esc(ETAPAS[paragem].titulo.replace(/^\d+\.\s*/, ""))}».</span></p>`;
        h += `<div class="interp">${esc(txt)}</div>`;
      } else {
        ultimoTexto = "";
        h += `<div class="falta"><button type="button" class="btn-ligacao" id="irFalta">${falta === 1 ? "Falta 1 item" : `Faltam ${falta} itens`}${ic("baixo")}<span class="so-leitor"> — ir para o primeiro em falta</span></button></div>`;
      }
      h += `<div class="acoes">${resp ? `<button class="btn-sec" type="button" id="limpar">${ic("limpar")}<span>Limpar</span></button>` : ""}
        ${falta ? "" : `<button class="btn-pri" type="button" id="copiar">${ic("copiar")}<span>Copiar resultado</span></button>`}</div>`;
      out.className = "resultado" + (nivel ? " nivel-" + nivel : "") + (falta ? "" : " completo");
      const anuncio = $("#anuncioEscala");
      if (anuncio && resp) anuncio.textContent = falta ? `Total parcial ${total}; faltam ${falta}.` : `Total ${total}. ${e.interpretar(total)[1]}`;
      out.innerHTML = h;
      if ($("#limpar")) $("#limpar").onclick = () => { form.reset(); atualizar(); const p = form.querySelector("input"); if (p) p.focus({ preventScroll: true }); window.scrollTo(0, 0); };
      const irFalta = $("#irFalta");
      if (irFalta) irFalta.onclick = () => {
        const fs = form.querySelector(`#item-${primeiroEmFalta}`);
        if (!fs) return;
        fs.classList.add("em-falta");
        fs.scrollIntoView({ block: "start", behavior: "smooth" });
        const inp = fs.querySelector("input");
        if (inp) inp.focus({ preventScroll: true });
      };
      if ($("#copiar")) $("#copiar").onclick = () => copiar(ultimoTexto);
    };
    form.addEventListener("change", atualizar);
    atualizar();
  }

  async function copiar(texto) {
    if (!texto) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(texto);
      } else {
        const ta = document.createElement("textarea");
        ta.value = texto; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        if (!ok) throw new Error("copy falhou");
      }
      mostrarAviso("Resultado copiado — pode colar no registo.");
      const b = $("#copiar");
      if (b) { b.innerHTML = `${ic("visto")}<span>Copiado</span>`; setTimeout(() => { if (b.isConnected) b.innerHTML = `${ic("copiar")}<span>Copiar resultado</span>`; }, 2000); }
    } catch (err) {
      // Sem acesso à área de transferência: mostrar o texto para copiar à mão
      const out = $("#resultado");
      if (!out) return;
      let caixa = out.querySelector(".copia-manual");
      if (!caixa) {
        caixa = document.createElement("div");
        caixa.className = "copia-manual";
        out.appendChild(caixa);
      }
      caixa.innerHTML = `<label class="so-leitor" for="textoCopia">Texto do resultado</label><textarea id="textoCopia" rows="2" readonly>${esc(texto)}</textarea>`;
      const ta = caixa.querySelector("textarea");
      ta.focus(); ta.select();
      mostrarAviso("Não foi possível copiar automaticamente — o texto ficou selecionado para copiar.");
    }
  }

  // ── Pesquisa ──
  const semAcentos = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function textoTema(t) {
    const partes = [{ txt: t.titulo, k: null }, { txt: t.resumo, k: null }];
    (t.seccoes || []).forEach((s, k) => {
      partes.push({ txt: s.t, k, s });
      if (s.aviso) partes.push({ txt: s.aviso, k, s });
      (s.itens || []).forEach(i => partes.push({ txt: i, k, s }));
      if (s.tabela) (s.tabela.lin || []).forEach(l => partes.push({ txt: l.join(" — "), k, s }));
      if (s.tabela && s.tabela.nota) partes.push({ txt: s.tabela.nota, k, s });
    });
    return partes;
  }
  // Posição da pesquisa no texto já normalizado. Com 2–3 letras (ELA, AVC, TCE, EM) procura só a palavra inteira.
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function posicao(n, q) {
    if (q.length > 3) return n.indexOf(q);
    const m = new RegExp("(^|[^a-z0-9])" + escRe(q) + "(?=[^a-z0-9]|$)").exec(n);
    return m ? m.index + m[1].length : -1;
  }
  const contem = (txt, q) => posicao(semAcentos(txt), q) >= 0;
  function realcar(txt, q) {
    txt = String(txt);
    const n = semAcentos(txt), i = posicao(n, q);
    if (i < 0 || n.length !== txt.length) return esc(txt);
    return esc(txt.slice(0, i)) + "<mark>" + esc(txt.slice(i, i + q.length)) + "</mark>" + esc(txt.slice(i + q.length));
  }
  function vistaPesquisa(qOriginal) {
    const q = semAcentos(qOriginal.trim());
    document.title = `Pesquisa: ${qOriginal.trim()} — NeuroEnf`;
    let h = `<header class="cab-pagina"><h1 tabindex="-1">Pesquisa: «${esc(qOriginal.trim())}»</h1>`;
    if (q.length < 2) return h + `<p class="sub">Escreva pelo menos 2 letras.</p></header>`;
    const res = [];
    ESCALAS.forEach(e => {
      const txt = [e.nome, e.descricao || ""].concat(e.itens.map(i => i.nome)).join(" ");
      if (contem(txt, q)) {
        const corpo = `<div class="resultado-pesquisa"><a class="tit" href="#escalas-${esc(e.id)}">${ic("escalas")}<span class="tit-txt">${realcar(e.nome, q)}<span class="tit-meta">Escala</span></span>${ic("seta", "ic-seta")}</a>
          ${e.descricao ? `<p class="excerto-simples">${realcar(e.descricao, q)}</p>` : ""}</div>`;
        res.push({ pont: (contem(e.nome, q) ? 1000 : 0) + 5, html: corpo });
      }
    });
    FARM.forEach(f => {
      const dciBate = contem(f.dci, q), classeBate = contem(f.classe || "", q);
      if (!dciBate && !classeBate) return;
      const corpo = `<div class="resultado-pesquisa"><a class="tit" href="#farmaco-${esc(f.id)}">${ic("capsula")}<span class="tit-txt">${realcar(f.dci, q)}<span class="tit-meta">Fármaco${f.classe ? ` · ${realcar(f.classe, q)}` : ""}${f.alto ? " · Alto risco" : ""}</span></span>${ic("seta", "ic-seta")}</a></div>`;
      res.push({ pont: dciBate ? 1000 + (semAcentos(f.dci).startsWith(q) ? 20 : 3) : 40, html: corpo });
    });
    GLOSS.forEach(g => {
      const nomeBate = [g.t, ...(g.v || [])].some(x => contem(x, q));
      if (!nomeBate) return;
      const corpo = `<div class="resultado-pesquisa"><a class="tit" href="#glossario-${esc(g.id)}">${ic("livro")}<span class="tit-txt">${realcar(g.t, q)}<span class="tit-meta">Glossário</span></span>${ic("seta", "ic-seta")}</a>
        <p class="excerto-simples">${esc(g.d)}</p></div>`;
      res.push({ pont: 900 + (semAcentos(g.t).startsWith(q) ? 20 : 0), html: corpo });
    });
    TEMAS.forEach(t => {
      const hits = textoTema(t).filter(p => contem(p.txt, q));
      if (!hits.length) return;
      let corpo = "";
      const pont = (contem(t.titulo, q) ? 1000 : 0) + (contem(t.resumo, q) ? 50 : 0) + hits.length;
      const tituloBate = contem(t.titulo, q);
      const icSec = s => s.alarme ? ic("alarme") : ePrecaucao(s) ? ic("precaucao") : "";
      const clsSec = s => s.alarme ? " e-alarme" : ePrecaucao(s) ? " e-precaucao" : "";
      const leitorSec = s => s.alarme ? `<span class="so-leitor"> (sinal de alarme)</span>` : ePrecaucao(s) ? `<span class="so-leitor"> (precaução)</span>` : "";
      corpo += `<div class="resultado-pesquisa"><a class="tit" href="#tema-${esc(t.id)}">${icParte(t.parte)}<span class="tit-txt">${realcar(t.titulo, q)}<span class="tit-meta">${origem(t)}</span></span>${ic("seta", "ic-seta")}</a>`;
      if (tituloBate) {
        // O tema inteiro corresponde: atalhos para as secções (alarme primeiro)
        corpo += `<ul class="atalhos-sec" aria-label="Secções de ${esc(t.titulo)}">${ordenarSeccoes(t.seccoes || []).map(([s, k]) =>
          `<li><a class="atalho${clsSec(s)}" href="#tema-${esc(t.id)}" data-seccao="${k}">${icSec(s)}${esc(s.t)}${leitorSec(s)}</a></li>`).join("")}</ul>`;
      } else {
        // Excertos: se a ocorrência é o próprio título da secção, mostrar o 1.º item; sem repetições
        const vistos = new Set(), exc = [];
        hits.filter(x => x.k !== null).forEach(x => {
          let txt = x.txt;
          if (txt === x.s.t) txt = (x.s.itens && x.s.itens[0]) || (x.s.tabela && x.s.tabela.lin && x.s.tabela.lin[0] ? x.s.tabela.lin[0].join(" — ") : "");
          const chave = x.k + "|" + txt;
          if (vistos.has(chave)) return;
          vistos.add(chave); exc.push({ ...x, txt });
        });
        exc.sort((a, b) => pesoSeccao(a.s) - pesoSeccao(b.s));
        if (exc.length) {
          corpo += `<ul>${exc.slice(0, 3).map(x => `<li><a class="excerto${clsSec(x.s)}" href="#tema-${esc(t.id)}" data-seccao="${x.k}">
            <span class="sec">${icSec(x.s)}${esc(x.s.t)}${leitorSec(x.s)}</span>${x.txt ? realcar(x.txt, q) : ""}</a></li>`).join("")}</ul>`;
          if (exc.length > 3) corpo += `<p class="mais">+ ${exc.length - 3} ${exc.length - 3 === 1 ? "ocorrência" : "ocorrências"} neste tema</p>`;
        }
      }
      corpo += `</div>`;
      res.push({ pont, html: corpo });
    });
    res.sort((x, y) => y.pont - x.pont);
    const n = res.length, corpo = res.map(r => r.html).join("");
    h += `<p class="sub" role="status">${n ? `${n} ${n === 1 ? "resultado" : "resultados"}` : "Sem resultados. Experimente outra palavra (ex.: «disfagia», «pupilas», «convulsão»)."}</p></header>`;
    return h + (n ? `<div class="lista-resultados">${corpo}</div>` : "");
  }

  // ── Router (#inicio, #alarmes, #escalas-glasgow, #tema-avc) ──
  let pesquisaAtual = "";
  // ── Histórico dentro da app: cada página tem um número (history.state.nav) ──
  // Permite à seta «Voltar» regressar à página anterior (history.back) e repor a posição de leitura.
  let navAtual = 0, paiAtual = "#inicio";
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const posicoes = {}, titulos = {}, abertos = {};
  // Guarda a posição e os grupos abertos (details) da página que se vai deixar
  const guardarPagina = () => { posicoes[navAtual] = window.scrollY; abertos[navAtual] = [...vista.querySelectorAll("details")].map((d, i) => d.open ? i : -1).filter(i => i >= 0); };
  let congelado = false; // entre o clique numa ligação e o fim do desenho, não regista posições
  // Índice de onde se abriu a página (ex.: um tema aberto a partir das Patologias A–Z volta ao A–Z)
  let origemPendente = null;
  function registarEntrada() {
    let st = history.state;
    const nova = !(st && typeof st.nav === "number");
    if (nova) { st = { nav: navAtual + 1 }; if (origemPendente) st.pai = origemPendente; try { history.replaceState(st, "", location.href); } catch (e) { /* sem histórico */ } }
    origemPendente = null;
    navAtual = st.nav;
    return nova;
  }
  const podeVoltar = () => navAtual > 1;
  function voltar() {
    guardarPagina(); congelado = true;
    if (podeVoltar()) history.back();
    else irPara(paiAtual);
  }
  let pedidoPos = 0;
  window.addEventListener("scroll", () => {
    if (pedidoPos) return;
    pedidoPos = requestAnimationFrame(() => { pedidoPos = 0; if (!congelado) posicoes[navAtual] = window.scrollY; });
  }, { passive: true });
  // Página «mãe» de cada rota (destino da seta quando não há página anterior nesta sessão)
  const paiDaRota = r => r.startsWith("terapeutica-") ? `#tema-${r.slice(12)}`
    : r.startsWith("farmaco-") || r === "farmacos-az" ? "#farmacos"
    : r.startsWith("glossario-") ? "#glossario" : r.startsWith("lista-") ? "#listas"
    : r.startsWith("tema-") && sepDoTema(r.slice(5)) ? `#area-${sepDoTema(r.slice(5)).id}`
    : r.startsWith("tema-") && (temaPorId(r.slice(5)) || {}).parte === "p4" ? "#patologias" : "#inicio";
  const nomeRota = h => {
    const r = h.replace(/^#/, "");
    if (r === "inicio") return "Início";
    if (r === "farmacos") return "Guia farmacológico";
    if (r === "guidelines") return "Guidelines";
    if (r === "glossario") return "Glossário";
    if (r === "listas") return "Listas de verificação";
    if (r === "patologias") return NOME_CURTO_PARTE.p4 || "Patologias A–Z";
    if (r === "farmacos-az") return "Guia farmacológico";
    if (r.startsWith("tema-")) { const t = TEMAS.find(x => x.id === r.slice(5)); return t ? t.titulo : "Início"; }
    if (r.startsWith("area-")) { const s = sepPorId(r.slice(5)); return s ? s.titulo : "Início"; }
    if (r === "indices") return "Índices";
    if (r === "rapido") return "Acesso rápido";
    if (r === "cerebro") return "Cérebro";
    return "Início";
  };

  let seccaoPendente = null;
  let focarTitulo = false;

  function irParaSeccao(k) {
    const sec = document.getElementById("sec-" + k);
    if (!sec) return;
    if (sec.tagName === "DETAILS") sec.open = true;
    sec.scrollIntoView({ block: "start" });
    const t = sec.querySelector(".etiqueta[tabindex], h2");
    if (t) t.focus({ preventScroll: true });
    sec.classList.remove("destaque"); void sec.offsetWidth; sec.classList.add("destaque");
  }

  function render() {
    aviso.classList.remove("visivel");
    const nova = registarEntrada();
    document.body.classList.toggle("a-pesquisar", !!pesquisaAtual.trim());
    if (pesquisaAtual.trim()) { vista.innerHTML = vistaPesquisa(pesquisaAtual) + ASSINATURA; marcarMenu(""); marcarCaderno(""); abrirMenu(false); window.scrollTo(0, 0); return; }
    const r = decodeURIComponent(location.hash.replace(/^#/, "")) || "inicio";
    let rotaMenu = "inicio", html = null;
    if (r.startsWith("tema-")) { html = vistaTema(r.slice(5)); rotaMenu = r; }
    else if (r === "escalas" || r.startsWith("escalas-")) { html = vistaEscalas(r.slice(8)); rotaMenu = "escalas"; }
    else if (r === "alarmes") { html = vistaAlarmes(); rotaMenu = "alarmes"; }
    else if (r === "farmacos" || r === "farmacos-az") { html = vistaFarmacos(r === "farmacos-az" ? "az" : "doenca"); rotaMenu = "farmacos"; }
    else if (r.startsWith("farmaco-")) { html = vistaFarmaco(r.slice(8)); rotaMenu = "farmacos"; }
    else if (r.startsWith("terapeutica-")) { html = vistaTerapeutica(r.slice(12)); rotaMenu = "farmacos"; }
    else if (r === "guidelines" || r === "protocolos") { html = vistaGuidelines(); rotaMenu = "guidelines"; }
    else if (r === "glossario" || r.startsWith("glossario-")) { html = vistaGlossario(r.slice(10)); rotaMenu = "glossario"; }
    else if (r === "patologias") { html = vistaPatologias(); rotaMenu = "patologias"; }
    else if (r === "listas") { html = vistaListas(); rotaMenu = "listas"; }
    else if (r.startsWith("lista-")) { html = vistaLista(r.slice(6)); rotaMenu = "listas"; }
    else if (r.startsWith("area-")) { html = vistaArea(r.slice(5)); rotaMenu = r; }
    else if (r === "cerebro" && sepPorId("cerebro")) { html = vistaCerebro(); rotaMenu = "cerebro"; }
    else if (r === "indices" && INDICES.length) { html = vistaIndices(); rotaMenu = "indices"; }
    else if (r === "rapido") { html = vistaRapido(); rotaMenu = "rapido"; }
    if (html === null) { html = vistaInicio(); rotaMenu = "inicio"; }
    // Faixa do início (com a pesquisa) só no início
    if (rotaMenu === "inicio") { if (!heroi.isConnected) { folha.prepend(heroi); heroiVisivel = true; pesquisaAberta = false; } } else heroi.remove();
    document.body.classList.toggle("no-inicio", rotaMenu === "inicio");
    document.body.classList.toggle("rota-escala", /^escalas-/.test(r));
    { const ativo = rotaMenu === "inicio" ? "inicio" : rotaMenu === "rapido" || rotaMenu === "alarmes" ? "rapido" : rotaMenu === "indices" || ["patologias", "glossario", "farmacos"].includes(rotaMenu) ? "indices" : rotaMenu === "escalas" ? "escalas" : "";
      document.querySelectorAll("#navAbas a").forEach(a => a.dataset.r === ativo ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")); }
    colocarPesquisa();
    vista.innerHTML = html + ASSINATURA;
    marcarCaderno(rotaMenu, r);
    // Seta «Voltar» em todas as páginas (exceto no início): volta à página anterior; sem anterior, à página «mãe»
    paiAtual = (history.state && history.state.pai) || paiDaRota(r);
    document.body.classList.toggle("com-voltar", rotaMenu !== "inicio");
    if (rotaMenu !== "inicio") {
      const anterior = podeVoltar() ? titulos[navAtual - 1] : null;
      const rotulo = anterior || nomeRota(paiAtual);
      let v = vista.querySelector("a.voltar");
      if (!v) {
        vista.insertAdjacentHTML("afterbegin", `<a class="voltar voltar-geral" href="${paiAtual}">${ic("voltar")}<span></span></a>`);
        v = vista.querySelector("a.voltar");
      }
      v.setAttribute("href", paiAtual);
      v.dataset.voltar = "";
      v.querySelector("span").textContent = rotulo;
      v.setAttribute("aria-label", `Voltar a ${rotulo}`);
      botaoVoltarTopo.setAttribute("aria-label", `Voltar a ${rotulo}`);
    }
    { const h1 = vista.querySelector("h1"); titulos[navAtual] = rotaMenu === "inicio" ? "Início" : (h1 ? h1.textContent.trim() : document.title.replace(/ — NeuroEnf$/, "")); }
    if (typeof NeuroMarcha !== "undefined") NeuroMarcha.montar(main);
    montarCerebro();
    marcarMenu(rotaMenu);
    abrirMenu(false);
    if (seccaoPendente !== null) {
      const k = seccaoPendente; seccaoPendente = null; focarTitulo = false;
      irParaSeccao(k);
      requestAnimationFrame(() => { congelado = false; });
      return;
    }
    if (rotaMenu === "patologias") ligarPatologias();
    // Glossário: ligar o filtro e, se veio de um termo, ir diretamente a ele
    if (rotaMenu === "glossario" && ligarGlossario(r.slice(10)) && nova) { requestAnimationFrame(() => { congelado = false; }); focarTitulo = false; return; }
    // Ao regressar a uma página já vista, reabrir os grupos que estavam abertos e repor a posição de leitura
    if (!nova && abertos[navAtual]) { const ds = vista.querySelectorAll("details"); abertos[navAtual].forEach(i => { if (ds[i]) ds[i].open = true; }); }
    window.scrollTo(0, !nova && posicoes[navAtual] !== undefined ? posicoes[navAtual] : 0);
    requestAnimationFrame(() => { congelado = false; });
    if (focarTitulo) {
      focarTitulo = false;
      const h1 = main.querySelector("h1");
      if (h1) h1.focus({ preventScroll: true });
    }
  }
  function irPara(h) {
    pesquisaAtual = ""; campoPesquisa.value = "";
    focarTitulo = true;
    if (location.hash === h) mudarPagina(render); else location.hash = h;
  }

  // Ligações internas (conteúdo e menu)
  function tratarClique(ev) {
    const alvo = ev.target.closest("[data-ir]");
    if (alvo) { irParaSeccao(alvo.dataset.ir); return; }
    const acao = ev.target.closest("[data-acao]");
    if (acao && acao.dataset.acao === "imprimir") { window.print(); return; }
    if (acao && acao.dataset.acao === "abrir-tudo") {
      const abrir = acao.getAttribute("aria-pressed") !== "true";
      vista.querySelectorAll("details.seccao-rec, details.grupo-letra-rec, details.grupo-terap").forEach(d => { d.open = abrir; });
      acao.setAttribute("aria-pressed", String(abrir));
      acao.querySelector("span").textContent = abrir ? "Fechar tudo" : "Abrir tudo";
      return;
    }
    if (acao && acao.dataset.acao === "topo") {
      const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: suave ? "smooth" : "auto" });
      const h1 = main.querySelector("h1"); if (h1) h1.focus({ preventScroll: true });
      return;
    }
    // INFOMED: copiar a DCI e deixar a ligação abrir normalmente (noutro separador)
    if (acao && acao.dataset.acao === "infomed") { copiarDci(acao.dataset.dci); return; }
    // Os separadores estão dentro de <main>: o mesmo clique chega aqui duas vezes; só a primeira navega
    if (ev.defaultPrevented) return;
    const a = ev.target.closest("a[href^='#']");
    if (!a || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button > 0) return;
    if (a.dataset.voltar !== undefined && podeVoltar()) { ev.preventDefault(); voltar(); return; }
    guardarPagina(); congelado = true;
    ev.preventDefault();
    if (a.dataset.seccao !== undefined) seccaoPendente = a.dataset.seccao;
    // A partir de um índice remissivo, o «Voltar» do destino regressa a esse índice
    { const daqui = decodeURIComponent(location.hash.replace(/^#/, "")), destino = a.getAttribute("href");
      const indiceAqui = daqui === "patologias" ? "#patologias" : daqui === "glossario" ? "#glossario" : daqui === "farmacos" || daqui === "farmacos-az" ? "#" + daqui : null;
      if (indiceAqui && destino !== indiceAqui && !pesquisaAtual.trim()) origemPendente = indiceAqui; }
    irPara(a.getAttribute("href"));
  }
  main.addEventListener("click", tratarClique);
  // Na impressão, todas as secções recolhidas aparecem abertas
  window.addEventListener("beforeprint", () => vista.querySelectorAll("details:not([open])").forEach(d => { d.open = true; d.dataset.fechadoImpr = "1"; }));
  window.addEventListener("afterprint", () => vista.querySelectorAll("details[data-fechado-impr]").forEach(d => { d.open = false; delete d.dataset.fechadoImpr; }));
  nav.addEventListener("click", tratarClique);
  abas.addEventListener("click", tratarClique);
  // Separadores: setas para cima/baixo (e Início/Fim) passam de um separador para outro
  abas.addEventListener("keydown", ev => {
    const lista = [...abas.querySelectorAll("a.aba")], i = lista.indexOf(document.activeElement);
    if (i < 0) return;
    const j = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: lista.length - 1 }[ev.key];
    if (j === undefined) return;
    ev.preventDefault();
    lista[(j + lista.length) % lista.length].focus();
  });
  document.querySelectorAll(".marca").forEach(m => m.addEventListener("click", ev => { ev.preventDefault(); irPara("#inicio"); }));

  // Saltar para o conteúdo (sem mudar o #hash)
  $(".saltar").addEventListener("click", ev => {
    ev.preventDefault();
    const h1 = main.querySelector("h1");
    (h1 || main).focus();
  });

  // Pesquisa
  const textoPesquisa = () => { campoPesquisa.placeholder = "Pesquisar"; };
  textoPesquisa();
  let tmp;
  campoPesquisa.addEventListener("input", ev => {
    clearTimeout(tmp);
    tmp = setTimeout(() => {
      const antes = pesquisaAtual.trim();
      pesquisaAtual = ev.target.value;
      render();
      if (antes && !pesquisaAtual.trim()) window.scrollTo(0, 0);
    }, 200);
  });
  formPesquisa.addEventListener("submit", ev => {
    ev.preventDefault();
    clearTimeout(tmp);
    pesquisaAtual = campoPesquisa.value;
    render();
    if (telemovel.matches) campoPesquisa.blur(); // fecha o teclado para ver os resultados
  });
  campoPesquisa.addEventListener("keydown", ev => {
    if (ev.key === "Escape" && campoPesquisa.value) { ev.preventDefault(); campoPesquisa.value = ""; pesquisaAtual = ""; render(); }
    else if (ev.key === "Escape" && pesquisaAberta) { ev.preventDefault(); pesquisaAberta = false; campoPesquisa.blur(); atualizarLupa(); botaoLupa.focus({ preventScroll: true }); }
  });
  campoPesquisa.addEventListener("focus", () => atualizarLupa());
  // Ao sair do campo vazio, a pesquisa volta a reduzir-se à lupa
  campoPesquisa.addEventListener("blur", () => setTimeout(() => {
    if (document.activeElement === campoPesquisa) return;
    if (!campoPesquisa.value) pesquisaAberta = false;
    atualizarLupa();
  }, 120));

  // Menu (telemóvel)
  botaoMenu.addEventListener("click", () => {
    const abrir = !menuAberto();
    abrirMenu(abrir);
    if (!abrir) botaoMenu.focus();
  });
  botaoMenuInf.addEventListener("click", () => {
    const abrir = !menuAberto();
    abrirMenu(abrir);
    if (!abrir) botaoMenuInf.focus();
  });
  navInf.addEventListener("click", tratarClique);
  veu.addEventListener("click", () => { abrirMenu(false); botaoMenuVisivel().focus(); });
  document.addEventListener("keydown", ev => {
    if (ev.key === "Escape" && menuAberto()) { abrirMenu(false); botaoMenuVisivel().focus(); return; }
    if (ev.key === "Tab" && menuAberto()) { prenderFoco(ev); return; }
    // «/» foca a pesquisa (fora de campos de texto)
    if (ev.key === "/" && !ev.ctrlKey && !ev.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      ev.preventDefault(); campoPesquisa.focus(); campoPesquisa.select();
    }
  });
  telemovel.addEventListener && telemovel.addEventListener("change", () => {
    textoPesquisa();
    colocarPesquisa();
    if (!telemovel.matches) { abrirMenu(false); gruposMenu().forEach(d => { d.open = d.dataset.parte !== "p4"; }); }
  });

  window.addEventListener("hashchange", () => { pesquisaAtual = ""; campoPesquisa.value = ""; pesquisaNaPagina = false; mostrarPesquisaPagina(); mudarPagina(render); });
  campoPesquisa.addEventListener("keydown", ev => {
    if (ev.key === "Escape" && !campoPesquisa.value && pesquisaNaPagina) { pesquisaNaPagina = false; mostrarPesquisaPagina(); campoPesquisa.blur(); botaoLupa.focus({ preventScroll: true }); }
  });
  campoPesquisa.addEventListener("blur", () => { if (!campoPesquisa.value) { pesquisaNaPagina = false; setTimeout(mostrarPesquisaPagina, 150); } });
  atualizarGuidelines();

  colocarPesquisa();
  desenharMenu();
  desenharAbas(); requestAnimationFrame(verMaisAbas);
  render();
  // cerebro.js pode carregar depois da app: montar quando estiver disponível
  window.addEventListener("load", montarCerebro);
})();
