// NeuroEnf — separadores do caderno (áreas), por ordem de cima para baixo.
// Cada tema (id de TEMAS) pertence a um só separador. «cor» é usada no tema claro
// (paleta Pantone; texto branco por cima, contraste ≥ 5:1); «corEscuro» no tema escuro (texto escuro por cima, ≥ 6,8:1).
// «curto»: etiqueta de 2–4 letras para o separador estreito do telemóvel.
// «rota»: página própria em vez de #area-<id>; «tipo: "indice"»: índice remissivo (fim do caderno).
const SEPARADORES = [
  { id: "avc", titulo: "AVC", curto: "AVC", cor: "#4A154B", corEscuro: "#BCA2BD",
    temas: ["avc", "avc-isquemico", "avc-hemorragico", "trombectomia", "territorios-arteriais", "disseccao-cervical", "tvc", "angiopatia-amiloide", "pres"] },
  { id: "epilepsia", titulo: "Epilepsia", curto: "EPI", cor: "#7A2A63", corEscuro: "#BC94B1",
    temas: ["epilepsia", "epilepsia-az", "funcionais"] },
  { id: "cefaleias", titulo: "Cefaleias e dor", curto: "CEF", cor: "#9A3359", corEscuro: "#CC99AC",
    temas: ["cefaleias", "dor", "trigemio", "hii"] },
  { id: "movimento", titulo: "Doenças do movimento", curto: "MOV", cor: "#9C4A2F", corEscuro: "#CEA497",
    temas: ["movimento", "parkinson", "parkinsonismos-atipicos", "huntington", "ataxias"] },
  { id: "demencias", titulo: "Demências e delirium", curto: "DEM", cor: "#7A5A14", corEscuro: "#BCAC8A",
    temas: ["demencias", "alzheimer", "demencia-vascular", "dcl", "delirium", "dcj", "hpn"] },
  { id: "desmielinizantes", titulo: "Desmielinizantes", curto: "DES", cor: "#3F6B23", corEscuro: "#9FB591",
    temas: ["desmielinizantes", "esclerose-multipla", "nmo", "neurossarcoidose"] },
  { id: "neuromusculares", titulo: "Neuromusculares", curto: "NM", cor: "#00745A", corEscuro: "#80BAAC",
    temas: ["neuropatias", "sgb", "miastenia", "miastenia-gravis", "ela", "dnm", "ame", "distrofia-miotonica", "botulismo", "paf", "bell"] },
  { id: "infecoes", titulo: "Infeções e autoimunes", curto: "INF", cor: "#006A73", corEscuro: "#80B4B9",
    temas: ["infecoes", "meningites-encefalites", "encefalite-autoimune", "imunodeprimido", "autoimunes", "vasculites", "lyme"] },
  { id: "urgencia", titulo: "Urgência e neurocríticos", curto: "URG", cor: "#2C5A8A", corEscuro: "#96ACC4",
    temas: ["urgencias", "hic", "coma", "tce", "emergencias-farmacos"] },
  { id: "medula", titulo: "Medula e tumores", curto: "MEDU", cor: "#3E4796", corEscuro: "#9EA3CA",
    temas: ["mielopatias", "tumores"] },
  { id: "sistemicas", titulo: "Sistémicas e sono", curto: "SIST", cor: "#5E3C8C", corEscuro: "#AE9EC6",
    temas: ["sistemicas", "sodio", "encefalopatia-hepatica", "encefalopatia-wernicke", "sono"] },
  { id: "avaliacao", titulo: "Avaliação", curto: "AVAL", cor: "#545A66", corEscuro: "#AAACB2",
    temas: ["fundamentos", "semiologia", "topografia", "exames", "imagem", "genetica", "especialidade"] },
  { id: "cuidados", titulo: "Cuidados de enfermagem", curto: "ENF", cor: "#00806A", corEscuro: "#80C0B4",
    temas: ["disfagia", "linguagem", "seguranca", "eliminacao", "drenos", "paliativos"] },
  { id: "cerebro", titulo: "Cérebro", curto: "CÉR", cor: "#3A4E4A", corEscuro: "#9CA6A4", rota: "cerebro",
    temas: [] },
  // Índices remissivos, no fim do caderno (como num livro): separadores neutros, sem cor de área.
  // No telemóvel juntam-se num único separador «ÍND» (página #indices).
  { id: "indice-az", titulo: "Patologias A–Z", curto: "A–Z", rota: "patologias", tipo: "indice", cor: "#6A5966", corEscuro: "#B4ACB2", temas: [] },
  { id: "indice-glossario", titulo: "Glossário", curto: "GLO", rota: "glossario", tipo: "indice", cor: "#6A5966", corEscuro: "#B4ACB2", temas: [] },
  { id: "indice-farmacos", titulo: "Guia farmacológico", curto: "FÁR", rota: "farmacos", tipo: "indice", cor: "#6A5966", corEscuro: "#B4ACB2", temas: [] }
];
