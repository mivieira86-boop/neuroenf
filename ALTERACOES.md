# Registo de alterações — NeuroEnf

## Versão 49 — 01/12/2026
- **Tema novo «Drenos cerebrais e derivações de LCR»** (separador Cuidados de enfermagem): DVE, drenagem lombar
  externa, drenos subdurais, subgaleais e epidurais, sensor de PIC e derivação ventrículo-peritoneal. Inclui sinais de
  alarme, tabela dos tipos de dreno, ponto zero e altura, fecho para mobilizar e transportar, prevenção da infeção,
  aspeto do LCR, teste de clampagem e remoção, segurança do doente, registos e ensinos. Com «Em 30 segundos», quadro de
  vigilância, focos CIPE, referências e a lista de verificação «DVE: início do turno e após mobilizar».
- Base: Sousa & Pedro (RIASE 2023), completada com os consensos da Neurocritical Care Society, SNACC e AANN; revisto
  pelos agentes médico e de enfermagem. Ligado à hipertensão intracraniana e aos ventrículos no cérebro interativo.

## Versão 48 — 01/12/2026
- Página inicial no telemóvel: a lupa da barra de topo só aparece depois de o campo de pesquisa do cabeçalho sair do
  ecrã (ao descer a página); nas outras páginas está sempre visível.

## Versão 47 — 01/12/2026
- **Corrigida a pesquisa no telemóvel:** ao escrever, a app mostrava os resultados e fechava o menu, onde estava o
  campo, e o teclado fechava-se depois da primeira letra. Agora a lupa abre uma barra de pesquisa no topo da página
  (fora do menu), que fica visível enquanto se escreve e fecha ao abrir um resultado ou com «Esc».
- Na página inicial, a lupa vai diretamente ao campo do cabeçalho; ao pesquisar, o cérebro sai da frente para os
  resultados aparecerem logo a seguir.

## Versão 46 — 01/12/2026
- **Virar a página ao mudar de separador:** a folha do caderno levanta-se pela margem e roda sobre a lombada
  (para a frente quando o separador está mais abaixo; para trás, a folha anterior volta e pousa por cima).
  Os separadores e as barras mudam de imediato. Usa as View Transitions do browser (Chrome/Android, Safari 18);
  nos outros, a folha entra a rodar ligeiramente. Desligado com «reduzir movimento».
- **Cérebro: região selecionada bem destacada** nas três vistas: as outras regiões esbatem-se e a escolhida fica
  com cor viva, contorno vinho e um halo verde-menta.
- Corrigido: o toque num separador era tratado duas vezes.

## Versão 45 — 01/12/2026
- **Cabeçalho da página inicial e cartão do cérebro no tom do logótipo:** fundo branco com um véu suave de
  verde-menta e vinho, título «Neuro» em vinho (#661842) e «Enf» em verde, traçado de ECG em verde-menta (#2AB48E)
  no computador. O cérebro deixou o bloco beringela escuro e fica sobre fundo claro, com botões em vinho.
- No telemóvel, a barra de topo da página inicial passou a branca com uma linha vinho/verde; nas outras páginas
  mantém a cor da área. O cabeçalho e o cérebro formam um só cartão e os atalhos dos lobos ficam em 2 × 2.
- As cores dos separadores mantêm-se.

## Versão 44 — 01/12/2026
- **Logótipo à vista:** o símbolo do logótipo (meio cérebro, cruz, lâmpada de enfermagem e traçado) aparece agora
  junto ao nome na página inicial e na barra de topo do telemóvel, além dos ícones da app e do menu
  (`icons/neuroenf3-emblema.png`, com fundo transparente).

## Versão 43 — 01/12/2026
- **Design com as cores do logótipo:** Beringela #4A154B, Verde-Água #00A884 e Emergência #B3261E em toda a app
  (claro e escuro); cores das 13 áreas harmonizadas com o logótipo.
- **Separadores de novo como abas de pasta de arquivo**, encostadas à folha (em vez das pílulas).
- **Página inicial com a estrutura do protótipo React:**
  - cabeçalho claro com pesquisa;
  - cartão do cérebro realista com botão de hemisfério, atalhos Frontal, Temporal, Parietal e Occipital e painel
    da região (função; lesão, o que vigiar e território — recolhidos no telemóvel);
  - «Protocolos imediatos» com filtros (Via Verde AVC, estado de mal epilético, hipertensão intracraniana, TCE);
  - Glasgow-Pupilas rápida (total, GCS-P, aviso com Glasgow ≤ 8, componente não testável);
  - índices recolhidos.
- **Deterioração aguda num modal:** a barra vermelha «Protocolo crítico · Deterioração aguda · Acionar» abre a lista
  de 12 passos com hora de início e progresso, sem sair da página.
- **Barra de navegação de baixo** no telemóvel e no tablet: Início, Rápido, Índice e Escalas. Nova página
  «Acesso rápido» (#rapido) com urgências, ferramentas e lembretes de turno.

## Versão 42 — 01/12/2026
- **Página inicial mais curta** (no telemóvel, de cerca de 2800 para 1900 px de altura): o cérebro da capa é mais
  pequeno e o «Índice» e o «Índice remissivo» aparecem recolhidos; abrem com um toque.

## Versão 41 — 01/12/2026
- **Logótipo novo NeuroEnf** (meio cérebro, cruz, lâmpada de enfermagem e traçado): ícones da app, separador do
  browser e menu. Os ícones usam só o símbolo, para serem legíveis em tamanho pequeno; ficheiros
  `icons/neuroenf3-*.png` (nomes novos para o telemóvel atualizar o ícone).
- O nome na app segue o logótipo: «Neuro» em ameixa e «Enf» em verde, em caixa normal (já não em maiúsculas).

## Versão 40 — 01/12/2026
- **Cérebro realista nas três vistas**, como na face lateral:
  - vista medial: corpo caloso com fibras, tálamo, hipotálamo, ventrículos e tronco com volume; cerebelo cortado com
    árvore da vida (ramos brancos) e folhas; tons de tecido menos saturados;
  - corte coronal: superfície de corte com textura, sulcos mais densos, fundos e ramificados, contorno com a forma
    dos giros, ventrículos mais escuros e núcleos com contorno e tons de tecido.
- Corrigido: no telemóvel, a face medial do hemisfério esquerdo e a face lateral do direito apareciam escuras e sem
  relevo (a iluminação era calculada dentro do desenho espelhado).

## Versão 39 — 01/12/2026
- **Cérebro igualmente interativo nas três vistas:**
  - vista medial: o espaço por baixo do corpo caloso (ventrículo lateral, septo e 3.º ventrículo) e o 4.º ventrículo
    passam a abrir «Sistema ventricular»;
  - corte coronal: o córtex (faixa cinzenta e sulcos), a substância branca (nova região «Coroa radiada e centro
    semioval»), o lobo temporal e o tronco (mesencéfalo, ponte e bulbo) passam a responder ao toque. Nova região
    «Córtex cerebral». Antes só respondiam as estruturas profundas.
- Corrigido: no modo escuro, a substância branca do corte coronal tapava os sulcos.
- **Ícones da app com nomes novos** (`icons/neuroenf-*.png`), para o telemóvel deixar de usar o logótipo antigo
  guardado.

## Versão 38 — 01/12/2026
- **Novo aspeto: caderno com separadores.** As 13 áreas clínicas, o Cérebro e os índices aparecem como separadores
  à direita, por ordem, a começar no AVC; cada área tem a sua cor (paleta Pantone: Hawthorn Rose, Very Peri,
  Granite Green, Burnished Lilac, Muted Clay, Dried Moss, Elderberry). Nova página por área (`#area-<id>`).
- **Índices no fim, como num livro:** Patologias A–Z, Glossário e Guia farmacológico (`#indices`; no telemóvel, «ÍND»).
- **Cérebro interativo** na capa e em página própria (`#cerebro`): vistas lateral, medial e profundas, hemisfério
  esquerdo/direito e territórios arteriais (ACA, ACM, ACP, vertebrobasilar). Desenho com relevo realista (giros,
  sulcos, fissura de Sylvius, folhas do cerebelo). Cada região mostra função, o que a lesão provoca, território,
  o que vigiar e os temas ligados.
- **Telemóvel:** barra de topo na cor da área com voltar, título, «TEMA x DE y», lupa e botão NEURO (menu). A barra
  de navegação de baixo passou a barra de ação: no AVC, «Janela de reperfusão < 4,5 h» + «Via Verde AVC»;
  nas outras áreas, «Doente piorou de repente?» + «Deterioração aguda».
- Títulos de secção em maiúsculas e numerados; escalas rápidas em mosaicos com subtítulo; lista do grupo com o
  tema aberto marcado «Ativo».
- **Logótipo novo** NEUROENF (ícones da app, separador do browser e menu); «ENF» em destaque verde-menta na capa.
- Página inicial sem a linha com o número de temas, áreas e escalas.
- Revisão de usabilidade aplicada: a barra «Via Verde AVC» só aparece no AVC isquémico (e não na hemorragia, TVC, PRES…);
  «Em 30 segundos» passa para antes da lista do grupo (alarmes mais perto do topo); tablet com a mesma barra de topo
  e barra de ação do telemóvel; sem barra de ação nas escalas; separadores de 44 px com siglas mais claras (MEDU,
  SIST, AVAL) e nomes completos no computador; Guia farmacológico de volta à Consulta rápida; no cérebro, o painel
  deixa o desenho à vista; alvos de toque de 44 px na barra de topo.
- Ficheiros novos: `separadores.js`, `cerebro.js`, `cerebro-dados.js`, `cerebro.css`, `caderno.css`, `ui-pantone.css`.

## Versão 37 — 30/11/2026
- Corrigido: na página «Sinais de alarme», «Abrir o tema» e o mosaico «Estado de mal» do início abriam a secção anterior
  ao alarme (em 58 temas), por causa do quadro de vigilância acrescentado no topo. Agora abrem a secção de alarme certa.

## Versão 36 — 30/11/2026
- **Nova secção «Guidelines»** no lugar de «Protocolos do serviço» (menu e início): 117 guidelines, normas e consensos
  nacionais e internacionais em 14 áreas, com entidade, ano e ligação ao documento oficial; filtros «Nacionais» e
  «Internacionais», pesquisa e lista de 38 sociedades e entidades (SPAVC, LPCE, SPC, SPN, SPDMov, SPNS, SPMFR, DGS, OE,
  EAN, AAN, ESO, AHA/ASA, ILAE, WON, WFN, NICE, …). Pesquisa e confirmação das ligações pelo agente médico.
- **Guidelines em cada tema**: secção «Guidelines» com as do assunto, ligada à página geral.
- **Atualização automática**: com rede, a app vai sempre buscar `guidelines.json` ao servidor e guarda a versão mais
  recente no dispositivo; sem rede, usa a última guardada (ou a lista de base em `guidelines.js`). A lista é revista
  por uma tarefa agendada, que acrescenta as novas e marca-as como «Novo» durante 90 dias.
- Retirado `protocolos.js` (área «Protocolos do serviço», que estava vazia).

## Versão 35 — 30/11/2026
- **Espessantes e água gelificada à venda em Portugal** (tema da disfagia): Nutilis Clear e Nutilis Aqua (Nutricia), Resource
  Espessante Clear, Resource Espessante e Resource Aqua (Nestlé Health Science), Thick & Easy Clear, Thick & Easy e Fresubin
  Thickened (Fresenius Kabi) e Espessante Clear VMED, com a base (goma xantana ou amido) e notas práticas. Fontes: Guia de
  Prescrição da SPMI (maio de 2026), sites dos fabricantes.
- **Espessantes: como usar com segurança**: preferir goma xantana; colher e tabela da própria marca; tempo de repouso; não
  espessar suplementos por rotina; macrogol e espessantes de amido; conservação; alta e comparticipação (Portaria n.º
  82/2025/1, 69% em 2026, especialidades que podem prescrever).

## Versão 34 — 30/11/2026
- **Diagrama IDDSI oficial** (Diagrama Completo 2.2, abril de 2026, versão portuguesa) no quadro «Níveis IDDSI» do tema da
  disfagia, sem o logótipo e com a atribuição e a licença CC BY-SA 4.0 exigidas pela IDDSI. Guardado na app (funciona sem rede);
  toque para ver em tamanho grande.
- Descrições dos níveis confirmadas com o documento oficial: nível 4 (cai da colher de uma só vez, marcas do garfo; o teste da
  seringa não se aplica), nível 5 (até 4 mm de largura e 15 mm de comprimento), nível 6 (até 1,5 × 1,5 cm); teste da seringa só
  nos níveis 0 a 3.

## Versão 33 — 30/11/2026
- **Níveis IDDSI** (norma internacional, www.iddsi.org) no tema «Disfagia e alimentação segura»: quadro de 0 a 7 com as cores
  oficiais e os nomes em português (Fino, Muito ligeiramente espesso, Ligeiramente espesso, Moderadamente espesso/Liquidificado,
  Extremamente espesso/Puré, Picado e húmido, Macio e pedaços pequenos, Normal/Mole e Alimentos de textura variável), com a
  forma de confirmar cada nível e o teste da seringa.
- Terminologia alinhada com a IDDSI: GUSS (etapa 2 «nível 4, extremamente espesso»; resultados com o nível IDDSI em vez de
  «pastosa», «tipo puré» e «tipo pudim») e indicação para não usar termos antigos («néctar», «mel», «pudim»).

## Versão 32 — 24/11/2026
Bloco D da avaliação dos agentes médico e de enfermagem (camada transversal).
- **«Em 30 segundos»** no topo de cada tema com cuidados (69 temas): 3 coisas a fazer já e 3 alarmes, com atalho para
  o que fazer em cada alarme.
- **Quadro de vigilância** «Vigiar | Frequência | Comunicar se» em 64 temas (no telemóvel aparece em cartões), sempre
  «ou conforme prescrição/protocolo».
- **Alertas doença–fármaco** (60): na ficha de cada fármaco («Atenção em doenças») e na Terapêutica de cada tema
  («Fármacos a evitar ou usar com cuidado neste tema»), ligados entre si.
- **Referência principal e data de revisão** em cada tema («Referência: … · Revisto em novembro de 2026»); aparece
  a etiqueta «a rever» 24 meses depois.
- **Nova lista «Deterioração neurológica aguda»** (12 passos por ordem), com acesso direto no Início.

## Versão 31 — 24/11/2026
- Retirada a «Folha de tendência respiratória» das escalas e dos temas (SGB, miastenia, ELA, botulismo, neuropatias). A
  vigilância respiratória mantém-se descrita no texto de cada tema (contagem numa só expiração, CVF, regra 20/30/40).

## Versão 30 — 24/11/2026
Bloco C da avaliação dos agentes médico e de enfermagem.
- **Novo tema «Delirium (estado confusional agudo)»** (Cuidados transversais): sinais de alarme, formas hiper/hipoativa,
  risco, rastreio por turno com o instrumento do hospital e procura de causas, prevenção multicomponente, intervenções,
  fármacos a vigiar, contenção (DGS 021/2011), família e ensino.
- **Alarmes com ação**: 133 sinais de alarme reescritos no formato «sinal → o que fazer já → quem chamar».
- **Vigilância por defeito** (quando não há prescrição): após queda (Segurança), TCE e HSA, com frequência e critério de
  comunicação.
- **Listas de verificação** (nova página no menu e dentro de cada tema): admissão neurológica, antes da trombólise, 24 h após
  trombólise, após trombectomia, crise epilética e estado de mal (0/5/10/20/40 min), colheita de LCR, após punção lombar,
  segurança para RM e alta. Marca-se à cabeceira com a hora de cada ponto (só neste dispositivo), copiar e imprimir.
- **6 temas novos (Patologias A–Z)**: Meningites e encefalites infeciosas; Emergências neurológicas por fármacos;
  Alterações do sódio em Neurologia; Perturbação neurológica funcional e crises funcionais/dissociativas; Dissecção
  arterial cervical (no grupo AVC); Cuidados paliativos em Neurologia — parte clínica (agente médico) e de enfermagem, com
  tabelas «Vigiar | Frequência | Comunicar se». Fichas novas: ciprofloxacina, rifampicina, lítio, butilescopolamina.
- **Escalas interativas novas**: PAINAD (só quando a dor não pode ser avaliada pelas escalas de autoavaliação) e Folha de
  tendência respiratória (SGB, miastenia, ELA), com cálculo de CVF em mL/kg, regra 20/30/40, alarmes e gráfico.
- **Focos de enfermagem (CIPE) e «O que registar»** em todos os temas com cuidados.
- Contagem respiratória corrigida para «cerca de 2 números por segundo, a ritmo de fala rápida» (com 1 por segundo o
  limiar de 20 dava falsos alarmes). Ligação para «Parkinsonismos atípicos» corrigida no tema das doenças do movimento.

## Versão 29 — 24/11/2026
Correções da avaliação dos agentes médico e de enfermagem (blocos A e B).
- **GUSS**: etapa 2 com água espessada **IDDSI nível 4** (extremamente espessa, tipo pudim), e não nível 3.
- **Andexanet alfa**: benefício incerto e risco trombótico; só em situações selecionadas, conforme protocolo (ESO 2025);
  alerta de vigilância de eventos trombóticos após a reversão. No AVC hemorrágico, CCP passa a primeira opção.
- **Sigla «HIC»** usada só para hipertensão intracraniana; hemorragia intracerebral por extenso.
- **Contagem respiratória** igual em todos os temas (miastenia, SGB, neuropatias, ELA, AME, botulismo): numa só expiração,
  cerca de 1 número por segundo; menos de 20 é alarme.
- **TA na hemorragia intracerebral** atualizada (PAS < 140 nas primeiras horas, sem descidas > 70 mmHg; alvo individual nos
  hematomas > 30 mL, PAS > 220 ou cirurgia).
- **Punção lombar**: frequência de vigilância e nova secção «Sinais de alarme após punção lombar» (hematoma espinhal,
  infeção, herniação).
- **Disreflexia autonómica** (Eliminação): sentar só com coluna estável e TA a cada 2–5 min.
- **Domperidona**: risco de prolongamento do QT nos temas Doenças do movimento e DCL e na ficha.
- **Wernicke**: retiradas as doses de tiamina (segundo a prescrição e o protocolo).
- Harmonização: pós-trombólise «nas 24 h» na ficha da alteplase; ficha da tenecteplase com a apresentação de 25 mg e a
  incompatibilidade com soros glicosados; oxigénio na crise «se SpO2 baixa» e chamar o médico aos 5 min nos dois temas de
  epilepsia; antipsicóticos atípicos a evitar também no Parkinson e nos parkinsonismos atípicos; ligação corrigida para
  «Esclerose múltipla, neuromielite ótica e ADEM».
- Terminologia uniformizada: EV (em vez de IV), síndrome neuroléptica maligna, atrofia multissistémica, pós-crítico,
  sudação, hemiparesia, verapamilo, infeciosas.

## Versão 28 — 24/11/2026
- **Sinais de alarme e Patologias A–Z num só sítio.** Comparação: o menu A–Z tinha 40 temas (39 patologias + «Doença
  cerebrovascular (AVC)», que está no grupo AVC) e a página de alarmes mostrava 38, porque «Territórios arteriais e
  síndromes de AVC» não tinha secção de alarme e o tema AVC aparece na Clínica. Acrescentada a secção «Sinais de alarme» aos
  Territórios arteriais (circulação posterior/basilar, cerebelo, edema maligno da ACM, novo défice, aspiração e respiração
  nas lesões do tronco): as 40 patologias A–Z têm agora sinais de alarme.
- A página «Sinais de alarme» deixa de repetir as Patologias A–Z (ficam só no menu, dentro de cada patologia, com a secção
  de alarme sempre em primeiro); uma nota com ligação leva às Patologias A–Z. As «Precauções com fármacos» mantêm-se.

## Versão 27 — 24/11/2026
- **Vasculites do sistema nervoso central** aprofundadas, com os agentes médico e de enfermagem: a secção «Formas a
  conhecer» deu lugar a um **quadro comparativo** das cinco formas (quem e contexto, clínica típica, exames, o que a
  distingue), a um quadro **angeíte primária do SNC vs SVCR** e a uma secção própria para cada forma (arterite de células
  gigantes, angeíte primária, vasculites sistémicas, infeciosas, SVCR). Novas secções «Exames: preparação e cuidados»,
  «Tratamento: o que vigiar» e «Ensino ao doente e à família»; cuidados de enfermagem e sinais de alarme revistos, cada
  alarme com a ação a tomar. Escalas associadas (Glasgow, NIHSS, Morse, Braden, Barthel) e temas relacionados.
- Os quadros comparativos aparecem no telemóvel como cartões (uma forma por cartão, com o nome de cada coluna), sem
  scroll lateral.

## Versão 26 — 24/11/2026
- Novo **Glossário** (menu, logo abaixo das Patologias A–Z): 220 termos de semiologia neurológica e psiquiátrica por
  ordem alfabética, agrupados por letra (fechadas), com índice de letras e filtro. Lista de termos baseada no glossário de
  semiologia fornecido pela equipa, com definições redigidas para a NeuroEnf e completada com termos de semiologia
  neurológica usados na app (anisocoria, hemianopsia, ptose, clónus, freezing…). Revisto pelo agente médico.
- **Termos ligados em toda a app**: nos temas, sinais de alarme, protocolos e fichas de fármacos, cada termo do glossário
  aparece com sublinhado pontilhado; ao tocar abre o significado no glossário (a seta «Voltar» regressa ao mesmo sítio).
  Liga-se a 1.ª ocorrência de cada termo em cada ponto, e não no tema que já trata desse termo.
- A pesquisa também encontra os termos do glossário.
- O Glossário abre logo no filtro, sem texto de introdução; no menu aparece em estilo de índice, como «Patologias A–Z», «Avaliação» e «Clínica».
- Letras do Glossário e do Guia farmacológico A–Z em estilo de índice: letra num círculo, pontos até ao número, linhas mais compactas (sem a grelha de letras repetida no Glossário).
- **Patologias A–Z** com página própria, como o Glossário e o Guia farmacológico: no menu é uma ligação em estilo de índice; a página tem filtro e letras fechadas (círculo, pontos e número), com os grupos (AVC, Demências) e as doenças incluídas por baixo de cada tema. A seta «Voltar» de um tema A–Z regressa a esta página.

## Versão 25 — 23/11/2026
- **Atualização no telemóvel**: a app vai sempre buscar os ficheiros novos ao servidor (sem cópias antigas da cache) e,
  quando há versão nova, recarrega-se sozinha uma vez ao abrir ou ao voltar ao ecrã.
- **Ligações diretas para outras secções**: sempre que o texto sugere ver outro tema ou secção (por exemplo «ver
  «Avaliação da linguagem e comunicação»»), o nome passa a ser um botão que abre logo esse tema ou essa secção.
- **Menos scroll nos temas**: nos temas extensos (53 dos 67) as secções aparecem fechadas, só com o título e o número de
  pontos; toca-se para abrir. Os sinais de alarme mantêm o destaque a vermelho. Botão «Abrir tudo / Fechar tudo».
  Na impressão aparecem todas abertas. Inclui «Territórios arteriais e síndromes de AVC».
- **Guia farmacológico A–Z**: as letras ficam fechadas (abrem com o filtro); na terapêutica de cada tema, os grupos de
  fármacos ficam fechados quando a lista é longa (o primeiro grupo aberto).

## Versão 24 — 23/11/2026
- Novo tema **«Encefalopatia de Wernicke»** nas Patologias A–Z: défice de tiamina, doentes de risco, manifestações e
  critérios de Caine, RM, tiamina EV (doses, administração, relação com a glicose), magnésio, Korsakoff, cuidados de
  enfermagem (identificação do risco na admissão, vigilância neurológica com registo de base, quedas, abstinência com
  CIWA-Ar e sedação, síndrome de realimentação com critérios, deglutição), ensinos e sinais de alarme. Fonte base:
  Giesta Ramos C, Pereira C, Acta Med Port 2006;19:442-5. Revisto pelos agentes médico e de enfermagem.
- Guia farmacológico: fichas da tiamina (administração e alerta de reação alérgica) e do sulfato de magnésio
  (hipomagnesemia) atualizadas.

## Versão 23 — 23/11/2026
- **Seta «Voltar» em todas as páginas** (exceto o início): no telemóvel e tablet fica fixa na barra de topo; no
  computador aparece no início do conteúdo com o nome da página anterior. Volta à página de onde se veio (a mesma do
  botão «retroceder» do telemóvel), na mesma posição de leitura e com os grupos que estavam abertos; se a página foi
  aberta diretamente, vai para a página «mãe» (início, guia farmacológico, tema ou protocolos).
- **Guia farmacológico «Por doença»**: todas as listas (Clínica, Cuidados transversais, Patologias A–Z) por ordem alfabética.

## Versão 22 — 23/11/2026
- Novo tema **«Angiopatia amiloide cerebral»** nas Patologias A–Z: fisiopatologia, genética (APOE, formas hereditárias,
  paramiloidose, forma iatrogénica), manifestações (hemorragia lobar, episódios focais transitórios, siderose, HSA da
  convexidade, declínio cognitivo, inflamação relacionada), critérios de Boston 2.0, decisões terapêuticas
  (TA, antitrombóticos, trombólise, anti-amiloide), cuidados de enfermagem, ensinos e sinais de alarme. Fontes base:
  dissertações UBI 2014 e ICBAS 2023. Revisto pelos agentes médico e de enfermagem.

## Versão 21 — 23/11/2026
- **Pesquisa sempre à mão**: no telemóvel e tablet, a pesquisa fica fixa na barra de topo; ao descer a página reduz-se a
  uma lupa, que volta a abrir o campo (Escape ou sair do campo vazio volta a reduzi-la). No início, quando a faixa sai do
  ecrã, a pesquisa passa para a barra de topo (telemóvel) ou para o menu lateral (computador).
- **Sinais de alarme**: cada tema aparece recolhido, só com o nome e o número de sinais; ao tocar abre a lista, com «Abrir o tema» no fim. O mesmo para as precauções com fármacos.
- **Ordem alfabética** das patologias em todas as listas: Patologias A–Z na página de alarmes e no guia farmacológico, precauções com fármacos, doenças incluídas em cada tema e lista do AVC no acesso rápido.

## Versão 20 — 23/11/2026 (design HealthTech e revisão do AVC)
- **Novo design** ao estilo das apps de saúde atuais: faixa marinho no início com pesquisa em pílula; acesso rápido em
  cartões e mosaicos (AVC em destaque, Sinais de alarme, Escalas, e mosaicos com ícones em chips de cor); barra de
  navegação inferior no telemóvel (Início, Alarmes, Fármacos, Escalas, Menu); cartões com raio 18–20 px e sombras
  suaves; chips para escalas, Terapêutica e «Nesta página»; separadores em pílula. Contraste AA nos dois temas.
- **Grupo AVC revisto** pelos agentes médico (14 correções) e de enfermagem (10 correções): tenecteplase (só a
  apresentação de 25 mg; incompatível com glicose), reversão dos anticoagulantes na 1.ª hora (acenocumarol, edoxabano),
  alvos de TA na HIC, na HSA e após trombectomia, vasos médios na trombectomia, novas secções de perfusão tecidular
  periférica e de segurança no AVC isquémico, registos à chegada da angiografia, introdutor femoral, síndrome
  compartimental no acesso radial, Wallenberg e síndrome de encarceramento, polígono de Willis corrigido.

## Versão 19 — 20/11/2026 (grupo AVC)
- **AVC em destaque no acesso rápido**: uma entrada recolhida que abre a lista do grupo AVC (Via Verde e visão geral,
  AVC isquémico, AVC hemorrágico e HSA, trombectomia, territórios arteriais) e a escala NIHSS. Saiu a entrada «Via Verde AVC».
- Novo grupo **AVC** nas Patologias A–Z, com quatro temas novos:
  - **AVC isquémico**: penumbra, causas (TOAST), trombólise (doses, preparação, vigilância), cuidados de perfusão
    tecidular cerebral (TA, hidratação, posição, O₂, glicemia, temperatura, monitorização), edema e transformação
    hemorrágica, prevenção secundária, sinais de alarme.
  - **AVC hemorrágico e HSA**: causas e localizações, tratamento agudo (TA, reversão da anticoagulação), cuidados de
    enfermagem (hipertensão intracraniana, DVE), HSA (nimodipina, vasospasmo, sódio, hidrocefalia), sinais de alarme.
  - **Trombectomia**: indicações e janelas, preparação, vigilância neurológica e da TA, local de punção e penso,
    perfusão do membro, perdas hemáticas, hemorragia retroperitoneal, acesso radial, contraste, ensinos.
  - **Territórios arteriais e síndromes**: esquemas originais (polígono de Willis, face lateral, face medial, corte
    axial), tabela artéria–território–sinais, hemisfério esquerdo/direito, classificação de Oxford (OCSP), síndromes
    lacunares, circulação posterior e da localização aos cuidados de enfermagem.
- O tema «Doença cerebrovascular (AVC)» ficou como visão geral e Via Verde; a vigilância pós-trombólise e o AVC
  hemorrágico passaram para os temas próprios.
- Novo ficheiro `esquemas.js` (esquemas SVG) e novo campo de secção `esquema`.

## Versão 18 — 19/11/2026 (avaliação da linguagem)
- Novo tema **«Avaliação da linguagem e comunicação»** nos Cuidados de enfermagem transversais: afasia, disartria, apraxia
  da fala; avaliação à cabeceira (fluência, compreensão, nomeação, repetição, leitura e escrita, articulação); erros a
  reconhecer e registar (parafasias fonémicas e semânticas, neologismos, jargão, anomia, perseveração, ecolalia,
  agramatismo); tipos de afasia e de disartria; comunicação com o doente; cuidados de enfermagem (incluindo dor,
  consentimento, campainha, disfagia), ensinos e sinais de alarme. Botões NIHSS e GUSS. Revisto pelos agentes médico e
  de enfermagem.
- Semiologia: a avaliação detalhada da linguagem passou para o tema próprio; fica um rastreio rápido e o «Ver também».
- **Estimulação cerebral profunda (ECP / DBS)** nas Doenças do movimento: alvos, critérios de seleção no Parkinson, teste agudo de levodopa, cuidados perioperatórios de enfermagem (medicação no horário, quedas, feridas, microlesão, programação, humor e risco de suicídio), precauções (bisturi, cardioversão, ECG, desfibrilhação) e ensinos para a alta. A pesquisa por «DBS» passa a encontrá-la. Revisto pelos agentes médico e de enfermagem.
- Terminologia: «Demência por corpos de Lewy» (em vez de «com») em toda a app.

## Versão 17 — 19/11/2026
- Menu lateral: as **Patologias A–Z** ficam fechadas; a lista só aparece quando se toca no título da secção.
- Acesso rápido: retirado o subtítulo «Cap. 20» das Urgências neurológicas.
- Início: a lista das Patologias A–Z deixou de aparecer no início (fica só no menu lateral), para não repetir a informação.
- Acesso rápido: as três escalas (Glasgow, NIHSS, Morse) passaram a uma só entrada, «Escalas e avaliação», que ao tocar mostra todas as escalas disponíveis.
- Para não repetir informação: os **Cuidados de enfermagem transversais** ficam só no início, e a **Clínica neurológica** fica só no menu lateral.
- Retiradas todas as referências a **páginas e capítulos** do livro (rodapés dos temas, nota do início, títulos dos exames complementares, subtítulos «Cap. N» nas listas e «Capítulo N» no topo dos temas, que passam a indicar a secção da app).

## Versão 16 — 19/11/2026
- Botão **«Voltar ao topo»** no fundo de todas as páginas (desliza suavemente; respeita «reduzir movimento»; não aparece na impressão).
- Epilepsia: retirada a secção de radioproteção do SPECT.

## Versão 15 — 19/11/2026 (novo design e SPECT na epilepsia)
- **Novo design** a condizer com o logótipo: azul-marinho e ciano em vez de creme e verde-petróleo, nos temas claro e
  escuro; nome «Neuro**Enf**» com «Enf» em ciano; faixa azul-marinho no início. Contrastes verificados (WCAG AA).
- **Epilepsia**: novas secções «Epilepsia refratária: avaliação pré-cirúrgica» e «SPECT ictal: procedimento»,
  com a nota de que não dispensa o protocolo institucional; ensino ao doente e à família sobre
  a avaliação pré-cirúrgica. Fonte base: epilepsia.pt; revisto pelo agente médico (diretrizes EANM 2024).
- As secções podem ter um aviso destacado no início (campo `aviso`).

## Versão 14 — 19/11/2026 (patologias A–Z mais completas, grupos e novo logótipo)
- A secção **Patologias específicas (A–Z)** passa a aparecer em primeiro lugar no início e no menu, por ordem alfabética.
- **Grupos e subgrupos**: ao tocar num grupo, a lista abre e mostra as doenças que inclui. Novo grupo **Demências**
  (Doença de Alzheimer, Demência vascular, Demência por corpos de Lewy), cada uma com página própria. Os temas com várias
  doenças (ex.: Parkinsonismos atípicos, Ataxias, DCJ, Tumores, Vasculites, Mielopatias, Infeções no imunodeprimido,
  Encefalites autoimunes, Doenças autoimunes) mostram as doenças incluídas, com ligação direta à secção ou ao tema próprio.
- **9 doenças novas** na secção A–Z, com o essencial, manifestações, diagnóstico, tratamento, precauções, cuidados de
  enfermagem, ensinos e sinais de alarme, além de terapêutica, escalas, marchas e «Ver também»: Doença de Alzheimer,
  Demência vascular, DCL, Epilepsia, Doença de Parkinson, Esclerose múltipla, Neuromielite ótica, Miastenia gravis e
  Síndrome de Guillain-Barré. Revistas pelos agentes médico e de enfermagem.
- Novo logótipo (cérebro com estetoscópio, fornecido pela autora) nos ícones da app, no favicon e no cabeçalho.

## Versão 13 — 19/11/2026
- Retirada a escala 4AT (não é usada na prática diária de enfermagem do serviço). Na Semiologia e nas
  Demências, o rastreio passou a vigilância de sinais de delirium com comunicação ao médico. No Acesso rápido, a 4AT
  foi substituída pela Escala de Morse.

## Versão 12 — 18/11/2026 (regras dos protocolos)
- «Protocolos do serviço» passa a mostrar as regras de entrada: só protocolos aprovados e autorizados pela instituição;
  ficha de bolso validada pelo responsável; ligação ao documento oficial, que prevalece; data de revisão com aviso
  automático «A rever»; propostas dos colegas só publicadas após validação.
- `protocolos.js` com os novos campos (código, aprovação, revisão, responsável, validado por, fonte) e contacto opcional
  para «Propor um protocolo ou uma correção».

## Versão 11 — 18/11/2026 (GUSS interativa)
- Nova escala **GUSS** (rastreio da disfagia), por etapas: teste indireto → semissólido → líquido → sólido. Cada etapa só abre
  com 5 pontos na anterior; com menos, a app indica PARAR, bloqueia as seguintes e dá a recomendação para o total (0–20).
- Na Disfagia, a tabela resumida da GUSS foi substituída pela escala para avaliar ali mesmo («GUSS — avaliar agora»).
  Também está em Escalas e avaliação e tem botão no AVC e na ELA. «Copiar resultado» dá o texto para o registo.

## Versão 10 — 18/11/2026 (protocolos do serviço)
- Nova área **«Protocolos do serviço»** (menu e Acesso rápido), marcada «Em construção». Fica pronta a receber os protocolos
  aprovados no Serviço de Neurologia, em `protocolos.js` (modelo no próprio ficheiro), com versão, data e impressão.

## Versão 9 — 18/11/2026 (marchas animadas)
- Novo ficheiro `marchas.js`: animações esquemáticas originais de 10 marchas (normal, parkinsónica, atáxica cerebelosa,
  atáxica sensitiva, apráxica, hemiparética, espástica em tesoura, steppage, miopática e coreica), vistas de lado e de frente,
  com «O que observar», «Onde surge» e «Cuidados de enfermagem».
- Cada marcha aparece dentro das doenças em que surge (ex.: parkinsónica em Doenças do movimento e Parkinsonismos atípicos,
  apráxica na Hidrocefalia de pressão normal) e todas juntas na Semiologia, para comparar. «Ver também» liga às outras doenças.
- Botões «Pausar» e «Lento»; com «reduzir movimento» ativo no telemóvel, as animações começam paradas.

## Versão 8 — 18/11/2026 (ligação direta aos fármacos)
- Cada fármaco tem agora o botão **«Ver ficha no Índice Nacional Terapêutico»** (indice.eu), que abre logo a ficha da DCI,
  sem copiar nem colar. As 184 ligações foram verificadas uma a uma (182 fichas diretas; glicose e cianocobalamina abrem a pesquisa).
- O botão «Abrir no INFOMED (INFARMED)» mantém-se para a informação oficial (RCM). Não é possível colar automaticamente no INFOMED:
  os browsers impedem um site de escrever noutro, e o INFOMED não aceita a pesquisa no endereço (testado). A instrução passou a
  dizer: tocar na caixa de pesquisa, «Colar» e escolher a DCI na lista.
- App instalável: identificador no manifesto (`id`); publicada em https://mivieira86-boop.github.io/neuroenf/ com QR code.

## Versão 7 — 17/11/2026 (guia farmacológico, app instalável, assinatura)
- **Guia farmacológico** (`farmacos.js`): 184 fármacos em 43 temas, por doença e de A a Z, com classe, cuidados de enfermagem,
  alertas de segurança e etiqueta «Alto risco» (24, segundo a lista ISMP / Norma DGS 014/2015). Cada tema com terapêutica tem
  o botão «Terapêutica»; a pesquisa geral encontra fármacos.
- Ligação ao INFARMED: o INFOMED não permite ligações diretas por medicamento (pesquisa só por formulário) e o Prontuário
  Terapêutico online foi desativado. O botão «Abrir no INFOMED» abre a base de dados e copia a DCI para colar na pesquisa.
- Revisão médica do guia (21 pontos), entre eles: não usar flumazenilo após benzodiazepinas dadas no estado de mal; corticoides
  não indicados no Guillain-Barré; apomorfina contraindicada com ondansetrom; nimodipina IV sem PVC; fosfenitoína não autorizada
  em Portugal; carbapenemos e valproato; insulina e potássio concentrado acrescentados como alto risco.
- **App instalável (PWA)**: manifesto, ícones, funcionamento sem rede (`sw.js`) e aviso «Instalar» (`instalar.js`).
- **Assinatura** «© 2026 Maria Isabel Pereira» no fim de todas as páginas.

## Versão 6 — 17/11/2026 (MOGAD e neurossarcoidose)
- Nova secção «Doença associada a anticorpos anti-MOG (MOGAD)» no tema «Esclerose múltipla, neuromielite ótica e ADEM»:
  apresentações (nevrite ótica, mielite do cone, encefalite cortical), evolução, diagnóstico (critérios 2023), tratamento e enfermagem.
- Novo tema «Neurossarcoidose» em «Patologias específicas (A–Z)»: manifestações, diagnóstico (consenso 2018), tratamento,
  cuidados (diabetes insípida, desmopressina, insuficiência suprarrenal, infliximab) e sinais de alarme.
- A tabela de «Doenças autoimunes e o sistema nervoso» passa a remeter para estes conteúdos.
- Revisão médica (9 melhorias): contraindicações do infliximab; desmopressina e hiponatremia; fármacos da EM ineficazes na MOGAD;
  tratamento precoce das recaídas; biópsia provável vs definitiva; títulos baixos de anti-MOG.

## Versão 5 — 17/11/2026 (visual do HospitalCozy, doenças do movimento e doenças autoimunes)
**Visual (agentes de design e de usabilidade)**
- Identidade do HospitalCozy: letra Inter local (`fonts/`), fundo creme, verde-petróleo, ícones de linha (sem emojis), menu lateral
  com etiquetas em maiúsculas pequenas e item ativo em pílula; modo escuro automático.
- Avaliação de usabilidade (agente «usabilidade», adaptado do HospitalCozy) e correções: sinais de alarme em 1.º lugar em cada tema;
  menu por partes que abrem e fecham, sem ícones repetidos; botões diretos do tema para as escalas (ex.: AVC → NIHSS, Glasgow, mRS);
  página «Sinais de alarme» com índice e nome do tema em destaque; precauções com fármacos a âmbar (não como alarme);
  pesquisa com atalhos para as secções; acessibilidade (foco preso no menu do telemóvel, alvos de 44 px, contraste dos rádios).

**Conteúdo**
- «Doenças do movimento» alargado de 4 para 15 secções (base: página do Hospital da Luz): classificação, parkinsonismos atípicos e
  secundários, tremores, distonias (cervical, blefaroespasmo, espasmo hemifacial, distonias de tarefa), toxina botulínica, coreias,
  mioclonias, tiques e Tourette, pernas inquietas, estimulação cerebral profunda, doenças do movimento funcionais, sinais de alarme.
- Novo tema «Doenças autoimunes e o sistema nervoso» (base: página da CUF), com tabela de 15 doenças e cuidados com tratamentos
  imunológicos (corticoides, imunoglobulina, plasmaférese, anticorpos monoclonais, inibidores do complemento, imunossupressores).
- Revisão médica dos dois temas (16 correções), entre elas: diatermia absolutamente contraindicada com estimulação cerebral profunda;
  vacina do meningococo ≥ 2 semanas antes dos inibidores do complemento (antibiótico só como ponte); metotrexato 1 vez por semana;
  IECA e plasmaférese; sinais tardios após imunoglobulina; distonia aguda — antídoto e não repetir o fármaco; mioclonias subtis e
  estado de mal não convulsivo.
- Grafia: «plasmaférese» e «assética» uniformizadas.

## Versão 4 — 17/11/2026 (mais 4 patologias)
- Novos temas em «Patologias específicas (A–Z)»: **Atrofia muscular espinhal (AME) no adulto**, **Botulismo**,
  **Encefalopatia hepática** e **Vasculites do SNC** (22 patologias; 49 temas no total).
- Revisão médica destes 4 temas (16 correções), entre elas: na suspeita de arterite de células gigantes, corticoide imediato
  mesmo sem sintomas visuais; no botulismo, só o soro tem de ser colhido antes da antitoxina — não a atrasar; antitoxina equina
  e doença do soro (10–21 dias); nusinersen com dois regimes na UE desde 2026; terapia génica intratecal (onasemnogene)
  aprovada na UE em 2026 para ≥ 2 anos, incluindo adultos; SVCR — corticoides podem agravar; tocilizumab mascara a febre;
  lactulose por sonda/enema nos graus III–IV; colheita de amónia; separação «mínima» vs «grau I» na escala de West Haven.

## Versão 3 — 17/11/2026 (patologias específicas e pesquisa)
- **Nova parte «Patologias específicas (A–Z)»** com 18 temas: ataxias e doença de Machado-Joseph; distrofia miotónica tipo 1;
  doença de Creutzfeldt-Jakob (DCJ, vDCJ) e doenças priónicas (com controlo de infeção); doença de Huntington;
  doença de Lyme (neuroborreliose); encefalites autoimunes; ELA e doença do neurónio motor; hidrocefalia de pressão normal;
  hipertensão intracraniana idiopática; infeções do SNC no imunodeprimido (VIH, LMP) e neurossífilis; lesão medular e mielopatias;
  nevralgia do trigémio; paralisia facial periférica (Bell, Ramsay Hunt); paramiloidose (PAF/ATTRv); parkinsonismos atípicos
  (PSP, AMS, DCB); PRES; trombose venosa cerebral; tumores do SNC (inclui cuidados após craniotomia).
- Cada tema: o essencial, diagnóstico e tratamento (visão geral), cuidados de enfermagem e sinais de alarme.
- Revisão médica destes 18 temas (21 correções), entre elas: precauções de via aérea se suspeita de tuberculose no imunodeprimido;
  abcesso epidural sem corticoides por rotina; atuação na disreflexia autonómica; classificação de tecidos de risco na DCJ;
  intolerância aos antipsicóticos na encefalite anti-NMDA; suplemento de vitamina A com silenciadores génicos (PAF);
  só a neuroborreliose de Lyme é de declaração obrigatória (Despacho n.º 1150/2021); confirmar com o médico antes do 1.º corticoide
  se suspeita de linfoma; antídoto na toxicidade do magnésio.
- **Pesquisa:** com 2–3 letras (ELA, AVC, TCE, EM) procura a palavra inteira; resultados ordenados (título primeiro).

## Versão 2.1 — 17/11/2026 (português europeu)
- Títulos herdados do livro (edição brasileira) adaptados à terminologia portuguesa:
  «Propedêutica neurológica» → «Avaliação e diagnóstico neurológico»; «Distúrbios do movimento» → «Doenças do movimento»;
  «Distúrbios do sono» → «Perturbações do sono»; «Eletroneuromiografia (ENMG)» → «Eletromiografia (EMG) e estudos de condução nervosa»;
  «Coma e estados alterados de consciência» → «Coma e alterações do estado de consciência»;
  «topografia lesional» → «localização da lesão»; «Fisiopatologia da dor» → «Dor — fisiopatologia e avaliação».
- Grafia do Acordo Ortográfico em Portugal: infeciosas, disseção, cranioencefálico (TC-CE), parésia, hálux.
- «salino hipertónico» → «soro salino hipertónico».
- Restante texto e interface verificados (doente, equipa, registo, internamento, défice, vómitos, contactar, telemóvel, sanita, duche, arrastadeira, algaliação, terapia da fala…).

## Versão 2 — 17/11/2026 (revisão pelos agentes de design, médico e de enfermagem)

> Todas as alterações clínicas abaixo foram propostas por agentes de IA com base em guidelines e normas
> (fontes indicadas). **Precisam de validação por um enfermeiro/médico do serviço antes de uso real**,
> sobretudo alvos tensionais, esquemas de vigilância e pontos de corte das escalas.

### Design (index.html, estilos.css, app.js)
- Modo escuro automático; contraste AA verificado; alvos de toque ≥ 44 px; foco visível; navegação por teclado.
- Caixas de sinais de alarme muito mais evidentes; botão «⚠ Sinais de alarme» e índice «Nesta página» em cada tema.
- Nova página «Todos os sinais de alarme» (#alarmes).
- Escalas: ✓ nos itens respondidos, «Faltam N itens ↓», botão **Copiar resultado** para colar no registo.
- Pesquisa também nas escalas, com nº de resultados e salto direto para a secção.
- Botão «Imprimir este tema» e versão de impressão limpa.

### Revisão médica (conteudo.js)
**Crítico**
- Coma / Doenças sistémicas: a tiamina já não pode atrasar a correção de hipoglicemia (antes: «tiamina antes da glicose»).
- Parkinson: acrescentados os antipsicóticos atípicos (risperidona, olanzapina) aos fármacos a evitar; alternativas habituais (quetiapina/clozapina, domperidona).
- AVC — alarme pós-trombólise: tenecteplase é bólus único; comunicar qualquer agravamento (não esperar NIHSS ≥ 4).

**Importante**
- AVC: trombólise com alteplase ou tenecteplase; janela 4,5 h e 4,5–9 h/ao acordar só com imagem avançada; TA < 185/110 antes.
- AVC: sem trombólise não baixar TA por rotina (> 220/120); após trombectomia não descer PAS < 140.
- AVC: sem antiagregantes/anticoagulantes nas 24 h após trombólise sem indicação.
- Hemorragia intracerebral: alvo PAS ≈ 140, evitar < 130 e oscilações.
- HSA: euvolemia, sem restrição hídrica para a hiponatremia.
- Estado de mal: tempos ILAE (5 min / 10 min focal) e etapas 0–5 / 5–20 / 20–40 min.
- Hiponatremia: limites 10 mmol/L nas 1.as 24 h e 8 mmol/L nas seguintes; doentes de alto risco; diurese súbita.
- Guillain-Barré: regra 20/30/40.
- Miastenia: lista de fármacos alargada; agravamento inicial com corticoides.
- Meningite: antibiótico na 1.ª hora; dexametasona antes/com a 1.ª dose.
- HIC: evitar soros hipotónicos; vigilância da osmoterapia.
- NIHSS: regras oficiais de pontuação na nota; item 7 com NT; redação dos itens 4, 5, 6.

**Menor / acréscimos**
- Trombectomia (janelas), LCR (pressão de abertura, razão de glicose), 4AT item 4, Rankin 2, Glasgow (NT), arterite de células gigantes, AIT, morte cerebral.

### Revisão de enfermagem (conteudo.js)
- **Nova parte «Cuidados de enfermagem transversais»** com 4 temas: Disfagia e alimentação segura (inclui resumo GUSS e IDDSI); Segurança: quedas, úlceras por pressão e contenção; Eliminação vesical e intestinal; ELA e doente neuromuscular (VNI, traqueostomia, decisões antecipadas).
- **Novas escalas:** Braden, Morse, Barthel (confirmar versão e pontos de corte usados no hospital; Braden tem direitos de autor — confirmar autorização institucional).
- Semiologia: nova secção «Avaliação inicial de enfermagem na admissão»; nova disfagia nos alarmes.
- AVC: rastreio de disfagia detalhado; prevenção de complicações (meias de compressão não recomendadas, algaliação); afasia; humor; nova secção «Preparação para a alta e ensinos».
- Demências (PAINAD, Orientação DGS 021/2011), Dor (frequência de avaliação, PAINAD), Miastenia (vigilância seriada, alarme de crise), Parkinson (horários na admissão, perfusões contínuas), Epilepsia (medicação de resgate, diário, nada por boca pós-ictal), EEG (redução de antiepiléticos), Punção lombar (repouso não previne cefaleia), Guillain-Barré (contagem numa expiração), Coma (posição da sonda), EM (fadiga).

## Versão 1 — 17/11/2026
- Protótipo inicial: 23 temas (Cap. 1–23, adulto), escalas Glasgow, NIHSS, 4AT, Rankin, MRC.
