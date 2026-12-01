# NeuroEnf — Guia de Enfermagem em Neurologia (adulto)

Abrir no VS Code: File → Open Folder… → escolher a pasta `neuroenf`.
Para ver a app: botão direito em `index.html` → «Open with Live Server» (extensão Live Server),
ou duplo clique no `index.html` no Explorador do Windows.

## Ficheiros
- `index.html` — estrutura da página
- `estilos.css` — aspeto visual, igual ao do HospitalCozy (inclui modo escuro e impressão)
- `fonts/` — letra Inter (licença SIL OFL, em `Inter-LICENSE.txt`); tem de ficar sempre ao lado do `index.html`
- `conteudo.js` — TODO o conteúdo clínico (PARTES, TEMAS, ESCALAS, MRC). É aqui que se acrescenta ou corrige texto.
- `farmacos.js` — guia farmacológico (FARMACOS e TERAPEUTICA por tema)
- `guidelines.json` — lista de guidelines (a app vai buscá-la sempre que tem rede); `guidelines.js` é a cópia de base para funcionar sem rede (gerada a partir do JSON: `const GUIDELINES_BASE = …`). Cada item: `grupo`, `ambito` (nacional/internacional), `entidade`, `titulo`, `ano`, `url`, `temas` (ids), `nota` e, se for novo, `novo` (data AAAA-MM-DD). Ao mudar a lista, atualizar `atualizado`.
- `marchas.js` — marchas: textos (MARCHAS), em que temas aparecem (MARCHAS_DO_TEMA) e o motor das animações (NeuroMarcha)
- `glossario.js`, `listas.js`, `cipe.js` — glossário, listas de verificação e focos CIPE
- `estrutura.js` — «Em 30 segundos», quadros de vigilância, alertas doença–fármaco e referências por tema
- `imagens/` — diagrama IDDSI (CC BY-SA 4.0, © IDDSI; não modificar, manter a atribuição)
- `app.js` — navegação, pesquisa, índice dos temas, página de alarmes, escalas e guia farmacológico
- `separadores.js` — separadores do caderno (áreas, ordem, cores e temas de cada área; Cérebro; índices)
- `cerebro.js`, `cerebro.css`, `cerebro-dados.js` — cérebro interativo (desenho SVG original e texto clínico de cada região)
- `caderno.css`, `ui-pantone.css` — aspeto de caderno com separadores de pasta e cores do logótipo (beringela, verde-água, vermelho de emergência), carregados depois de `estilos.css`
- `manifest.webmanifest`, `sw.js`, `instalar.js`, `instalar.css`, `icons/` — app instalável no telemóvel (PWA) e funcionamento sem rede
- `ALTERACOES.md` — registo do que mudou em cada versão (para revisão clínica)
- `agentes/` — definições dos agentes de design, usabilidade, médico e enfermagem

## Acrescentar um tema
Em `conteudo.js`, copiar um bloco `{ id: ..., cap: ..., ... }` dentro de `TEMAS` e alterar.
- Temas do livro: `cap` preenchido (`pags` fica só como referência interna e não é mostrado), `parte: "p1"` ou `"p2"`.
- Temas de enfermagem transversais: `cap: null`, `pags: null`, `parte: "p3"`; patologias específicas: `parte: "p4"` (por ordem alfabética).
Uma secção pode ter `alarme: true` (vermelho) ou `tipo: "precaucao"` (âmbar).
Cada secção pode ter `itens` (lista), `tabela` (`cab`, `lin`, `nota`) e `alarme: true` (caixa vermelha).

## Acrescentar uma escala
Em `ESCALAS`: `{ id, nome, descricao, itens: [{ nome, opcoes: [[pontos, "texto"], ...] }], interpretar: t => ["ligeiro"|"moderado"|"grave", "texto"], nota }`.
Uma opção cujo texto começa por «NT» conta como «não testável».

## Publicar uma nova versão (GitHub Pages)
1. Alterar os ficheiros.
2. Em `sw.js`, aumentar `VERSAO` (ex.: `neuroenf-v7` → `neuroenf-v8`) — sem isto, os telemóveis continuam com a versão guardada.
3. Enviar para o repositório `neuroenf` (commit e push); o GitHub Pages atualiza em 1–2 minutos.

## Secção A–Z: grupos, subgrupos e «Ver também»
- Grupo de doenças com página própria cada uma: acrescentar a `GRUPOS_AZ` (conteudo.js) e pôr `grupo: "<id do grupo>"` nos temas.
- Tema com várias doenças descritas na mesma página: campo `subtemas: [{ nome, procura }]` (texto a procurar nas secções) ou
  `{ nome, tema }` (ligação a outro tema).
- `relacionados: ["id", …]` mostra «Ver também» no fim do tema.

## Acrescentar um fármaco
Em `farmacos.js`, acrescentar um objeto a `FARMACOS` (`id`, `dci`, `classe`, `notas`, opcional `alto: true` e `alerta`) e
referir o `id` num grupo de `TERAPEUTICA` do tema certo.
A ligação ao Índice Nacional Terapêutico é feita a partir da DCI (sem acentos, com hífenes); se a ficha tiver outro
endereço em indice.eu, acrescentar a exceção em `INDICE_EXCECOES` (app.js).

## Terminologia (português europeu)
Escrever sempre em português de Portugal (Acordo Ortográfico em vigor em Portugal). Exemplos:
doente (não «paciente»), equipa, registo, internamento, UCI, défice, vómitos, enfarte, fibrilhação auricular, tensão arterial (TA),
parésia/hemiparésia, hálux, contactar, facto, infeção/infecioso, deteção, aspeto, colheita, penso, algália/algaliação,
arrastadeira, urinol, sanita, duche, palhinha, terapia da fala, perturbação (não «transtorno»/«distúrbio»), telemóvel, ecrã,
ficheiro, guardar, utilizador; construções «está a fazer» (não «está fazendo»); sem «você».

## Agentes
Os ficheiros em `agentes/` descrevem quatro agentes: design (aplica alterações visuais), usabilidade (avalia e propõe; adaptado do HospitalCozy), médico e enfermagem (revisão do conteúdo).
Se usar a extensão do Claude Code no VS Code, mova-os para `.claude/agents/` para os poder chamar diretamente.

Conteúdo escrito de raiz para a equipa de enfermagem. Os temas clínicos seguem a organização dos capítulos 1–23 de
«A Neurologia que Todo Médico Deve Saber» (Nitrini & Bacheschi), sem reproduzir o texto do livro.
Não substitui protocolos institucionais nem a prescrição médica.

## Esquemas anatómicos
`esquemas.js` define `ESQUEMAS` (SVG originais com título e legenda). Numa secção de tema, `{ t: "…", esquema: "lateral" }` mostra o esquema; as cores dos territórios estão em `estilos.css` (`--c-aca`, `--c-acm`, `--c-acp`, `--c-vb`, `--c-prof`).

`glossario.js` define `GLOSSARIO`: cada termo tem `t` (termo), `d` (definição) e, opcionalmente, `v` (outras formas a ligar no texto), `ligar: false` (não criar ligações automáticas) e `nao` (texto que, logo a seguir, impede a ligação). A app liga automaticamente a 1.ª ocorrência de cada termo em cada parágrafo/ponto ao glossário (`#glossario-<id>`).

`listas.js` define `LISTAS` (listas de verificação: `id`, `titulo`, `tema`, `itens`); cada lista aparece na página «Listas de verificação» e no fim do tema indicado. `cipe.js` define `CIPE[id-do-tema] = { focos, registar }`, mostrado no fim de cada tema. `estrutura.js` define a camada transversal: `TRINTA[id] = { prioridades, alarmes }` («Em 30 segundos»), `VIGILANCIA[id]` (linhas [vigiar, frequência, comunicar se]; só usado se o tema não tiver já uma secção «Vigilância: o que…»), `ALERTAS_FD` (`{ temas, farmacos, texto }`), `REFERENCIAS[id]` e `REVISAO_CONTEUDO` (data da revisão; um tema pode ter `revisto` próprio).
