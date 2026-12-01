// NeuroEnf — separadores do caderno (áreas), por ordem de cima para baixo.
// Cada tema (id de TEMAS) pertence a um só separador. «cor» é usada no tema claro
// (paleta Pantone; texto branco por cima, contraste ≥ 5:1); «corEscuro» no tema escuro (texto escuro por cima, ≥ 6,8:1).
// «curto»: etiqueta de 2–4 letras para o separador estreito do telemóvel.
// «rota»: página própria em vez de #area-<id>; «tipo: "indice"»: índice remissivo (fim do caderno).
const SEPARADORES = [
  { id: "avc", titulo: "AVC", curto: "AVC", cor: "#8A475D", corEscuro: "#C4A3AE",
    temas: ["avc", "avc-isquemico", "avc-hemorragico", "trombectomia", "territorios-arteriais", "disseccao-cervical", "tvc", "angiopatia-amiloide", "pres"] },
  { id: "epilepsia", titulo: "Epilepsia", curto: "EPI", cor: "#A15D47", corEscuro: "#D0AEA3",
    temas: ["epilepsia", "epilepsia-az", "funcionais"] },
  { id: "cefaleias", titulo: "Cefaleias e dor", curto: "CEF", cor: "#7A6A2A", corEscuro: "#BCB494",
    temas: ["cefaleias", "dor", "trigemio", "hii"] },
  { id: "movimento", titulo: "Doenças do movimento", curto: "MOV", cor: "#6E6334", corEscuro: "#B6B19A",
    temas: ["movimento", "parkinson", "parkinsonismos-atipicos", "huntington", "ataxias"] },
  { id: "demencias", titulo: "Demências e delirium", curto: "DEM", cor: "#4E7366", corEscuro: "#A6B9B2",
    temas: ["demencias", "alzheimer", "demencia-vascular", "dcl", "delirium", "dcj", "hpn"] },
  { id: "desmielinizantes", titulo: "Desmielinizantes", curto: "DES", cor: "#267A73", corEscuro: "#92BCB9",
    temas: ["desmielinizantes", "esclerose-multipla", "nmo", "neurossarcoidose"] },
  { id: "neuromusculares", titulo: "Neuromusculares", curto: "NM", cor: "#2B70A6", corEscuro: "#95B8D2",
    temas: ["neuropatias", "sgb", "miastenia", "miastenia-gravis", "ela", "dnm", "ame", "distrofia-miotonica", "botulismo", "paf", "bell"] },
  { id: "infecoes", titulo: "Infeções e autoimunes", curto: "INF", cor: "#5D5EA3", corEscuro: "#AEAED1",
    temas: ["infecoes", "meningites-encefalites", "encefalite-autoimune", "imunodeprimido", "autoimunes", "vasculites", "lyme"] },
  { id: "urgencia", titulo: "Urgência e neurocríticos", curto: "URG", cor: "#7B4397", corEscuro: "#BDA1CB",
    temas: ["urgencias", "hic", "coma", "tce", "emergencias-farmacos"] },
  { id: "medula", titulo: "Medula e tumores", curto: "MEDU", cor: "#7E6170", corEscuro: "#BEB0B8",
    temas: ["mielopatias", "tumores"] },
  { id: "sistemicas", titulo: "Sistémicas e sono", curto: "SIST", cor: "#A0566A", corEscuro: "#D0AAB4",
    temas: ["sistemicas", "sodio", "encefalopatia-hepatica", "encefalopatia-wernicke", "sono"] },
  { id: "avaliacao", titulo: "Avaliação", curto: "AVAL", cor: "#785960", corEscuro: "#BCACB0",
    temas: ["fundamentos", "semiologia", "topografia", "exames", "imagem", "genetica", "especialidade"] },
  { id: "cuidados", titulo: "Cuidados de enfermagem", curto: "ENF", cor: "#8E533E", corEscuro: "#C6A99E",
    temas: ["disfagia", "linguagem", "seguranca", "eliminacao", "paliativos"] },
  { id: "cerebro", titulo: "Cérebro", curto: "CÉR", cor: "#3F6358", corEscuro: "#9FB1AC", rota: "cerebro",
    temas: [] },
  // Índices remissivos, no fim do caderno (como num livro): separadores neutros, sem cor de área.
  // No telemóvel juntam-se num único separador «ÍND» (página #indices).
  { id: "indice-az", titulo: "Patologias A–Z", curto: "A–Z", rota: "patologias", tipo: "indice", cor: "#6B5A60", corEscuro: "#B5ACB0", temas: [] },
  { id: "indice-glossario", titulo: "Glossário", curto: "GLO", rota: "glossario", tipo: "indice", cor: "#6B5A60", corEscuro: "#B5ACB0", temas: [] },
  { id: "indice-farmacos", titulo: "Guia farmacológico", curto: "FÁR", rota: "farmacos", tipo: "indice", cor: "#6B5A60", corEscuro: "#B5ACB0", temas: [] }
];
