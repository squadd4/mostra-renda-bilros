/* =====================================================================
   CONTEÚDO EDITÁVEL DO SITE  ·  EDITABLE SITE CONTENT
   ---------------------------------------------------------------------
   Quase tudo o que o visitante lê vem deste ficheiro, nas duas línguas.
   Cada texto pode ser:
     - um texto simples, igual em português e inglês: "Peniche"
     - um par de línguas: { pt: "Programa", en: "Programme" }

   Regras:
   - Um valor entre [PARÊNTESES RETOS] é um campo por confirmar.
     O site mostra-o a amarelo para não passar por dado real.
   - Deixe "" (vazio) nas ligações que ainda não existem.
     Os botões correspondentes ficam escondidos.
   - "provisorio: true" mostra a etiqueta "Exemplo provisório".
   - Nas EDIÇÕES ANTERIORES, só entram dados confirmados numa fonte,
     sempre com a ligação para essa fonte.
   ===================================================================== */

const EVENTO = {
  nome: { pt: "Mostra Internacional de Renda de Bilros", en: "International Bobbin Lace Show" },
  frase: {
    pt: "Fio a fio, a renda de bilros sai da almofada e sobe à passerelle.",
    en: "Thread by thread, bobbin lace leaves the pillow and takes to the runway."
  },
  edicao: { pt: "[PRÓXIMA EDIÇÃO]", en: "[NEXT EDITION]" },
  datas: { pt: "[DATA DA EDIÇÃO]", en: "[EDITION DATES]" },

  /* Data de início no formato AAAA-MM-DD. Quando for preenchida,
     a página inicial mostra uma contagem decrescente. */
  dataInicio: "",

  local: { pt: "[LOCAL]", en: "[VENUE]" },
  morada: { pt: "[MORADA COMPLETA]", en: "[FULL ADDRESS]" },
  /* Todas as edições documentadas decorreram em Peniche. Confirmar para a próxima. */
  cidade: "Peniche",
  entrada: { pt: "[CONDIÇÕES DE ENTRADA]", en: "[ADMISSION]" },
  horario: { pt: "[HORÁRIO GERAL]", en: "[OPENING HOURS]" },
  organizacao: { pt: "[ENTIDADE ORGANIZADORA]", en: "[ORGANISER]" },

  /* Só preencher quando a localização da edição estiver confirmada. */
  googleMapsUrl: "",

  /* Bilhetes ou inscrições: preencher apenas se existirem. */
  bilhetesUrl: "",
  inscricoesUrl: "",

  contactos: {
    email: "",
    telefone: "",
    morada: "",
    site: ""
  },

  /* Redes sociais oficiais. Só contas confirmadas.
     Exemplo: { nome: "Instagram", url: "https://instagram.com/..." } */
  redes: []
};

/* ---------------------------------------------------------------------
   PROGRAMA DA PRÓXIMA EDIÇÃO  ·  NEXT EDITION PROGRAMME
   Todas as atividades abaixo são EXEMPLOS PROVISÓRIOS.
   --------------------------------------------------------------------- */

const TIPOS = {
  demonstracao: { pt: "Demonstração", en: "Demonstration" },
  exposicao: { pt: "Exposição", en: "Exhibition" },
  desfile: { pt: "Desfile", en: "Fashion show" },
  oficina: { pt: "Oficina", en: "Workshop" },
  encontro: { pt: "Encontro", en: "Talk" },
  momento: { pt: "Momento da Mostra", en: "Show moment" }
};

const DIAS = [
  { id: "dia1", nome: { pt: "Dia 1", en: "Day 1" }, data: { pt: "[DATA DO DIA 1]", en: "[DAY 1 DATE]" } },
  { id: "dia2", nome: { pt: "Dia 2", en: "Day 2" }, data: { pt: "[DATA DO DIA 2]", en: "[DAY 2 DATE]" } },
  { id: "dia3", nome: { pt: "Dia 3", en: "Day 3" }, data: { pt: "[DATA DO DIA 3]", en: "[DAY 3 DATE]" } }
];

const HORA = { pt: "[HORA]", en: "[TIME]" };
const ESPACO = { pt: "[ESPAÇO]", en: "[VENUE]" };
const A_CONFIRMAR = { pt: "[A CONFIRMAR]", en: "[TO BE CONFIRMED]" };

const ATIVIDADES = [
  {
    id: "abertura", dia: "dia1", hora: HORA, tipo: "momento", espaco: ESPACO, inscricao: A_CONFIRMAR,
    titulo: { pt: "Abertura da Mostra", en: "Opening of the Show" },
    resumo: { pt: "Sessão de abertura e primeira visita aos espaços da Mostra.", en: "Opening session and first walk through the Show." },
    descricao: { pt: "Espaço reservado para a descrição da sessão de abertura.", en: "Placeholder for the opening session description." },
    publico: { pt: "Público em geral", en: "General public" },
    destaque: false, provisorio: true
  },
  {
    id: "exposicao", dia: "dia1", hora: HORA, tipo: "exposicao", espaco: ESPACO, inscricao: A_CONFIRMAR,
    titulo: { pt: "Exposição de rendas de vários países", en: "Lace from many countries" },
    resumo: { pt: "Peças das comitivas participantes, lado a lado.", en: "Pieces by the visiting delegations, side by side." },
    descricao: { pt: "Espaço reservado: países e participantes confirmados, número de peças e horário de visita.", en: "Placeholder: confirmed countries and participants, number of pieces and opening hours." },
    publico: { pt: "Público em geral", en: "General public" },
    destaque: false, provisorio: true
  },
  {
    id: "renda-ao-vivo", dia: "dia1", hora: HORA, tipo: "demonstracao", espaco: ESPACO, inscricao: A_CONFIRMAR,
    titulo: { pt: "Renda ao vivo: almofada, pique e bilros", en: "Live lace: pillow, pricking and bobbins" },
    resumo: { pt: "Rendilheiras trabalham à vista do público e explicam cada gesto.", en: "Lacemakers work in front of visitors and explain every move." },
    descricao: { pt: "Espaço reservado. Sugestão: mostrar como o pique guia os alfinetes e como os bilros cruzam e torcem os fios.", en: "Placeholder. Suggestion: show how the pricking guides the pins and how bobbins cross and twist the threads." },
    publico: { pt: "Público em geral, incluindo famílias", en: "General public, including families" },
    destaque: true, provisorio: true
  },
  {
    id: "rendas-na-moda", dia: "dia2", hora: HORA, tipo: "desfile", espaco: ESPACO, inscricao: A_CONFIRMAR,
    titulo: { pt: "Desfile Rendas na Moda", en: "“Rendas na Moda” fashion show" },
    resumo: { pt: "Criações nacionais e internacionais com renda de bilros na passerelle.", en: "National and international designs with bobbin lace on the runway." },
    descricao: { pt: "Espaço reservado: criadores, escolas e comitivas participantes, número de coordenados e local do desfile.", en: "Placeholder: designers, schools and delegations taking part, number of looks and runway venue." },
    publico: { pt: "Público em geral", en: "General public" },
    destaque: true, provisorio: true
  },
  {
    id: "oficina-iniciacao", dia: "dia2", hora: HORA, tipo: "oficina", espaco: ESPACO, inscricao: A_CONFIRMAR,
    titulo: { pt: "Oficina de iniciação à renda de bilros", en: "Beginners’ bobbin lace workshop" },
    resumo: { pt: "Primeiros pontos com bilros, orientados por uma rendilheira.", en: "First stitches with bobbins, guided by a lacemaker." },
    descricao: { pt: "Espaço reservado: duração, lugares, idade mínima, materiais e inscrição.", en: "Placeholder: duration, places, minimum age, materials and booking." },
    publico: { pt: "Adultos e jovens, sem experiência", en: "Adults and teenagers, no experience needed" },
    destaque: true, provisorio: true
  },
  {
    id: "conversa", dia: "dia2", hora: HORA, tipo: "encontro", espaco: ESPACO, inscricao: A_CONFIRMAR,
    titulo: { pt: "Conversa com rendilheiras de várias gerações", en: "Lacemakers across generations: a talk" },
    resumo: { pt: "Como se aprende, ensina e preserva este saber.", en: "How this craft is learned, taught and kept alive." },
    descricao: { pt: "Espaço reservado para a descrição do encontro e dos participantes.", en: "Placeholder for the talk and its speakers." },
    publico: { pt: "Público em geral e entusiastas", en: "General public and enthusiasts" },
    destaque: false, provisorio: true
  },
  {
    id: "enlaces", dia: "dia3", hora: HORA, tipo: "desfile", espaco: ESPACO, inscricao: A_CONFIRMAR,
    titulo: { pt: "Desfile enLACEs", en: "“enLACEs” fashion show" },
    resumo: { pt: "Criações locais com aplicação de renda de bilros de Peniche.", en: "Local designs featuring Peniche bobbin lace." },
    descricao: { pt: "Espaço reservado: participantes, peças e local.", en: "Placeholder: participants, pieces and venue." },
    publico: { pt: "Público em geral", en: "General public" },
    destaque: false, provisorio: true
  },
  {
    id: "oficina-familias", dia: "dia3", hora: HORA, tipo: "oficina", espaco: ESPACO, inscricao: A_CONFIRMAR,
    titulo: { pt: "Oficina para famílias: entrelaçar fios", en: "Family workshop: weaving threads" },
    resumo: { pt: "Atividade simples para crianças e adultos fazerem juntos.", en: "A simple activity for children and adults together." },
    descricao: { pt: "Espaço reservado: idades, duração, lugares e inscrição.", en: "Placeholder: ages, duration, places and booking." },
    publico: { pt: "Famílias com crianças", en: "Families with children" },
    destaque: false, provisorio: true
  },
  {
    id: "dia-rendilheira", dia: "dia3", hora: HORA, tipo: "momento", espaco: ESPACO, inscricao: A_CONFIRMAR,
    titulo: { pt: "Dia da Rendilheira", en: "Lacemakers’ Day" },
    resumo: { pt: "Homenagem às rendilheiras junto ao Monumento à Rendilheira.", en: "A tribute to lacemakers at the Lacemaker Monument." },
    descricao: { pt: "Espaço reservado: hora e programa da homenagem.", en: "Placeholder: time and programme of the tribute." },
    publico: { pt: "Público em geral", en: "General public" },
    destaque: false, provisorio: true
  }
];

/* ---------------------------------------------------------------------
   PASSERELLE (página inicial)  ·  RUNWAY (home page)
   Espaços para fotografias de coordenados de desfiles anteriores.
   Substituir por imagens autorizadas, com o ano e o crédito.
   --------------------------------------------------------------------- */

const LOOKS = [
  { ano: "2025", desfile: "Rendas na Moda", foto: { pt: "Coordenado de uma comitiva internacional", en: "Look by an international delegation" } },
  { ano: "2025", desfile: "Rendas na Moda", foto: { pt: "Criação de formandos do MODATEX", en: "Design by MODATEX trainees" } },
  { ano: "2025", desfile: "enLACEs", foto: { pt: "Criação local com renda de Peniche", en: "Local design with Peniche lace" } },
  { ano: "2024", desfile: "Rendas na Moda", foto: { pt: "Coordenado de estilista internacional", en: "Look by an international designer" } },
  { ano: "2024", desfile: "enLACEs", foto: { pt: "Rendilheira apresenta a própria criação", en: "Lacemaker presents her own design" } },
  { ano: "2022", desfile: "Rendas na Moda", foto: { pt: "Retrospetiva de dez anos com o MODATEX", en: "Ten-year retrospective with MODATEX" } }
];

/* ---------------------------------------------------------------------
   EDIÇÕES ANTERIORES  ·  PAST EDITIONS
   Apenas dados confirmados, cada um com fonte.
   "numeros": valor + rótulo. "moda": desfiles. "destaques": outros factos.
   --------------------------------------------------------------------- */

const FONTES = {
  cm2026: { nome: "Câmara Municipal de Peniche · agenda 2026", url: "https://www.cm-peniche.pt/visitar/agenda-de-eventos/todos-os-eventos/evento/mostra-internacional-de-renda-de-bilros-peniche-2026" },
  cm2026n: { nome: "Câmara Municipal de Peniche · notícia, 6 jul. 2026", url: "https://www.cm-peniche.pt/municipio/comunicacao/noticias/cultura/noticia/a-renda-de-bilros-volta-a-ser-protagonista-em-peniche" },
  cm2025: { nome: "Câmara Municipal de Peniche · agenda 2025", url: "https://www.cm-peniche.pt/visitar/agenda-de-eventos/grandes-eventos/evento/mostra-internacional-de-renda-de-bilros-peniche-2025" },
  cm2025n: { nome: "Câmara Municipal de Peniche · notícia 2025", url: "https://www.cm-peniche.pt/municipio/comunicacao/noticias/noticia-32/peniche-prepara-se-para-mais-uma-edicao-da-mostra-internacional-de-renda-de-bilros-de-peniche-de-11-a-13-de-julho-de-2025" },
  fm2025: { nome: "91FM · 2025", url: "https://91fm.pt/peniche-acolhe-a-mostra-internacional-de-renda-de-bilros-com-20-comitivas-mundiais/" },
  cm2024: { nome: "Câmara Municipal de Peniche · agenda 2024", url: "https://www.cm-peniche.pt/visitar/agenda-de-eventos/evento/mostra-internacional-de-renda-de-bilros-peniche-2024" },
  cm2024n: { nome: "Câmara Municipal de Peniche · balanço 2024", url: "https://www.cm-peniche.pt/municipio/noticias/cultura/noticia/mostra-internacional-de-rendas-de-bilros-de-2024-trouxe-rendas-na-moda-e-enlaces" },
  cm2023: { nome: "Câmara Municipal de Peniche · agenda 2023", url: "https://www.cm-peniche.pt/visitar/agenda-de-eventos/evento/mostra-internacional-de-renda-de-bilros-peniche-2023" },
  cm2022: { nome: "Câmara Municipal de Peniche · notícia 2022", url: "https://www.cm-peniche.pt/municipio/comunicacao/noticias/cultura/noticia/mostra-internacional-de-renda-de-bilros-de-peniche-2022" },
  cm2015: { nome: "Câmara Municipal de Peniche · notícia 2015", url: "https://www.cm-peniche.pt/municipio/comunicacao/noticias/todas-as-noticias/noticia-89/o-maior-evento-dedicado-as-rendas-de-bilros-de-todo-o-mundo-tera-lugar-em-peniche-de-23-a-26-de-julho" },
  lace2013: { nome: "LaceNews · 2013 (fonte não oficial)", url: "https://lacenews.net/2013/07/02/lace-event-portugal-mostra-internacional-rendas-de-bilros-peniche-july-25-28-2013" },
  cm2011: { nome: "Câmara Municipal de Peniche · notícia 2011", url: "https://www.cm-peniche.pt/municipio/noticias/noticia-58/mostra-internacional-de-rendas-de-bilros" }
};

const EDICOES = [
  {
    ano: "2026",
    datas: { pt: "10 a 12 de julho de 2026", en: "10–12 July 2026" },
    local: { pt: "Pavilhão Multiusos de Peniche, pela primeira vez", en: "Peniche Multipurpose Pavilion, for the first time" },
    numeros: [
      { valor: { pt: "Gratuita", en: "Free" }, rotulo: { pt: "entrada", en: "admission" } },
      { valor: "3", rotulo: { pt: "dias", en: "days" } }
    ],
    moda: [
      { pt: "Rendas na Moda: desfile de criações nacionais e internacionais (11 jul.).", en: "Rendas na Moda: national and international designs (11 July)." },
      { pt: "Enlaces: criações locais com renda de bilros de Peniche, com o Estúdio Municipal de Dança (12 jul.).", en: "Enlaces: local designs with Peniche bobbin lace, with the Municipal Dance Studio (12 July)." }
    ],
    destaques: [
      { pt: "Renda ao vivo por artesãs de várias gerações.", en: "Live lacemaking by artisans of several generations." },
      { pt: "Teatro: “As Mãos Delas”.", en: "Theatre: “As Mãos Delas” (Their Hands)." },
      { pt: "Dia da Rendilheira a 12 de julho.", en: "Lacemakers’ Day on 12 July." }
    ],
    fontes: ["cm2026", "cm2026n"]
  },
  {
    ano: "2025",
    datas: { pt: "11 a 13 de julho de 2025", en: "11–13 July 2025" },
    local: { pt: "Centro de Peniche: Jardim das Rendilheiras, Praça Jacob Rodrigues Pereira e Museu da Renda de Bilros", en: "Central Peniche: Lacemakers’ Garden, Jacob Rodrigues Pereira Square and Bobbin Lace Museum" },
    numeros: [
      { valor: "20", rotulo: { pt: "comitivas internacionais", en: "international delegations" } },
      { valor: "100+", rotulo: { pt: "rendilheiras a trabalhar", en: "lacemakers at work" } },
      { valor: "66", rotulo: { pt: "coordenados no Rendas na Moda", en: "looks at Rendas na Moda" } }
    ],
    moda: [
      { pt: "Rendas na Moda: 16 coordenados de formandos do MODATEX e 50 das comitivas.", en: "Rendas na Moda: 16 looks by MODATEX trainees and 50 by the delegations." },
      { pt: "enLACEs: criações de artesãos locais com renda de bilros de Peniche.", en: "enLACEs: designs by local artisans with Peniche bobbin lace." }
    ],
    destaques: [
      { pt: "Exposição “Renda de Bilros no Mundo”.", en: "Exhibition “Bobbin Lace in the World”." },
      { pt: "Oficina de técnicas internacionais com Matej Pisca.", en: "International techniques workshop with Matej Pisca." },
      { pt: "Dia da Rendilheira a 13 de julho.", en: "Lacemakers’ Day on 13 July." }
    ],
    fontes: ["cm2025", "cm2025n", "fm2025"]
  },
  {
    ano: "2024",
    datas: { pt: "12 a 14 de julho de 2024", en: "12–14 July 2024" },
    local: { pt: "Jardim Público de Peniche e vários espaços da cidade e de Atouguia da Baleia", en: "Peniche Public Garden and several venues in town and in Atouguia da Baleia" },
    numeros: [
      { valor: "23", rotulo: { pt: "comitivas internacionais", en: "international delegations" } },
      { valor: "68", rotulo: { pt: "coordenados no Rendas na Moda", en: "looks at Rendas na Moda" } },
      { valor: "3", rotulo: { pt: "estilistas internacionais", en: "international designers" } }
    ],
    moda: [
      { pt: "Rendas na Moda: 22 coordenados com o MODATEX, 26 das comitivas e 20 de três estilistas internacionais.", en: "Rendas na Moda: 22 looks with MODATEX, 26 by the delegations and 20 by three international designers." },
      { pt: "enLACEs: peças feitas e apresentadas na passerelle pelas próprias rendilheiras, para adulto e criança.", en: "enLACEs: pieces made and modelled on the runway by the lacemakers themselves, for adults and children." }
    ],
    destaques: [
      { pt: "Exposições “Tesouro de Renda” e “Rendas Sacras”.", en: "Exhibitions “Tesouro de Renda” and “Rendas Sacras” (sacred lace)." },
      { pt: "Oficina de técnicas internacionais com Malgorzata Szpila.", en: "International techniques workshop with Malgorzata Szpila." }
    ],
    fontes: ["cm2024", "cm2024n"]
  },
  {
    ano: "2023",
    datas: { pt: "14 a 16 de julho de 2023", en: "14–16 July 2023" },
    local: { pt: "[LOCAL POR DOCUMENTAR]", en: "[VENUE TO BE DOCUMENTED]" },
    numeros: [],
    moda: [],
    destaques: [
      { pt: "[PROGRAMA POR DOCUMENTAR: consultar o PDF oficial da edição]", en: "[PROGRAMME TO BE DOCUMENTED: see the official PDF]" }
    ],
    fontes: ["cm2023"]
  },
  {
    ano: "2022",
    datas: { pt: "15 a 17 de julho de 2022", en: "15–17 July 2022" },
    local: { pt: "Jardim Público, Museu e Escola Municipal de Renda de Bilros, Peniche", en: "Public Garden, Bobbin Lace Museum and Municipal Lace School, Peniche" },
    numeros: [
      { valor: "18", rotulo: { pt: "comitivas internacionais", en: "international delegations" } },
      { valor: "13", rotulo: { pt: "países", en: "countries" } }
    ],
    moda: [
      { pt: "Rendas na Moda: criações das 18 comitivas, retrospetiva de dez anos com o MODATEX e três criações da estilista Susana Bettencourt.", en: "Rendas na Moda: designs by the 18 delegations, a ten-year retrospective with MODATEX and three pieces by designer Susana Bettencourt." },
      { pt: "Apresentação de uma coleção de loungewear da marca Leizi.", en: "Presentation of a loungewear collection by the brand Leizi." },
      { pt: "enLACEs: criações locais com renda de bilros de Peniche.", en: "enLACEs: local designs with Peniche bobbin lace." }
    ],
    destaques: [
      { pt: "Regresso da Mostra dois anos depois da edição anterior.", en: "The Show returned two years after the previous edition." },
      { pt: "Oficina sobre o fabrico artesanal do cartão para os piques.", en: "Workshop on handmaking the card used for prickings." }
    ],
    fontes: ["cm2022"]
  },
  {
    ano: "2015",
    datas: { pt: "23 a 26 de julho de 2015", en: "23–26 July 2015" },
    local: { pt: "Jardim Público e Edifício Cultural da Câmara Municipal de Peniche", en: "Public Garden and Peniche Town Hall Cultural Building" },
    numeros: [
      { valor: "25", rotulo: { pt: "delegações", en: "delegations" } },
      { valor: "100+", rotulo: { pt: "rendilheiras ao vivo", en: "lacemakers working live" } },
      { valor: "107", rotulo: { pt: "trabalhos no XXIII Concurso", en: "entries in the 23rd Contest" } }
    ],
    moda: [
      { pt: "Dois desfiles Rendas na Moda, com criações das comitivas e 23 peças de moda e acessórios de formandos do MODATEX.", en: "Two Rendas na Moda shows, with designs by the delegations and 23 fashion and accessory pieces by MODATEX trainees." },
      { pt: "Joalharia em prata e calçado em cortiça inspirados na renda de bilros de Peniche.", en: "Silver jewellery and cork footwear inspired by Peniche bobbin lace." }
    ],
    destaques: [
      { pt: "XXIII Concurso de Renda de Bilros de Peniche, com 30 trabalhos na categoria Inovação.", en: "23rd Peniche Bobbin Lace Contest, with 30 entries in the Innovation category." }
    ],
    fontes: ["cm2015"]
  },
  {
    ano: "2013",
    datas: { pt: "25 a 28 de julho de 2013", en: "25–28 July 2013" },
    local: { pt: "Jardim Público de Peniche", en: "Peniche Public Garden" },
    numeros: [],
    moda: [],
    destaques: [
      { pt: "[PROGRAMA POR DOCUMENTAR EM FONTE OFICIAL]", en: "[PROGRAMME TO BE DOCUMENTED FROM AN OFFICIAL SOURCE]" }
    ],
    fontes: ["lace2013"]
  },
  {
    ano: "2011",
    datas: { pt: "21 a 24 de julho de 2011", en: "21–24 July 2011" },
    local: { pt: "Jardim Público e Edifício Cultural da Câmara Municipal de Peniche", en: "Public Garden and Peniche Town Hall Cultural Building" },
    numeros: [
      { valor: "10", rotulo: { pt: "países com delegação", en: "countries with delegations" } },
      { valor: "100", rotulo: { pt: "rendilheiras no XIX Concurso", en: "lacemakers in the 19th Contest" } }
    ],
    moda: [
      { pt: "Desfiles Rendas na Moda com criações do CIVEC (atual MODATEX) inspiradas no mar.", en: "Rendas na Moda shows with sea-inspired designs by CIVEC (now MODATEX)." }
    ],
    destaques: [
      { pt: "Delegações da Bélgica, França, República Checa, Malta, Rússia, Hungria, Itália, Espanha, País de Gales e Polónia.", en: "Delegations from Belgium, France, Czech Republic, Malta, Russia, Hungary, Italy, Spain, Wales and Poland." }
    ],
    fontes: ["cm2011"]
  }
];

/* Anos sem dados verificados. Segundo a Câmara Municipal de Peniche (2025),
   a Mostra realiza-se "desde 2006". Não sabemos se houve edição em todos os anos. */
/* ---------------------------------------------------------------------
   CARTAZES OFICIAIS  ·  OFFICIAL POSTERS
   Ficheiros em img/evento/cartazes/<ano>.jpg. As datas foram lidas
   no próprio cartaz (fonte primária). Não há cartaz para 2020 e 2021.
   --------------------------------------------------------------------- */

const CARTAZES = [
  { ano: "2011", datas: { pt: "21 a 24 de julho", en: "21–24 July" } },
  { ano: "2012", datas: { pt: "26 a 29 de julho", en: "26–29 July" } },
  { ano: "2013", datas: { pt: "25 a 28 de julho", en: "25–28 July" } },
  { ano: "2014", datas: { pt: "24 a 27 de julho", en: "24–27 July" } },
  { ano: "2015", datas: { pt: "23 a 26 de julho", en: "23–26 July" } },
  { ano: "2016", datas: { pt: "21 a 24 de julho", en: "21–24 July" } },
  { ano: "2017", datas: { pt: "20 a 23 de julho", en: "20–23 July" } },
  { ano: "2018", datas: { pt: "19 a 22 de julho", en: "19–22 July" } },
  { ano: "2019", datas: { pt: "18 a 21 de julho", en: "18–21 July" } },
  { ano: "2022", datas: { pt: "15 a 17 de julho", en: "15–17 July" } },
  { ano: "2023", datas: { pt: "14 a 16 de julho", en: "14–16 July" } },
  { ano: "2024", datas: { pt: "12 a 14 de julho", en: "12–14 July" } },
  { ano: "2025", datas: { pt: "11 a 13 de julho", en: "11–13 July" } },
  { ano: "2026", datas: { pt: "10 a 12 de julho", en: "10–12 July" } }
];

const ANO_INICIO = "2006";

/* ---------------------------------------------------------------------
   DÚVIDAS FREQUENTES  ·  FAQ
   --------------------------------------------------------------------- */

const DUVIDAS = [
  {
    tema: { pt: "Entrada", en: "Admission" },
    pergunta: { pt: "A entrada é gratuita ou paga?", en: "Is admission free?" },
    resposta: { pt: "[CONDIÇÕES DE ENTRADA DA PRÓXIMA EDIÇÃO]. Indicar se alguma atividade tem custo próprio.", en: "[ADMISSION FOR THE NEXT EDITION]. State whether any activity has its own fee." },
    porConfirmar: true, inicio: true
  },
  {
    tema: { pt: "Horários", en: "Opening hours" },
    pergunta: { pt: "Qual é o horário da Mostra?", en: "What are the opening hours?" },
    resposta: { pt: "[HORÁRIO DE CADA DIA]. O horário de cada atividade está no programa.", en: "[HOURS FOR EACH DAY]. Each activity’s time is in the programme." },
    porConfirmar: true, inicio: true
  },
  {
    tema: { pt: "Desfiles", en: "Fashion shows" },
    pergunta: { pt: "Posso assistir aos desfiles de moda?", en: "Can I watch the fashion shows?" },
    resposta: { pt: "[A CONFIRMAR]. Indicar o local, a hora e se há lugares sentados.", en: "[TO BE CONFIRMED]. State venue, time and whether there is seating." },
    porConfirmar: true, inicio: true
  },
  {
    tema: { pt: "Inscrições", en: "Booking" },
    pergunta: { pt: "É preciso inscrição para as oficinas?", en: "Do I need to book workshops?" },
    resposta: { pt: "[A CONFIRMAR]. Indicar como se faz, o número de lugares e se tem custo.", en: "[TO BE CONFIRMED]. State how to book, number of places and any fee." },
    porConfirmar: true, inicio: true
  },
  {
    tema: { pt: "Acessibilidade", en: "Accessibility" },
    pergunta: { pt: "Os espaços são acessíveis a pessoas com mobilidade reduzida?", en: "Are the venues accessible for people with reduced mobility?" },
    resposta: { pt: "[A CONFIRMAR]. Acessos sem degraus, casas de banho adaptadas e estacionamento reservado.", en: "[TO BE CONFIRMED]. Step-free access, accessible toilets and reserved parking." },
    porConfirmar: true, inicio: false
  },
  {
    tema: { pt: "Famílias", en: "Families" },
    pergunta: { pt: "A Mostra é indicada para crianças?", en: "Is the Show suitable for children?" },
    resposta: { pt: "[A CONFIRMAR]. Indicar atividades para famílias.", en: "[TO BE CONFIRMED]. List family activities." },
    porConfirmar: true, inicio: false
  },
  {
    tema: { pt: "Participação", en: "Taking part" },
    pergunta: { pt: "Sou rendilheira, artesão ou criador de moda. Como posso participar?", en: "I am a lacemaker, artisan or fashion designer. How can I take part?" },
    resposta: { pt: "[A CONFIRMAR]. Indicar candidatura, prazos e contacto da organização.", en: "[TO BE CONFIRMED]. State application process, deadlines and organiser contact." },
    porConfirmar: true, inicio: false
  },
  {
    tema: { pt: "Visita", en: "Visit" },
    pergunta: { pt: "É possível comprar rendas na Mostra?", en: "Can I buy lace at the Show?" },
    resposta: { pt: "[A CONFIRMAR]. Indicar se há venda de peças ou materiais.", en: "[TO BE CONFIRMED]. State whether pieces or materials are on sale." },
    porConfirmar: true, inicio: false
  }
];

/* ---------------------------------------------------------------------
   BLOG  ·  PROPOSTAS EDITORIAIS (não publicadas)
   --------------------------------------------------------------------- */

const ARTIGOS = [
  {
    slug: "da-almofada-ao-pique",
    fase: "antes",
    tema: { pt: "A técnica e os materiais", en: "Technique and materials" },
    titulo: { pt: "Da almofada ao pique: como nasce uma renda de bilros", en: "From pillow to pricking: how bobbin lace is made" },
    excerto: { pt: "Antes de visitar a Mostra, conheça os quatro elementos de que uma rendilheira precisa: almofada, pique, alfinetes e bilros.", en: "Before you visit, meet the four things every lacemaker needs: pillow, pricking, pins and bobbins." },
    autor: { pt: "[FUNÇÃO: REDAÇÃO]", en: "[ROLE: WRITER]" },
    data: { pt: "[DATA DE PUBLICAÇÃO]", en: "[PUBLICATION DATE]" },
    leitura: "4 min",
    imagem: { pt: "Almofada vista de cima, com o pique, os alfinetes e os bilros em leque.", en: "Pillow seen from above, with pricking, pins and a fan of bobbins." },
    corpo: {
      pt: [
        "Texto demonstrativo. Este artigo explica como se trabalha a renda de bilros, para que o visitante reconheça o que vai ver.",
        "## A almofada",
        "É a base de trabalho. Sobre ela fica preso o pique, o cartão onde o desenho da renda está marcado com pequenos furos.",
        "## O pique e os alfinetes",
        "Os furos do pique indicam onde se espetam os alfinetes, que seguram os fios enquanto a renda ganha forma.",
        "## Os bilros",
        "Cada bilro guarda uma porção de fio. A rendilheira trabalha com vários pares, cruzando-os e torcendo-os numa ordem precisa.",
        "## Não é croché",
        "Na renda de bilros não há agulha de gancho. O tecido nasce do entrelaçar de muitos fios ao mesmo tempo.",
        "[ACRESCENTAR: contributo de uma rendilheira participante e fotografias autorizadas.]"
      ],
      en: [
        "Sample text. This article explains how bobbin lace is made, so visitors recognise what they will see.",
        "## The pillow",
        "The lacemaker’s work surface. The pricking, a card with the lace design marked in tiny holes, is pinned onto it.",
        "## Pricking and pins",
        "The holes show where the pins go. The pins hold the threads in place while the lace takes shape.",
        "## The bobbins",
        "Each bobbin holds a length of thread. The lacemaker works with several pairs, crossing and twisting them in a precise order.",
        "## It is not crochet",
        "Bobbin lace uses no hook. The fabric grows from many threads being interlaced at once.",
        "[ADD: input from a participating lacemaker and authorised photos.]"
      ]
    }
  },
  {
    slug: "da-almofada-a-passerelle",
    fase: "durante",
    tema: { pt: "Renda e moda", en: "Lace and fashion" },
    titulo: { pt: "Da almofada à passerelle: bastidores do desfile", en: "From pillow to runway: backstage at the show" },
    excerto: { pt: "Uma reportagem curta nos bastidores do desfile: quem cria, quem veste e quantas horas de renda cabem num coordenado.", en: "A short backstage report: who designs, who models and how many hours of lace go into one look." },
    autor: { pt: "[FUNÇÃO: REDAÇÃO E FOTOGRAFIA]", en: "[ROLE: WRITER AND PHOTOGRAPHER]" },
    data: { pt: "[DATA DE PUBLICAÇÃO]", en: "[PUBLICATION DATE]" },
    leitura: "3 min",
    imagem: { pt: "Bastidores do desfile: pormenor de renda numa peça antes de entrar na passerelle, com autorização.", en: "Backstage: lace detail on a garment before it goes on the runway, with permission." },
    corpo: {
      pt: [
        "Texto demonstrativo. Formato proposto para publicar durante a Mostra, no próprio dia do desfile.",
        "## Três perguntas a um criador",
        "De onde veio a ideia para esta peça?",
        "Quem fez a renda e quanto tempo demorou?",
        "Como se junta uma técnica tradicional a uma peça contemporânea?",
        "## Antes de publicar",
        "Confirmar nomes, autorizações e créditos das fotografias.",
        "[ACRESCENTAR: entrevista real, nomes e fotografias autorizados.]"
      ],
      en: [
        "Sample text. Proposed format to publish during the Show, on the day of the fashion show.",
        "## Three questions for a designer",
        "Where did the idea for this piece come from?",
        "Who made the lace and how long did it take?",
        "How do you bring a traditional technique into a contemporary garment?",
        "## Before publishing",
        "Confirm names, permissions and photo credits.",
        "[ADD: real interview, names and authorised photos.]"
      ]
    }
  },
  {
    slug: "o-que-fica-depois-da-mostra",
    fase: "depois",
    tema: { pt: "Viver a Mostra", en: "Living the Show" },
    titulo: { pt: "O que fica depois da Mostra: galeria e balanço da edição", en: "After the Show: gallery and review of the edition" },
    excerto: { pt: "Uma seleção de imagens e um balanço com números confirmados pela organização e histórias de quem participou.", en: "A selection of photos and a review with figures confirmed by the organisers and stories from participants." },
    autor: { pt: "[FUNÇÃO: COORDENAÇÃO EDITORIAL]", en: "[ROLE: EDITOR]" },
    data: { pt: "[DATA DE PUBLICAÇÃO]", en: "[PUBLICATION DATE]" },
    leitura: "5 min",
    imagem: { pt: "Vista geral da passerelle com público, sem rostos identificáveis ou com autorização.", en: "Wide shot of the runway and audience, without identifiable faces or with permission." },
    corpo: {
      pt: [
        "Texto demonstrativo. Formato proposto para publicar nas semanas seguintes à Mostra.",
        "## Galeria",
        "Entre oito e doze fotografias, cada uma com legenda e crédito.",
        "## Balanço",
        "Apenas números confirmados pela organização: comitivas, rendilheiras, coordenados no desfile.",
        "## Histórias de quem participou",
        "Dois ou três testemunhos curtos, recolhidos com autorização.",
        "[ACRESCENTAR: fotografias, números e testemunhos reais.]"
      ],
      en: [
        "Sample text. Proposed format to publish in the weeks after the Show.",
        "## Gallery",
        "Eight to twelve photos, each with a caption and credit.",
        "## Review",
        "Only figures confirmed by the organisers: delegations, lacemakers, looks on the runway.",
        "## Participants’ stories",
        "Two or three short testimonials, collected with permission.",
        "[ADD: real photos, figures and testimonials.]"
      ]
    }
  }
];

const FASES = {
  antes: { nome: { pt: "Antes", en: "Before" }, objetivo: { pt: "Criar vontade", en: "Build anticipation" } },
  durante: { nome: { pt: "Durante", en: "During" }, objetivo: { pt: "Mostrar a experiência", en: "Show the experience" } },
  depois: { nome: { pt: "Depois", en: "After" }, objetivo: { pt: "Prolongar a memória", en: "Keep the memory alive" } }
};
