// NeuroEnf — conteúdo clínico do cérebro interativo (agente médico). Texto original para enfermagem; sem doses.
const CEREBRO_DADOS = {
  regioes: {
    "pre-frontal": {
      nome: "Córtex pré-frontal", lobo: "frontal",
      funcao: "Funções executivas: planear, decidir, manter a atenção e inibir impulsos. Regula a personalidade, o comportamento social e a iniciativa; a face medial sustenta a motivação.",
      lesao: "Apatia e abulia ou, ao contrário, desinibição e impulsividade. Perseveração, juízo crítico alterado, reflexos primitivos (preensão, sucção). Lesões mediais podem causar incontinência urinária.",
      territorio: "ACA (face medial e orbitofrontal medial); ACM (convexidade dorsolateral e orbitária lateral).",
      vigiar: "Alterações de comportamento e de juízo, impulsividade, risco de quedas, de fuga e de arrancar dispositivos. Iniciativa para comer e beber, e continência. Não confundir apatia com depressão ou sonolência.",
      temas: ["tce", "tumores", "demencias", "avc", "seguranca", "semiologia", "topografia"]
    },
    "motor-primario": {
      nome: "Área motora primária (giro pré-central)", lobo: "frontal",
      funcao: "Comanda o movimento voluntário do hemicorpo contralateral. A organização é somatotópica: face e mão na convexidade, perna na face medial.",
      lesao: "Hemiparesia contralateral de predomínio facio-braquial, com paresia facial central (fronte poupada) e sinal de Babinski. Espasticidade mais tarde. Lesão irritativa: crises motoras focais, por vezes com marcha jacksoniana.",
      territorio: "ACM (convexidade: face e membro superior); ACA (área do membro inferior, na face medial).",
      vigiar: "Força muscular (escala MRC, prova de Barré/Mingazzini, NIHSS), agravamento do défice e crises motoras focais (registar se surgir paralisia de Todd). Posicionar o membro parético para prevenir o ombro doloroso. Risco de quedas.",
      temas: ["avc", "avc-isquemico", "territorios-arteriais", "epilepsia", "semiologia", "topografia", "seguranca"]
    },
    "pre-motor": {
      nome: "Área pré-motora e campo ocular frontal", lobo: "frontal",
      funcao: "Planeia e sequencia os movimentos; a área motora suplementar participa no seu início. O campo ocular frontal gera os movimentos sacádicos voluntários para o lado oposto.",
      lesao: "Dificuldade em planear e iniciar movimentos (apraxia motora), paresia proximal ligeira contralateral. Desvio conjugado do olhar para o lado da lesão: o doente «olha para a lesão».",
      territorio: "ACM (divisão superior); ACA (área motora suplementar, na face medial).",
      vigiar: "Desvio do olhar (NIHSS, item 2). Numa crise o desvio é para o lado oposto à lesão (crise versiva), o que ajuda a distinguir crise de AVC. Avaliar a execução de tarefas sequenciais nas AVD.",
      temas: ["avc", "avc-isquemico", "epilepsia", "semiologia", "topografia"]
    },
    "broca": {
      nome: "Área de Broca (giro frontal inferior)", lobo: "frontal",
      funcao: "Produção da linguagem: formulação gramatical e programação articulatória da fala. É dominante à esquerda na grande maioria das pessoas, incluindo a maioria dos esquerdinos.",
      lesaoEsq: "Afasia de Broca (não fluente): discurso escasso, esforçado e agramatical, com nomeação e repetição alteradas e compreensão relativamente preservada. Associa-se muitas vezes a hemiparesia direita facio-braquial e a apraxia bucofacial.",
      lesaoDir: "Aprosódia expressiva: a fala é monótona e sem entoação emocional, o que pode parecer indiferença. Não causa afasia nos doentes com dominância esquerda.",
      territorio: "ACM (divisão superior).",
      vigiar: "Linguagem (NIHSS, item 9). Comunicar com perguntas de resposta sim/não, gestos ou quadros de comunicação, e dar tempo para responder. O doente percebe o défice e pode frustrar-se. Fazer rastreio de disfagia antes de dar alimentos por via oral.",
      temas: ["avc", "avc-isquemico", "linguagem", "disfagia", "territorios-arteriais", "topografia"]
    },
    "somatossensitivo": {
      nome: "Área somatossensitiva primária (giro pós-central)", lobo: "parietal",
      funcao: "Recebe e localiza a sensibilidade tátil, propriocetiva, térmica e dolorosa do hemicorpo contralateral, com a mesma organização somatotópica da área motora.",
      lesao: "Hipostesia contralateral de predomínio facio-braquial. Perde-se sobretudo a discriminação: astereognosia, agrafestesia, falha na discriminação de dois pontos. Lesão irritativa: crises sensitivas focais (parestesias que progridem pelo corpo).",
      territorio: "ACM (face e membro superior); ACA (membro inferior, na face medial).",
      vigiar: "Sensibilidade (NIHSS, item 8). Proteger o membro hipostésico de queimaduras, pressão e posições inadequadas. Vigiar a pele (risco de lesões por pressão) e ensinar o doente a confirmar com o olhar a posição do membro.",
      temas: ["avc", "avc-isquemico", "semiologia", "topografia", "seguranca", "epilepsia"]
    },
    "parietal-superior": {
      nome: "Lóbulo parietal superior", lobo: "parietal",
      funcao: "Integra a informação visual e somatossensitiva para guiar o movimento no espaço e manter o esquema corporal.",
      lesao: "Ataxia ótica (dificuldade em alcançar objetos sob controlo visual), astereognosia e alteração do esquema corporal contralaterais. Lesão bilateral: síndrome de Bálint (simultagnosia, ataxia ótica, apraxia oculomotora).",
      territorio: "Zona de fronteira ACA/ACM, vulnerável a hipoperfusão; ACA (precúneo, na face medial).",
      vigiar: "Capacidade de alcançar e manipular objetos (refeições, campainha), segurança na marcha e risco de quedas. Défices visuoespaciais progressivos podem corresponder a variantes posteriores da doença de Alzheimer.",
      temas: ["avc", "avc-isquemico", "topografia", "semiologia", "seguranca", "alzheimer", "demencias"]
    },
    "parietal-inferior": {
      nome: "Lóbulo parietal inferior (giros supramarginal e angular)", lobo: "parietal",
      funcao: "Integra linguagem, cálculo, praxia e atenção espacial. À esquerda é essencial para ler, escrever e usar objetos; à direita, para a atenção ao espaço e ao corpo.",
      lesaoEsq: "Apraxia ideomotora (bilateral), afasia de condução (repetição muito alterada), alexia com agrafia. Síndrome de Gerstmann: agrafia, acalculia, agnosia digital e confusão direita-esquerda.",
      lesaoDir: "Negligência hemiespacial esquerda, anosognosia (nega o défice), asomatognosia, apraxia do vestir e apraxia construtiva. Alterações visuoespaciais marcadas.",
      territorio: "ACM (divisão inferior).",
      vigiar: "Esquerdo: comunicação e uso correto de objetos (talheres, escova). Direito: negligência (NIHSS, item 11). A anosognosia aumenta muito o risco de quedas. Pôr a campainha e os objetos essenciais ao alcance e estimular a atenção ao lado negligenciado.",
      temas: ["avc", "avc-isquemico", "linguagem", "seguranca", "territorios-arteriais", "topografia", "semiologia"]
    },
    "auditivo": {
      nome: "Córtex auditivo primário (giro de Heschl)", lobo: "temporal",
      funcao: "Perceção primária dos sons (tonalidade, intensidade, localização). Cada ouvido projeta-se para os dois hemisférios.",
      lesao: "Lesão unilateral: défice discreto, sobretudo na localização dos sons. Lesão bilateral: surdez cortical ou agnosia auditiva. Lesão irritativa: crises focais com fenómenos auditivos (zumbidos, sons, vozes).",
      territorio: "ACM (divisão inferior).",
      vigiar: "Distinguir défice auditivo de afasia de compreensão: verificar se o doente responde a gestos ou a instruções escritas. Registar auras auditivas, que podem anteceder uma crise.",
      temas: ["avc", "epilepsia", "topografia", "semiologia"]
    },
    "wernicke": {
      nome: "Área de Wernicke (temporal superior posterior)", lobo: "temporal",
      funcao: "Compreensão da linguagem falada e escrita, e seleção das palavras com sentido. É dominante à esquerda na grande maioria das pessoas.",
      lesaoEsq: "Afasia de Wernicke (fluente): discurso abundante com parafasias ou jargão, compreensão e repetição muito alteradas, pouca consciência do défice. Muitas vezes sem hemiparesia. Pode haver quadrantanopsia superior direita.",
      lesaoDir: "Aprosódia recetiva: dificuldade em perceber o tom emocional do discurso. Pode contribuir para um estado confusional agudo.",
      territorio: "ACM (divisão inferior).",
      vigiar: "Não confundir com delirium, confusão ou doença psiquiátrica: avaliar especificamente a linguagem. Usar frases curtas e gestos. O doente pode não compreender instruções de segurança: vigilância apertada e risco de fuga e de quedas.",
      temas: ["avc", "avc-isquemico", "linguagem", "delirium", "territorios-arteriais", "topografia"]
    },
    "temporal-lateral": {
      nome: "Giros temporais médio e inferior", lobo: "temporal",
      funcao: "Memória semântica (significado das palavras e dos objetos), reconhecimento visual de objetos e rostos, e processamento da linguagem e das emoções.",
      lesaoEsq: "Anomia e perda do significado das palavras (por exemplo, afasia progressiva primária variante semântica), afasia transcortical sensitiva. A lesão das radiações óticas pode causar quadrantanopsia superior direita.",
      lesaoDir: "Dificuldade em reconhecer rostos (prosopagnosia) e emoções alheias, e alterações do comportamento. A lesão das radiações óticas pode causar quadrantanopsia superior esquerda.",
      territorio: "ACM (face lateral); ACP (face inferior/basal).",
      vigiar: "Crises focais com perda de contacto (olhar fixo, automatismos oroalimentares, confusão pós-crítica). No TCE as contusões temporais são frequentes e podem aumentar de volume: vigiar Glasgow e pupilas.",
      temas: ["epilepsia", "demencias", "linguagem", "tce", "tumores", "topografia"]
    },
    "occipital": {
      nome: "Córtex visual (lobo occipital, cúneo e calcarina)", lobo: "occipital",
      funcao: "Receção e processamento da informação visual do hemicampo contralateral. A área acima da calcarina (cúneo) corresponde ao quadrante inferior; a área abaixo, ao superior.",
      lesaoEsq: "Hemianopsia homónima direita, muitas vezes com preservação macular. Se a lesão atingir também o esplénio do corpo caloso: alexia sem agrafia (o doente escreve mas não consegue ler). Bilateral: cegueira cortical.",
      lesaoDir: "Hemianopsia homónima esquerda, muitas vezes com preservação macular. Lesão occipitotemporal: prosopagnosia e desorientação topográfica. Bilateral: cegueira cortical, por vezes negada pelo doente (síndrome de Anton).",
      territorio: "ACP (calcarina); o polo occipital também recebe ramos da ACM, o que explica a preservação macular.",
      vigiar: "Campos visuais por confrontação (NIHSS, item 3). Abordar o doente e dispor os objetos do lado do campo preservado. Risco de quedas. Perda visual com HTA, cefaleia e crises: pensar em PRES.",
      temas: ["avc", "avc-isquemico", "territorios-arteriais", "pres", "topografia", "seguranca", "semiologia"]
    },
    "insula": {
      nome: "Ínsula", lobo: "insula",
      funcao: "Integra sensações viscerais, paladar e dor. Participa no controlo autonómico cardiovascular, na deglutição e, à esquerda, na programação articulatória da fala.",
      lesaoEsq: "Apraxia da fala e disartria. Contribui para a afasia nos enfartes extensos da ACM. Disfagia e alteração do paladar.",
      lesaoDir: "Disautonomia: arritmias (por exemplo, fibrilhação auricular), alterações da repolarização e labilidade da TA. Disfagia. Contribui para a negligência e a anosognosia.",
      territorio: "ACM (ramos insulares, M2). A perda da diferenciação do córtex insular na TC é um sinal precoce de enfarte da ACM.",
      vigiar: "Monitorização cardíaca contínua (arritmias), TA e frequência cardíaca. Rastreio de disfagia antes de dar alimentos por via oral. Comunicação.",
      temas: ["avc", "avc-isquemico", "imagem", "disfagia", "linguagem", "territorios-arteriais"]
    },
    "cerebelo": {
      nome: "Cerebelo", lobo: "cerebelo",
      funcao: "Coordena o movimento, o equilíbrio e o tónus. O verme controla a postura e a marcha; cada hemisfério coordena os membros do mesmo lado (ipsilaterais).",
      lesao: "Hemisfério: dismetria, disdiadococinesia, tremor de intenção e hipotonia ipsilaterais, nistagmo, disartria escandida. Verme: ataxia do tronco e da marcha (base alargada), por vezes com provas segmentares normais.",
      territorio: "Vertebrobasilar: PICA (face inferior), AICA (face anterior), artéria cerebelosa superior (face superior).",
      vigiar: "No enfarte ou hemorragia cerebelosa, o edema pode comprimir o tronco e o 4.º ventrículo e causar deterioração rápida. Vigiar consciência, cefaleia e vómitos. Avaliar a marcha, porque o NIHSS pode ser normal. Disfagia, risco de quedas.",
      temas: ["avc", "avc-isquemico", "avc-hemorragico", "ataxias", "hic", "seguranca", "semiologia", "territorios-arteriais", "encefalopatia-wernicke", "esclerose-multipla"]
    },
    "mesencefalo": {
      nome: "Mesencéfalo", lobo: "tronco",
      funcao: "Contém os núcleos dos nervos III e IV, o centro do olhar vertical, a via do reflexo fotomotor, a substância negra e parte do sistema reticular ativador, responsável pela vigília.",
      lesao: "Sinais cruzados. Weber: paralisia do III ipsilateral (ptose, midríase, olho desviado para baixo e para fora) com hemiparesia contralateral. Dorsal (Parinaud): paralisia do olhar vertical superior e pupilas pouco reativas. Bilateral: coma.",
      territorio: "Vertebrobasilar: topo da basilar, ramos perfurantes da ACP e artéria cerebelosa superior.",
      vigiar: "Pupilas (tamanho, simetria, reatividade), motilidade ocular, ptose e Glasgow. Uma midríase unilateral de novo pode indicar herniação uncal com compressão do III: comunicar de imediato.",
      temas: ["avc", "avc-isquemico", "coma", "hic", "tce", "parkinson", "parkinsonismos-atipicos", "semiologia", "topografia"]
    },
    "ponte": {
      nome: "Ponte", lobo: "tronco",
      funcao: "Contém os núcleos dos nervos V, VI, VII e VIII, o centro do olhar horizontal e o fascículo longitudinal medial. Participa no controlo respiratório e na vigília, e é atravessada pelas vias motoras e sensitivas.",
      lesao: "Sinais cruzados: paralisia do VI e/ou paresia facial periférica ipsilaterais com hemiparesia contralateral. Olhar desviado para o lado oposto à lesão; oftalmoplegia internuclear. Lesão bilateral da base: síndrome locked-in.",
      territorio: "Vertebrobasilar: ramos paramedianos e circunferenciais da artéria basilar; AICA.",
      vigiar: "Glasgow, pupilas (miose puntiforme na hemorragia pontina), padrão respiratório, temperatura e deglutição. No locked-in o doente está consciente: comunicar através do pestanejo ou do olhar vertical. A correção rápida da hiponatremia causa mielinólise pontina.",
      temas: ["avc", "avc-isquemico", "avc-hemorragico", "coma", "esclerose-multipla", "desmielinizantes", "sistemicas", "disfagia", "trigemio", "topografia"]
    },
    "bulbo": {
      nome: "Bulbo raquidiano", lobo: "tronco",
      funcao: "Contém os núcleos dos nervos IX, X, XI e XII (deglutição, voz, língua) e os centros cardiorrespiratórios. É aqui que se dá a decussação das vias motoras.",
      lesao: "Lateral (Wallenberg): síndrome de Horner, hipostesia facial, ataxia e disfagia/disfonia ipsilaterais, com perda da sensibilidade térmica e dolorosa no hemicorpo contralateral; vertigem, soluços. Medial: hemiparesia contralateral, com a língua a desviar para o lado da lesão.",
      territorio: "Vertebrobasilar: artéria vertebral, PICA (face lateral), artéria espinhal anterior (face medial).",
      vigiar: "Disfagia muitas vezes grave: manter o doente em pausa alimentar até ao rastreio da deglutição (alto risco de aspiração). Padrão respiratório, FC e TA. Cervicalgia com Wallenberg: suspeitar de dissecção vertebral.",
      temas: ["avc", "avc-isquemico", "disseccao-cervical", "disfagia", "ela", "miastenia-gravis", "sgb", "territorios-arteriais", "topografia"]
    },
    "corpo-caloso": {
      nome: "Corpo caloso", lobo: "comissural",
      funcao: "É o principal feixe de ligação entre os dois hemisférios e permite partilhar informação motora, sensitiva, visual e de linguagem.",
      lesao: "Síndromes de desconexão, muitas vezes discretas: apraxia e anomia tátil da mão esquerda, mão alheia, alexia sem agrafia (esplénio com occipital esquerdo). Lesões frequentes na esclerose múltipla, nos tumores «em borboleta» e na lesão axonal difusa.",
      territorio: "ACA, pela artéria pericalosa (joelho e corpo); ACP (esplénio).",
      vigiar: "Movimentos involuntários ou descoordenados de uma mão (mão alheia) e dificuldades nas AVD: supervisionar e garantir a segurança. Défices cognitivos ou comportamentais em lesões extensas.",
      temas: ["esclerose-multipla", "desmielinizantes", "tumores", "tce", "imagem", "topografia"]
    },
    "cingulo": {
      nome: "Giro do cíngulo", lobo: "limbico",
      funcao: "Integra emoção, motivação e atenção. Participa no componente afetivo da dor e no controlo do comportamento dirigido a objetivos; a porção posterior participa na memória.",
      lesao: "Anterior: apatia e abulia; se bilateral, mutismo acinético (acordado mas sem iniciativa para se mover ou falar). Pode haver incontinência. Posterior: alterações de memória.",
      territorio: "ACA (artérias pericalosa e calosomarginal); ACP (porção posterior).",
      vigiar: "Ausência de iniciativa: garantir hidratação, alimentação e eliminação, porque o doente não pede. Não confundir com depressão ou com descida da consciência. Lesões expansivas podem empurrar o cíngulo sob a foice (herniação subfalcina).",
      temas: ["avc", "demencias", "alzheimer", "hic", "tumores", "topografia"]
    },
    "paracentral": {
      nome: "Lóbulo paracentral", lobo: "frontal",
      funcao: "Contém as áreas motora e sensitiva do membro inferior contralateral e participa no controlo voluntário da micção.",
      lesao: "Monoparesia e hipostesia crurais contralaterais (perna mais do que braço). Lesão bilateral (meningioma parassagital, enfarte bilateral da ACA, trombose do seio sagital superior): paraparesia com incontinência, que pode imitar uma lesão medular.",
      territorio: "ACA.",
      vigiar: "Força dos membros inferiores, marcha e risco de quedas. Continência e retenção urinária. Perante uma paraparesia sem nível sensitivo, considerar também uma causa parassagital.",
      temas: ["avc", "avc-isquemico", "territorios-arteriais", "tvc", "tumores", "seguranca", "topografia"]
    },
    "talamo": {
      nome: "Tálamo", lobo: "profundas",
      funcao: "Retransmite quase toda a informação sensitiva para o córtex (exceto a olfativa) e participa no controlo motor, na vigília, na atenção e na memória.",
      lesaoEsq: "Hemi-hipostesia direita de todas as modalidades e hemiataxia. Afasia talâmica: anomia e discurso pobre, com compreensão relativamente preservada. Défice de memória verbal. Mais tarde pode surgir dor central (Dejerine-Roussy).",
      lesaoDir: "Hemi-hipostesia esquerda de todas as modalidades e hemiataxia. Negligência e alterações visuoespaciais. Mais tarde pode surgir dor central (Dejerine-Roussy).",
      territorio: "ACP (artérias talamoperfurantes e talamogeniculadas, coroideia posterior); comunicante posterior (artéria tuberotalâmica).",
      vigiar: "Glasgow: a hemorragia talâmica pode romper para os ventrículos e causar hidrocefalia. Uma sonolência súbita e inexplicada pode ser um enfarte talâmico bilateral (artéria de Percheron). Avaliar a dor neuropática.",
      temas: ["avc", "avc-isquemico", "avc-hemorragico", "dor", "coma", "encefalopatia-wernicke", "dcj", "territorios-arteriais", "topografia"]
    },
    "hipotalamo": {
      nome: "Hipotálamo", lobo: "profundas",
      funcao: "Mantém a homeostasia: temperatura, fome, sede, equilíbrio hídrico (ADH), ritmo sono-vigília e sistema autónomo. Comanda a hipófise.",
      lesao: "Diabetes insípida (poliúria, hipernatremia) ou SIADH (hiponatremia), hipotermia ou hipertermia, perturbações do sono e do apetite, disfunção endócrina.",
      territorio: "Ramos perfurantes do polígono de Willis (comunicantes anterior e posterior).",
      vigiar: "Balanço hídrico, diurese, densidade urinária, sódio e temperatura, sobretudo após TCE, hemorragia subaracnoideia ou cirurgia da região selar. Comunicar poliúria ou alterações do sódio.",
      temas: ["tce", "tumores", "sistemicas", "sono", "avc-hemorragico", "encefalopatia-wernicke"]
    },
    "hipocampo": {
      nome: "Hipocampo (lobo temporal medial)", lobo: "limbico",
      funcao: "Consolida as novas memórias declarativas (factos e acontecimentos) e participa na orientação espacial.",
      lesaoEsq: "Défice de memória verbal: o doente esquece nomes, conversas e instruções orais. Bilateral: amnésia anterógrada grave.",
      lesaoDir: "Défice de memória visuoespacial: o doente esquece rostos, percursos e onde deixou objetos. Bilateral: amnésia anterógrada grave.",
      territorio: "ACP (ramos hipocampais); artéria coroideia anterior.",
      vigiar: "Orientação e memória recente. Reforçar os ensinos por escrito e envolver os cuidadores. É a região mais associada a crises focais temporais (sensação epigástrica, déjà vu, automatismos) e é muito sensível à hipoxia e à hipoglicemia.",
      temas: ["alzheimer", "demencias", "epilepsia", "delirium", "encefalopatia-wernicke", "topografia"]
    },
    "ganglios-base": {
      nome: "Gânglios da base (caudado, putâmen, globo pálido)", lobo: "profundas",
      funcao: "Modulam o movimento: início, amplitude e supressão de movimentos indesejados. Participam na aprendizagem de hábitos, na cognição e na motivação.",
      lesao: "Parkinsonismo (bradicinesia, rigidez, tremor de repouso) ou movimentos involuntários contralaterais (coreia, distonia, hemibalismo). Caudado: abulia e alterações do comportamento. A hemorragia putaminal causa hemiparesia contralateral por atingir a cápsula interna.",
      territorio: "ACM (artérias lenticuloestriadas); ACA (artéria recorrente de Heubner, cabeça do caudado); coroideia anterior.",
      vigiar: "O putâmen é o local mais frequente da hemorragia hipertensiva: controlar a TA e vigiar a consciência. Na doença de Parkinson: cumprir rigorosamente o horário da levodopa e vigiar disfagia, quedas e hipotensão ortostática.",
      temas: ["movimento", "parkinson", "parkinsonismos-atipicos", "huntington", "avc-hemorragico", "avc-isquemico", "disfagia", "seguranca", "dcj"]
    },
    "cortex-cerebral": {
      nome: "Córtex cerebral", lobo: "cortex",
      funcao: "Camada de substância cinzenta que reveste os giros e o fundo dos sulcos. Neste corte, ao nível do tálamo, a convexidade superior corresponde às áreas motora e sensitiva primárias, e a face medial alta (lóbulo paracentral) à área da perna. Abaixo da fissura de Sylvius fica o córtex temporal.",
      lesao: "Os sinais dependem da zona atingida: défice motor ou sensitivo contralateral, de predomínio facio-braquial na convexidade e crural na face medial. Sinais corticais (afasia no hemisfério dominante, negligência no não dominante) e crises focais, porque é no córtex que as crises epiléticas costumam ter origem.",
      territorio: "ACM (convexidade); ACA (face medial e bordo superior); ACP (face inferior do lobo temporal); zonas de fronteira entre territórios na hipoperfusão.",
      vigiar: "Força e sensibilidade por segmentos, linguagem e atenção ao hemicorpo, e crises focais (registar a hora, a descrição e a duração). Comunicar qualquer défice novo ou agravamento.",
      temas: ["avc", "avc-isquemico", "territorios-arteriais", "epilepsia", "linguagem", "topografia", "semiologia"]
    },
    "coroa-radiada": {
      nome: "Coroa radiada e centro semioval (substância branca)", lobo: "profundas",
      funcao: "Substância branca dos hemisférios: fibras de projeção que ligam o córtex à cápsula interna, ao tronco e à medula, fibras de associação dentro do mesmo hemisfério e fibras comissurais entre os dois.",
      lesao: "Enfarte lacunar ou subcortical: hemiparesia contralateral, motora pura ou atáxica, muitas vezes não proporcionada (fibras mais dispersas do que na cápsula), em geral sem afasia nem negligência. Lesões difusas (doença de pequenos vasos) causam lentificação, alteração da marcha, incontinência e declínio cognitivo. É também local frequente de lesões desmielinizantes e de edema à volta de tumores ou hemorragias.",
      territorio: "Ramos perfurantes medulares da ACM e da ACA; zona de fronteira interna entre os territórios profundo e superficial.",
      vigiar: "Agravamento ou flutuação do défice nas primeiras horas ou dias: reavaliar o NIHSS e comunicar de imediato. Marcha e risco de quedas, deglutição, continência e cognição. Manter a TA e a glicemia nos alvos prescritos e evitar a hipotensão.",
      temas: ["avc", "avc-isquemico", "territorios-arteriais", "demencia-vascular", "desmielinizantes", "esclerose-multipla", "seguranca", "topografia", "imagem"]
    },
    "capsula-interna": {
      nome: "Cápsula interna", lobo: "profundas",
      funcao: "Feixe compacto de substância branca por onde passam as vias motoras (corticoespinhal, corticobulbar), as vias sensitivas talamocorticais e, na parte posterior, as radiações óticas.",
      lesao: "Enfartes lacunares: hemiparesia motora pura contralateral e proporcionada (face, braço e perna), síndrome sensitivo-motora, disartria com mão desajeitada ou hemiparesia atáxica. Não há sinais corticais (afasia, negligência).",
      territorio: "ACM (artérias lenticuloestriadas); artéria coroideia anterior (braço posterior); ACA (artéria de Heubner, braço anterior).",
      vigiar: "Défices que flutuam ou se repetem nas primeiras horas ou dias (síndrome de alarme capsular): reavaliar o NIHSS e comunicar de imediato. Controlar a TA e a glicemia.",
      temas: ["avc", "avc-isquemico", "avc-hemorragico", "territorios-arteriais", "topografia", "semiologia"]
    },
    "ventriculos": {
      nome: "Sistema ventricular", lobo: "ventriculos",
      funcao: "Os plexos coroideus produzem o LCR, que circula dos ventrículos laterais para o 3.º ventrículo, o aqueduto e o 4.º ventrículo, e daí para o espaço subaracnoideu, onde é absorvido.",
      lesao: "Hidrocefalia obstrutiva (tumor, hemorragia, edema cerebeloso) ou comunicante (hemorragia subaracnoideia, meningite), com hipertensão intracraniana. Hidrocefalia de pressão normal: alteração da marcha, incontinência urinária e declínio cognitivo.",
      territorio: "Plexos coroideus: artérias coroideias anterior (ACI) e posterior (ACP).",
      vigiar: "Sinais de HIC: cefaleia, vómitos, sonolência, descida do Glasgow, anisocoria, tríade de Cushing. Na drenagem ventricular externa: nível de referência, débito e aspeto do LCR, clampagem nas mobilizações e assepsia.",
      temas: ["hic", "hpn", "avc-hemorragico", "tumores", "tce", "coma", "imagem", "exames", "drenos"]
    }
  },
  territorios: {
    aca: {
      nome: "Artéria cerebral anterior",
      irriga: "Face medial dos lobos frontal e parietal (incluindo o lóbulo paracentral), faixa superior da convexidade, a maior parte do corpo caloso e, pela artéria de Heubner, a cabeça do caudado e o braço anterior da cápsula interna.",
      sinais: "Hemiparesia e hipostesia contralaterais de predomínio crural (perna mais do que braço), abulia, reflexo de preensão, incontinência urinária. À esquerda: afasia transcortical motora. Bilateral: paraparesia e mutismo acinético.",
      temas: ["avc", "avc-isquemico", "territorios-arteriais", "topografia", "hic"]
    },
    acm: {
      nome: "Artéria cerebral média",
      irriga: "Maior parte da convexidade dos lobos frontal, parietal e temporal, e a ínsula. Pelas artérias lenticuloestriadas irriga o putâmen, parte do caudado e do globo pálido, e a cápsula interna.",
      sinais: "Hemiparesia e hemi-hipostesia contralaterais (face e braço mais do que perna), hemianopsia homónima, desvio do olhar para o lado da lesão. À esquerda: afasia. À direita: negligência e anosognosia. A oclusão proximal implica risco de edema maligno nos primeiros dias.",
      temas: ["avc", "avc-isquemico", "trombectomia", "territorios-arteriais", "linguagem", "disfagia", "hic", "topografia"]
    },
    acp: {
      nome: "Artéria cerebral posterior",
      irriga: "Lobo occipital, faces inferior e medial do lobo temporal (incluindo o hipocampo), esplénio do corpo caloso e, pelos ramos perfurantes, o tálamo e o mesencéfalo.",
      sinais: "Hemianopsia homónima contralateral com preservação macular, défices de memória, hemi-hipostesia (tálamo). À esquerda: alexia sem agrafia. Bilateral: cegueira cortical. Os défices são muitas vezes subvalorizados pelo NIHSS.",
      temas: ["avc", "avc-isquemico", "territorios-arteriais", "topografia", "semiologia"]
    },
    vertebrobasilar: {
      nome: "Sistema vertebrobasilar",
      irriga: "Pelas artérias vertebrais, basilar, PICA, AICA e cerebelosa superior: tronco cerebral, cerebelo e ouvido interno. Pelas artérias cerebrais posteriores: tálamo e lobos occipitais.",
      sinais: "Vertigem, diplopia, disartria, disfagia, ataxia e sinais cruzados (nervos cranianos ipsilaterais, défice motor ou sensitivo contralateral). A oclusão da basilar causa coma, tetraparesia ou locked-in: é uma emergência e pode ser candidata a trombectomia.",
      temas: ["avc", "avc-isquemico", "trombectomia", "disseccao-cervical", "territorios-arteriais", "coma", "disfagia", "ataxias", "topografia"]
    }
  }
};
