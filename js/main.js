/* =====================================================================
   COMPORTAMENTO DO SITE  ·  SITE BEHAVIOUR
   Lê os dados factuais de js/conteudo.js e preenche PT-PT e EN.
   Funciona em servidor local e por abertura direta (file:///).
   ===================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const L = (document.documentElement.lang || "pt").toLowerCase().startsWith("en") ? "en" : "pt";
  const T = (v) => (v && typeof v === "object" && !Array.isArray(v) && ("pt" in v || "en" in v)) ? (v[L] ?? v.pt) : v;
  const IMG_BASE = L === "en" ? "../img/" : "img/";

  const UI = {
    pt: {
      menu: "Menu", inicioAria: "página inicial", principal: "Principal", rodapeNav: "Rodapé",
      navegacao: "Navegação", contactos: "Contactos", redes: "Redes sociais", email: "E-mail", telefone: "Telefone", morada: "Morada", site: "Site oficial",
      contactosPh: "Contactos oficiais a anunciar pela organização.", redesPh: "Redes sociais oficiais a anunciar.",
      notaRodape: "Protótipo académico · Comunicação Digital no Turismo. Dados da próxima edição assinalados como a anunciar; arquivo histórico documentado com fontes.",
      creditosTitulo: "Créditos de imagem",
      creditosTexto: "Cartazes oficiais 2011–2026 e logótipo: Câmara Municipal de Peniche. Fotografias do evento: arquivo da Mostra. Outras imagens com licença aberta: Renata Apan (CC BY-SA 4.0), Hu Nhu (CC BY-SA 4.0), Acscosta (CC BY-SA 3.0), Anneli Salo (CC BY-SA 3.0), MoMu Antuérpia (CC BY-SA 4.0), IsabelMoMu (CC BY 4.0), Severn Siegfried Mitchell (CC BY-SA 4.0), Daderot / Leighton House (CC0), Cooper Hewitt (Domínio Público), Alexkom000 (CC BY 4.0), Serviço Hidrográfico da Marinha Portuguesa 1944 (Domínio Público) e Geolina163 (CC BY-SA 4.0), via Wikimedia Commons.",
      provisorio: "Programa provisório", proposta: "Proposta editorial", porConfirmar: "A anunciar",
      verDetalhes: "Ver detalhes", de: "de", atividade: "atividade", atividades: "atividades", proposta1: "proposta", propostas: "propostas",
      todos: "Todos", todosDias: "Todos os dias", vazio: "Não há atividades com estes filtros.", mostrarTodas: "Mostrar todas",
      quando: "Quando", onde: "Onde", paraQuem: "Para quem", inscricao: "Inscrição", comoChegar: "Ver como chegar", condicoes: "Condições de participação",
      fechar: "Fechar detalhes", leitura: "de leitura",
      notaArtigo: "Este artigo é uma proposta editorial com texto demonstrativo. Ainda não foi publicado.", nota: "Nota.",
      outrasPropostas: "Outras propostas do blog", verTodas: "Ver todas as propostas", voltarBlog: "Voltar ao blog",
      demo: "Isto é uma demonstração. Nenhum dado foi enviado nem guardado. A newsletter ficará disponível quando estiver ligada a um serviço de envio.",
      erroEmail: "Indique um endereço de e-mail válido antes de continuar.",
      erroConsent: "Assinale a caixa de consentimento para testar a demonstração.",
      faltam: "Faltam", dias: "dias", horas: "horas", min: "min", contagemPh: "Contagem decrescente ativa após confirmação oficial das datas.", comecou: "A Mostra já começou.",
      passerelle: "Na passerelle", destaques: "Destaques", fontes: "Fontes", numeros: "Em números",
      semDados: "Sem dados publicados", desde: "Segundo a Câmara Municipal de Peniche, a Mostra realiza-se desde", anosPorDocumentar: "Anos por documentar",
      anosNota: "Não encontrámos fonte oficial para estes anos. Não sabemos se houve edição em todos.",
      edicao: "Edição", fonteDe: "Fontes oficiais",
      lingua: "Language", outraLingua: "English", outraCodigo: "EN", linguaAtual: "PT",
      voltarTopo: "Voltar ao topo ↑",
      padraoTorchon: "Rede torchon", padraoTranca: "Trança azul", padraoRosa: "Rosa de Peniche",
      pausarTear: "Pausar", retomarTear: "Retomar", recomecarTear: "Recomeçar", ariaPadroes: "Escolher ponto de renda",
      pesquisarLabel: "Pesquisar atividade", pesquisarPh: "Pesquisar por tema, título ou palavra-chave…",
      meuRoteiro: "O meu roteiro", guardar: "Guardar", guardado: "Guardado", imprimir: "Imprimir programa",
      copiarLink: "Copiar ligação", linkCopiado: "Ligação copiada",
      edicoesDoc: "edições documentadas", fontesOficiais: "fontes consultadas", desdeAno: "Desde", arcoTemporal: "arco documentado",
      todosTemas: "Todos os temas", abrirTodas: "Abrir todas", fecharTodas: "Fechar todas",
      anatomiaTitulo: "Os quatro elementos na almofada",
      aAnunciar: "A anunciar", datasAnunciar: "Datas a anunciar", localAnunciar: "Espaço em Peniche a anunciar",
      entradaAnunciar: "A anunciar (entrada gratuita em 2026)",
      verEdicao: "Ver ficha da edição", ampliarFoto: "Ampliar fotografia", fecharFoto: "Fechar ampliação", lerArtigo: "Ler proposta",
      cartaz: "Cartaz oficial", cartazAmpliar: "Ampliar cartaz", cartazesOficiais: "cartazes oficiais", verArquivo: "Ver no arquivo",
      cartazSemFicha: "Cartaz oficial. Programa ainda não documentado em fonte oficial.", comCartaz: "Datas lidas no cartaz oficial",
      anosNotaCartaz: "Para os anos com cartaz oficial, as datas foram lidas no próprio cartaz. Para os restantes não encontrámos fonte oficial e não sabemos se houve edição em todos."
    },
    en: {
      menu: "Menu", inicioAria: "home page", principal: "Main", rodapeNav: "Footer",
      navegacao: "Navigation", contactos: "Contact", redes: "Social media", email: "Email", telefone: "Phone", morada: "Address", site: "Official website",
      contactosPh: "Official contact details to be announced.", redesPh: "Official social channels to be announced.",
      notaRodape: "Academic prototype · Digital Tourism Communication. Upcoming edition details marked to be announced; past editions cite verified sources.",
      creditosTitulo: "Image credits",
      creditosTexto: "Official posters 2011–2026 and logo: Peniche Town Council. Event photographs: Show archive. Other images under open licences: Renata Apan (CC BY-SA 4.0), Hu Nhu (CC BY-SA 4.0), Acscosta (CC BY-SA 3.0), Anneli Salo (CC BY-SA 3.0), MoMu Antwerp (CC BY-SA 4.0), IsabelMoMu (CC BY 4.0), Severn Siegfried Mitchell (CC BY-SA 4.0), Daderot / Leighton House (CC0), Cooper Hewitt (Public Domain), Alexkom000 (CC BY 4.0), Portuguese Navy Hydrographic Service 1944 (Public Domain) and Geolina163 (CC BY-SA 4.0), via Wikimedia Commons.",
      provisorio: "Provisional programme", proposta: "Editorial proposal", porConfirmar: "To be announced",
      verDetalhes: "See details", de: "of", atividade: "activity", atividades: "activities", proposta1: "proposal", propostas: "proposals",
      todos: "All", todosDias: "All days", vazio: "No activities match these filters.", mostrarTodas: "Show all",
      quando: "When", onde: "Where", paraQuem: "For", inscricao: "Booking", comoChegar: "Getting there", condicoes: "How to take part",
      fechar: "Close details", leitura: "read",
      notaArtigo: "This article is an editorial proposal with sample text. It has not been published.", nota: "Note.",
      outrasPropostas: "More blog proposals", verTodas: "See all proposals", voltarBlog: "Back to the blog",
      demo: "This is a demo. No data was sent or stored. The newsletter will work once it is connected to a mailing service.",
      erroEmail: "Please enter a valid email address before continuing.",
      erroConsent: "Please tick the consent box to test the demo.",
      faltam: "Starts in", dias: "days", horas: "hours", min: "min", contagemPh: "Countdown activates once official dates are confirmed.", comecou: "The Show has started.",
      passerelle: "On the runway", destaques: "Highlights", fontes: "Sources", numeros: "In numbers",
      semDados: "No published records", desde: "According to Peniche Town Council, the Show has been held since", anosPorDocumentar: "Years to be documented",
      anosNota: "We found no official source for these years. We do not know whether there was an edition every year.",
      edicao: "Edition", fonteDe: "Official sources",
      lingua: "Língua", outraLingua: "Português", outraCodigo: "PT", linguaAtual: "EN",
      voltarTopo: "Back to top ↑",
      padraoTorchon: "Torchon net", padraoTranca: "Blue braid", padraoRosa: "Peniche rose",
      pausarTear: "Pause", retomarTear: "Resume", recomecarTear: "Restart", ariaPadroes: "Choose lace pattern",
      pesquisarLabel: "Search activity", pesquisarPh: "Search by topic, title or keyword…",
      meuRoteiro: "My schedule", guardar: "Save", guardado: "Saved", imprimir: "Print programme",
      copiarLink: "Copy link", linkCopiado: "Link copied",
      edicoesDoc: "documented editions", fontesOficiais: "verified sources", desdeAno: "Since", arcoTemporal: "documented span",
      todosTemas: "All topics", abrirTodas: "Expand all", fecharTodas: "Collapse all",
      anatomiaTitulo: "The four elements on the pillow",
      aAnunciar: "To be announced", datasAnunciar: "Dates to be announced", localAnunciar: "Peniche venue to be announced",
      entradaAnunciar: "To be announced (free admission in 2026)",
      verEdicao: "View edition record", ampliarFoto: "Enlarge photograph", fecharFoto: "Close lightbox", lerArtigo: "Read proposal",
      cartaz: "Official poster", cartazAmpliar: "Enlarge poster", cartazesOficiais: "official posters", verArquivo: "See in the archive",
      cartazSemFicha: "Official poster. Programme not yet documented in an official source.", comCartaz: "Dates taken from the official poster",
      anosNotaCartaz: "For years with an official poster, the dates come from the poster itself. For the others we found no official source and do not know whether there was an edition every year."
    }
  }[L];

  const PAGINAS = [
    { id: "inicio", href: "index.html", nome: { pt: "Início", en: "Home" } },
    { id: "programa", href: "programa.html", nome: { pt: "Programa", en: "Programme" } },
    { id: "edicoes", href: "edicoes.html", nome: { pt: "Edições", en: "Editions" } },
    { id: "visitar", href: "visitar.html", nome: { pt: "Visitar", en: "Visit" } },
    { id: "como-chegar", href: "como-chegar.html", nome: { pt: "Como chegar", en: "Getting there" } },
    { id: "duvidas", href: "faq.html", nome: { pt: "FAQ", en: "FAQ" } },
    { id: "blog", href: "blog.html", nome: { pt: "Blog", en: "Blog" } },
    { id: "sobre", href: "sobre.html", nome: { pt: "Sobre", en: "About" } },
    { id: "contactos", href: "contactos.html", nome: { pt: "Contactos", en: "Contact" } }
  ];

  const FOTOS_LOOKS = [
    { file: "passerelle-moda.webp", alt: { pt: "Modelo em desfile de alta-costura com peça texturada", en: "Model on contemporary fashion runway in textured garment" } },
    { file: "momu-moda.jpg", alt: { pt: "Instalação expositiva de moda histórica no MoMu Antuérpia", en: "Fashion exhibition installation at MoMu Antwerp" } },
    { file: "bilros-peniche.jpg", alt: { pt: "Renda de bilros tradicional com motivos geométricos e marinhos", en: "Traditional bobbin lace with geometric and sea motifs" } },
    { file: "momu-renda.jpg", alt: { pt: "Pormenor de barra em renda de bilros de arquivo museológico", en: "Museum archive bobbin lace border detail" } },
    { file: "renda-macro.jpg", alt: { pt: "Renda de bilros em curso presa com alfinetes azuis sobre pique", en: "Bobbin lace in progress held by blue pins over pricking" } },
    { file: "vestido-renda.jpg", alt: { pt: "Vestido com gola ampla em renda artesanal", en: "Garment featuring a wide handmade lace collar" } }
  ];

  const FOTOS_ARTIGOS = {
    "da-almofada-ao-pique": { file: "pique-padrao.jpg", alt: { pt: "Bilros de madeira e alfinetes sobre desenho técnico de pique", en: "Wooden bobbins and pins over technical lace pricking pattern" } },
    "da-almofada-a-passerelle": { file: "momu-moda.jpg", alt: { pt: "Peças de vestuário artesanal em exposição museológica", en: "Handcrafted garments displayed in museum exhibition" } },
    "o-que-fica-depois-da-mostra": { file: "peniche-costa.jpg", alt: { pt: "Casario costeiro tradicional de Peniche", en: "Traditional coastal houses of Peniche" } }
  };

  const FOTOS_DESTAQUES = [
    { file: "bilros-leque.jpg", legenda: { pt: "Almofada azul com leque de bilros torneados e desenho picado.", en: "Blue lace pillow with fan of turned wooden bobbins and pricking." } },
    { file: "passerelle-moda.webp", legenda: { pt: "Passerelle contemporânea: diálogo entre técnica artesanal e moda atual.", en: "Contemporary runway: dialogue between heritage craft and fashion." } },
    { file: "almofada-museu.jpg", legenda: { pt: "Almofada tradicional de renda de bilros com fios tensionados.", en: "Traditional bobbin lace pillow with tensioned threads." } }
  ];

  const paginaAtual = document.body.dataset.pagina || "";
  const ficheiro = document.body.dataset.ficheiro || "index.html";
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const $$ = (sel, raiz = document) => Array.from(raiz.querySelectorAll(sel));

  function esc(texto) {
    return String(texto ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  const porConfirmar = (v) => typeof v === "string" && /\[[^\]]+\]/.test(v);

  /* Formatação editorial limpa sem caixas amarelas nem dados inventados */
  function formatarCampo(v, campo = "") {
    const s = String(T(v) ?? "");
    if (!porConfirmar(s)) return esc(s);

    const mapa = {
      datas: UI.datasAnunciar,
      local: UI.localAnunciar,
      entrada: UI.entradaAnunciar,
      morada: UI.aAnunciar,
      horario: UI.aAnunciar,
      organizacao: L === "pt" ? "A anunciar (Câmara Municipal de Peniche em 2026)" : "To be announced (Peniche Town Council in 2026)"
    };
    if (campo && mapa[campo]) return `<span class="nota-pendente">${esc(mapa[campo])}</span>`;

    const limpo = s
      .replace(/\[DATA DA EDIÇÃO\]|\[EDITION DATES\]/g, UI.datasAnunciar)
      .replace(/\[DATA DO DIA \d\]|\[DAY \d DATE\]/g, UI.datasAnunciar)
      .replace(/\[HORA\]|\[TIME\]/g, UI.aAnunciar)
      .replace(/\[ESPAÇO\]|\[VENUE\]|\[LOCAL\]/g, UI.aAnunciar)
      .replace(/\[A CONFIRMAR\]|\[TO BE CONFIRMED\]/g, UI.aAnunciar)
      .replace(/\[CONDIÇÕES DE ENTRADA DA PRÓXIMA EDIÇÃO\]\.?/g, UI.entradaAnunciar + ".")
      .replace(/\[ADMISSION FOR THE NEXT EDITION\]\.?/g, UI.entradaAnunciar + ".")
      .replace(/\[HORÁRIO DE CADA DIA\]\.?/g, UI.aAnunciar + ".")
      .replace(/\[HOURS FOR EACH DAY\]\.?/g, UI.aAnunciar + ".")
      .replace(/\[FUNÇÃO: ([^\]]+)\]/g, "$1")
      .replace(/\[ROLE: ([^\]]+)\]/g, "$1")
      .replace(/\[DATA DE PUBLICAÇÃO\]|\[PUBLICATION DATE\]/g, UI.aAnunciar)
      .replace(/\[ACRESCENTAR:[^\]]+\]/g, "")
      .replace(/\[ADD:[^\]]+\]/g, "")
      .replace(/\[LOCAL POR DOCUMENTAR\]/g, L === "pt" ? "Local por documentar" : "Venue to be documented")
      .replace(/\[VENUE TO BE DOCUMENTED\]/g, "Venue to be documented")
      .replace(/\[PROGRAMA POR DOCUMENTAR[^\]]*\]/g, L === "pt" ? "Programa histórico disponível no PDF oficial da edição." : "Historical programme available in the official edition PDF.")
      .replace(/\[PROGRAMME TO BE DOCUMENTED[^\]]*\]/g, "Historical programme available in the official edition PDF.")
      .replace(/\[PROGRAMA POR DOCUMENTAR EM FONTE OFICIAL\]/g, L === "pt" ? "Programa ainda não localizado em fonte oficial." : "Programme not yet verified in an official source.")
      .replace(/\[PROGRAMME TO BE DOCUMENTED FROM AN OFFICIAL SOURCE\]/g, "Programme not yet verified in an official source.")
      .replace(/\[[^\]]+\]/g, UI.aAnunciar)
      .trim();

    return `<span class="nota-pendente">${esc(limpo || UI.aAnunciar)}</span>`;
  }

  function obter(caminho) {
    return T(caminho.split(".").reduce((o, k) => (o == null ? o : o[k]), EVENTO));
  }

  /* ---------- Cabeçalho ---------- */

  function cabecalho() {
    const alvo = $("#cabecalho");
    if (!alvo) return;
    const links = PAGINAS.map((p) =>
      `<li><a href="${p.href}"${p.id === paginaAtual ? ' aria-current="page"' : ""}>${T(p.nome)}</a></li>`).join("");
    const outra = (L === "pt" ? "en/" : "../") + ficheiro;
    const marca = `<span class="assinatura__logo" aria-hidden="true"><img class="assinatura__logo-claro" src="${IMG_BASE}evento/logo-branco.png" alt="" width="800" height="641"><img class="assinatura__logo-escuro" src="${IMG_BASE}evento/logo-escuro.png" alt="" width="800" height="641"></span>`;
    const assin = L === "pt"
      ? `${marca}<span class="assinatura__texto"><span class="assinatura__linha1">Mostra Internacional de</span><span class="assinatura__linha2">Renda de Bilros</span></span>`
      : `${marca}<span class="assinatura__texto"><span class="assinatura__linha1">International</span><span class="assinatura__linha2">Bobbin Lace Show</span></span>`;

    alvo.innerHTML = `
      <div class="cabecalho__barra">
        <a class="assinatura" href="index.html" aria-label="${esc(T(EVENTO.nome))}, ${UI.inicioAria}">${assin}</a>
        <div class="cabecalho__direita">
          <a class="lingua" href="${outra}" hreflang="${L === "pt" ? "en" : "pt-PT"}" lang="${L === "pt" ? "en" : "pt-PT"}" data-lingua>
            <span aria-hidden="true"><b>${UI.linguaAtual}</b> / ${UI.outraCodigo}</span><span class="sr-only">${UI.outraLingua}</span>
          </a>
          <button class="menu-botao" type="button" aria-expanded="false" aria-controls="menu-principal">
            <span class="menu-botao__icone" aria-hidden="true"></span>
            <span class="menu-botao__texto">${UI.menu}</span>
          </button>
        </div>
        <nav class="menu" id="menu-principal" aria-label="${UI.principal}"><ul>${links}</ul></nav>
      </div>
      <div class="fio-leitura" aria-hidden="true"><span></span></div>`;

    $("[data-lingua]", alvo).addEventListener("click", (e) => {
      if (location.hash) { e.preventDefault(); location.href = outra + location.hash; }
    });

    const botao = $(".menu-botao", alvo);
    const menu = $("#menu-principal", alvo);
    const fechar = () => { botao.setAttribute("aria-expanded", "false"); menu.classList.remove("aberto"); };
    botao.addEventListener("click", () => {
      const aberto = botao.getAttribute("aria-expanded") === "true";
      botao.setAttribute("aria-expanded", String(!aberto));
      menu.classList.toggle("aberto", !aberto);
      if (!aberto) { const l = $("a", menu); if (l) l.focus(); }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("aberto")) { fechar(); botao.focus(); }
    });
    document.addEventListener("click", (e) => {
      if (menu.classList.contains("aberto") && !alvo.contains(e.target)) fechar();
    });

    const fio = $(".fio-leitura span", alvo);
    const atualizar = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      fio.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      alvo.dataset.scrolled = scrollY > 40 ? "true" : "false";
    };
    addEventListener("scroll", atualizar, { passive: true });
    atualizar();
  }

  /* ---------- Rodapé ---------- */

  function rodape() {
    const alvo = $("#rodape");
    if (!alvo) return;
    const c = EVENTO.contactos;
    const contactos = [];
    if (c.email) contactos.push(`<li>${UI.email}: ${esc(c.email)}</li>`);
    if (c.telefone) contactos.push(`<li>${UI.telefone}: ${esc(c.telefone)}</li>`);
    if (c.morada) contactos.push(`<li>${UI.morada}: ${esc(c.morada)}</li>`);
    if (!contactos.length) contactos.push(`<li>${UI.contactosPh}</li>`);
    const redes = EVENTO.redes.length
      ? EVENTO.redes.map((r) => `<li><a href="${esc(r.url)}" rel="noopener" target="_blank">${esc(r.nome)}</a></li>`).join("")
      : `<li>${UI.redesPh}</li>`;

    alvo.innerHTML = `
      <div class="contentor">
        <div class="rodape__marca">
          <img class="rodape__logo" src="${IMG_BASE}evento/logo-branco.png" alt="${esc(T(EVENTO.nome))}, Peniche" width="800" height="641" loading="lazy" decoding="async">
          <p class="rodape__wordmark">${esc(T(EVENTO.nome))}</p>
        </div>
        <div class="rodape__grelha">
          <div>
            <h2 class="rodape__titulo">${esc(EVENTO.cidade)}, Portugal</h2>
            <p>${formatarCampo(EVENTO.datas, "datas")} · ${formatarCampo(EVENTO.local, "local")}</p>
          </div>
          <nav aria-label="${UI.rodapeNav}">
            <h2 class="rodape__titulo">${UI.navegacao}</h2>
            <ul>${PAGINAS.map((p) => `<li><a href="${p.href}">${T(p.nome)}</a></li>`).join("")}</ul>
          </nav>
          <div>
            <h2 class="rodape__titulo">${UI.contactos}</h2>
            <ul>${contactos.join("")}</ul>
            <h2 class="rodape__titulo">${UI.redes}</h2>
            <ul>${redes}</ul>
          </div>
        </div>
        <div class="rodape__creditos">
          <p><strong>${UI.creditosTitulo}:</strong> ${UI.creditosTexto}</p>
        </div>
        <div class="rodape__nota">
          <p>${UI.notaRodape}</p>
          <button type="button" class="rodape__topo" data-topo>${UI.voltarTopo}</button>
        </div>
      </div>`;

    $("[data-topo]", alvo).addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduzir ? "auto" : "smooth" });
    });
  }

  /* ---------- Campos simples e condicionais ---------- */

  function campos() {
    $$("[data-campo]").forEach((el) => {
      const k = el.dataset.campo;
      const v = obter(k);
      if (v != null) el.innerHTML = formatarCampo(v, k);
    });
  }
  function condicionais() {
    $$("[data-se]").forEach((el) => {
      const v = obter(el.dataset.se);
      const ok = !!v && !porConfirmar(v);
      el.hidden = !ok;
      if (ok && el.tagName === "A") el.href = v;
    });
    $$("[data-se-nao]").forEach((el) => {
      const v = obter(el.dataset.seNao);
      el.hidden = !!v && !porConfirmar(v);
    });
  }

  const seloProvisorio = `<span class="selo selo--provisorio">${UI.provisorio}</span>`;
  const seloProposta = `<span class="selo selo--proposta">${UI.proposta}</span>`;
  const tipoTexto = (t) => T(TIPOS[t]) || t;
  const diaDe = (id) => DIAS.find((d) => d.id === id) || { nome: "", data: "" };

  /* ---------- Contagem decrescente ---------- */

  function contagem() {
    const alvo = $("[data-contagem]");
    if (!alvo) return;
    const d = EVENTO.dataInicio ? new Date(EVENTO.dataInicio + "T10:00:00") : null;
    if (!d || isNaN(d)) { alvo.textContent = UI.contagemPh; return; }
    function tic() {
      const ms = d - new Date();
      if (ms <= 0) { alvo.textContent = UI.comecou; return; }
      const dias = Math.floor(ms / 864e5), horas = Math.floor(ms / 36e5) % 24, mins = Math.floor(ms / 6e4) % 60;
      alvo.innerHTML = `<span class="contagem__rotulo">${UI.faltam}</span>
        <span class="contagem__n">${dias}<small>${UI.dias}</small></span>
        <span class="contagem__n">${horas}<small>${UI.horas}</small></span>
        <span class="contagem__n">${mins}<small>${UI.min}</small></span>`;
    }
    tic(); setInterval(tic, 30000);
  }

  /* ---------- 2. Destaques com fotografia sticky + lista ativa ---------- */

  function destaques() {
    const listaEl = $("[data-destaques]");
    const quadroEl = $("[data-destaques-quadro]");
    const legendaEl = $("[data-destaques-legenda]");
    if (!listaEl) return;

    const itens = ATIVIDADES.filter((a) => a.destaque).slice(0, 3);
    listaEl.innerHTML = itens.map((a, i) => {
      const d = diaDe(a.dia);
      return `
      <li class="destaque-linha${i === 0 ? " ativa" : ""}" data-idx="${i}" data-href="programa.html#${a.id}">
        <h3 class="destaque-linha__titulo"><a href="programa.html#${a.id}">${esc(T(a.titulo))}</a></h3>
        <p class="destaque-linha__resumo">${esc(T(a.resumo))}</p>
        <p class="destaque-linha__quando">${esc(T(d.nome))} · ${formatarCampo(d.data, "datas")} · ${tipoTexto(a.tipo)}${a.provisorio ? ` · ${UI.provisorio}` : ""}</p>
        <p><a class="ligacao-seta" href="programa.html#${a.id}">${UI.verDetalhes}<span class="sr-only"> ${UI.de} ${esc(T(a.titulo))}</span></a></p>
      </li>`;
    }).join("");

    listaEl.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;
      const li = e.target.closest(".destaque-linha[data-href]");
      if (li) location.href = li.dataset.href;
    });

    if (quadroEl) {
      quadroEl.innerHTML = FOTOS_DESTAQUES.map((f, i) =>
        `<img src="${IMG_BASE}${f.file}" alt="${esc(T(f.legenda))}" class="${i === 0 ? "ativa" : ""}" width="1200" height="1500" loading="lazy" decoding="async">`
      ).join("");

      const ativar = (idx) => {
        $$(".destaque-linha", listaEl).forEach((el, k) => el.classList.toggle("ativa", k === idx));
        $$("img", quadroEl).forEach((img, k) => img.classList.toggle("ativa", k === idx));
        if (legendaEl) {
          legendaEl.innerHTML = `<span class="destaques-palco__texto">${esc(T(FOTOS_DESTAQUES[idx].legenda))}</span><span class="destaques-palco__indice">${idx + 1} / ${itens.length}</span>`;
        }
      };
      ativar(0);

      $$(".destaque-linha", listaEl).forEach((el) => {
        const idx = parseInt(el.dataset.idx, 10);
        el.addEventListener("pointerenter", () => ativar(idx));
        el.addEventListener("focusin", () => ativar(idx));
      });
    }
  }

  /* ---------- 3. Passerelle (Lookbook editorial 6 peças) ---------- */

  function passerelle() {
    const alvo = $("[data-passerelle-grelha]");
    if (!alvo) return;
    alvo.innerHTML = LOOKS.map((l, i) => {
      const f = FOTOS_LOOKS[i % FOTOS_LOOKS.length];
      return `
      <figure class="look-carta" data-revelar style="--i:${i % 3}">
        <button type="button" class="look-carta__btn" data-look-idx="${i}" aria-label="${UI.ampliarFoto}: ${esc(T(l.foto))}">
          <div class="look-carta__img">
            <img src="${IMG_BASE}${f.file}" alt="${esc(T(f.alt))}" width="1200" height="1500" loading="lazy" decoding="async">
          </div>
        </button>
        <figcaption class="look-carta__info">
          <div>
            <p class="look-carta__titulo">${esc(T(l.foto))}</p>
            <span>${esc(l.desfile)}</span>
          </div>
          <a href="edicoes.html#ano-${l.ano}">${l.ano} →</a>
        </figcaption>
      </figure>`;
    }).join("");

    let dlg = $("#lightbox-passerelle");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "lightbox-passerelle";
      dlg.className = "lightbox";
      dlg.setAttribute("aria-labelledby", "lightbox-titulo");
      dlg.innerHTML = `<div class="lightbox__interior">
        <button type="button" class="lightbox__fechar" aria-label="${UI.fecharFoto}">×</button>
        <div class="lightbox__media"></div>
        <div class="lightbox__rodape">
          <div><p class="lightbox__titulo" id="lightbox-titulo"></p><p class="lightbox__meta"></p></div>
          <a class="ligacao-seta" href="#"></a>
        </div>
      </div>`;
      document.body.appendChild(dlg);
      const fechar = () => { if (dlg.open) dlg.close(); };
      $(".lightbox__fechar", dlg).addEventListener("click", fechar);
      dlg.addEventListener("click", (e) => { if (e.target === dlg) fechar(); });
    }

    alvo.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-look-idx]");
      if (!btn) return;
      const idx = parseInt(btn.dataset.lookIdx, 10);
      const l = LOOKS[idx];
      const f = FOTOS_LOOKS[idx % FOTOS_LOOKS.length];
      if (!l) return;
      $(".lightbox__media", dlg).innerHTML = `<img class="lightbox__img" src="${esc(IMG_BASE + f.file)}" alt="${esc(T(f.alt))}" width="1200" height="1500">`;
      $(".lightbox__titulo", dlg).textContent = T(l.foto);
      $(".lightbox__meta", dlg).textContent = `${l.desfile} · ${UI.edicao} ${l.ano}`;
      const lnk = $(".lightbox__rodape a", dlg);
      lnk.href = `edicoes.html#ano-${l.ano}`;
      lnk.textContent = `${UI.verEdicao} ${l.ano}`;
      if (typeof dlg.showModal === "function") dlg.showModal();
    });
  }

  /* ---------- 4. Prova social interativa (Cobalto) ---------- */

  function provaInterativa() {
    const anosEl = $("[data-prova-anos]");
    const palcoEl = $("[data-prova-palco]");
    if (!anosEl || !palcoEl) return;

    const edicoesComDados = EDICOES.filter((e) => e.numeros && e.numeros.length);
    let anoSel = edicoesComDados[0]?.ano || "2025";

    anosEl.innerHTML = edicoesComDados.map((e) =>
      `<button type="button" data-ano-btn="${e.ano}" aria-pressed="${e.ano === anoSel}">${e.ano}</button>`
    ).join("");

    const desenhar = (animar) => {
      const ed = edicoesComDados.find((e) => e.ano === anoSel) || edicoesComDados[0];
      const n0 = ed.numeros[0];
      const extras = ed.numeros.slice(1);
      const fontesHtml = ed.fontes.map((f) =>
        `<a href="${FONTES[f].url}" target="_blank" rel="noopener">${esc(FONTES[f].nome)}</a>`
      ).join(" · ");

      palcoEl.innerHTML = `
        <div>
          <p class="prova-hero-num">${esc(T(n0.valor))}</p>
          <p class="prova-hero-rotulo">${esc(T(n0.rotulo))} — ${UI.edicao} ${ed.ano}</p>
        </div>
        <div class="prova-detalhes">
          ${extras.length ? `<div class="prova-extras">${extras.map((x) => `
            <div class="prova-extra"><strong>${esc(T(x.valor))}</strong><span>${esc(T(x.rotulo))}</span></div>`).join("")}</div>` : ""}
          <p class="prova-resumo">${esc(T(ed.datas))} · ${esc(T(ed.local))}</p>
          <p class="prova-fonte">${UI.fonteDe}: ${fontesHtml}</p>
          <a class="ligacao-seta prova-link" href="edicoes.html#ano-${ed.ano}">${UI.verEdicao} ${ed.ano}</a>
        </div>`;

      if (animar && !reduzir) {
        palcoEl.classList.remove("atualizar");
        void palcoEl.offsetWidth;
        palcoEl.classList.add("atualizar");
      }
    };

    anosEl.addEventListener("click", (e) => {
      const b = e.target.closest("[data-ano-btn]");
      if (!b) return;
      anoSel = b.dataset.anoBtn;
      $$("[data-ano-btn]", anosEl).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      desenhar(true);
    });
    desenhar(false);
  }

  /* ---------- 5. Dúvidas (Home = tabela aberta · Subpágina = filtros + acordeão) ---------- */

  function duvidas() {
    $$("[data-duvidas]").forEach((alvo) => {
      const todas = alvo.dataset.duvidas !== "inicio";
      const lista = todas ? DUVIDAS : DUVIDAS.filter((q) => q.inicio);

      if (!todas) {
        alvo.innerHTML = lista.map((q) => `
          <div class="duvida-par" data-revelar>
            <h3>${esc(T(q.pergunta))}</h3>
            <p>${formatarCampo(q.resposta)}</p>
          </div>`).join("");
        return;
      }

      alvo.innerHTML = lista.map((q) => `
        <details class="duvida" data-tema="${esc(T(q.tema))}">
          <summary>
            <span class="duvida__tema">${esc(T(q.tema))}</span>
            <span class="duvida__pergunta">${esc(T(q.pergunta))}</span>
          </summary>
          <div class="duvida__resposta">
            ${q.porConfirmar ? `<p class="selo selo--provisorio">${UI.porConfirmar}</p>` : ""}
            <p>${formatarCampo(q.resposta)}</p>
          </div>
        </details>`).join("");

      const barra = $("[data-duvidas-barra]");
      if (!barra) return;
      const temas = [...new Set(lista.map((q) => T(q.tema)))];
      barra.innerHTML = `
        <div class="filtros" role="group" aria-label="${UI.todosTemas}">
          <button type="button" data-tema-filtro="todos" aria-pressed="true">${UI.todosTemas}</button>
          ${temas.map((t) => `<button type="button" data-tema-filtro="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join("")}
        </div>
        <button type="button" class="botao botao--pequeno" data-expandir-duvidas="false">${UI.abrirTodas}</button>`;

      $$("[data-tema-filtro]", barra).forEach((b) => {
        b.addEventListener("click", () => {
          const sel = b.dataset.temaFiltro;
          $$("[data-tema-filtro]", barra).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          $$(".duvida", alvo).forEach((d) => { d.hidden = sel !== "todos" && d.dataset.tema !== sel; });
        });
      });

      const btnExp = $("[data-expandir-duvidas]", barra);
      btnExp.addEventListener("click", () => {
        const abrir = btnExp.dataset.expandirDuvidas !== "true";
        btnExp.dataset.expandirDuvidas = String(abrir);
        btnExp.textContent = abrir ? UI.fecharTodas : UI.abrirTodas;
        $$(".duvida", alvo).forEach((d) => { if (!d.hidden) d.open = abrir; });
      });
    });
  }

  /* ---------- 6. Blog e Artigo ---------- */

  function cartaoArtigo(a) {
    const f = FASES[a.fase];
    const foto = FOTOS_ARTIGOS[a.slug] || { file: "renda-macro.jpg", alt: a.imagem };
    return `
      <article class="artigo-card">
        <a class="artigo-card__img" href="artigo.html#${a.slug}" tabindex="-1" aria-hidden="true">
          <img src="${IMG_BASE}${foto.file}" alt="${esc(T(foto.alt))}" width="1600" height="1000" loading="lazy" decoding="async">
        </a>
        <div class="artigo-card__corpo">
          <h3 class="artigo-card__titulo"><a href="artigo.html#${a.slug}">${esc(T(a.titulo))}</a></h3>
          <p>${esc(T(a.excerto))}</p>
          <p class="artigo-card__meta"><span class="fase">${T(f.nome)} · ${T(f.objetivo)}</span>${seloProposta}</p>
          <p class="artigo-card__rodape">${esc(T(a.tema))} · ${esc(a.leitura)} ${UI.leitura}</p>
          <p><a class="ligacao-seta" href="artigo.html#${a.slug}">${UI.lerArtigo}</a></p>
        </div>
      </article>`;
  }

  function blogLista() {
    $$("[data-blog]").forEach((alvo) => {
      const limite = parseInt(alvo.dataset.limite || "99", 10);
      alvo.innerHTML = ARTIGOS.slice(0, limite).map(cartaoArtigo).join("");
    });
    const filtros = $("[data-blog-filtros]");
    const grelha = $("[data-blog='todos']");
    if (filtros && grelha) {
      const selecionarFase = (fase) => {
        $$("button", filtros).forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.fase === fase)));
        const lista = ARTIGOS.filter((a) => fase === "todos" || a.fase === fase);
        grelha.innerHTML = lista.map(cartaoArtigo).join("");
        const aviso = $("[data-blog-contagem]");
        if (aviso) aviso.textContent = `${lista.length} ${lista.length === 1 ? UI.proposta1 : UI.propostas}`;
      };
      $$("button", filtros).forEach((b) => b.addEventListener("click", () => selecionarFase(b.dataset.fase)));
      $$("[data-fase-atalho]").forEach((bl) => {
        bl.setAttribute("tabindex", "0");
        const ir = () => {
          selecionarFase(bl.dataset.faseAtalho);
          grelha.scrollIntoView({ behavior: reduzir ? "auto" : "smooth", block: "start" });
        };
        bl.addEventListener("click", ir);
        bl.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ir(); } });
      });
    }
  }

  function artigo() {
    const alvo = $("[data-artigo]");
    if (!alvo) return;
    function mostrar() {
      const slug = (location.hash || "").slice(1);
      const a = ARTIGOS.find((x) => x.slug === slug) || ARTIGOS[0];
      const f = FASES[a.fase];
      const foto = FOTOS_ARTIGOS[a.slug] || { file: "renda-macro.jpg", alt: a.imagem };
      document.title = `${T(a.titulo)} · ${T(EVENTO.nome)}`;
      const corpo = T(a.corpo).map((p) => {
        if (p.startsWith("## ")) return `<h2>${esc(p.slice(3))}</h2>`;
        const limpo = formatarCampo(p);
        return limpo === '<span class="nota-pendente"></span>' ? "" : `<p>${limpo}</p>`;
      }).join("");
      alvo.innerHTML = `
        <div class="contentor contentor--texto artigo__migalha">
          <a class="ligacao-voltar" href="blog.html">${UI.voltarBlog}</a>
        </div>
        <header class="artigo__cabecalho contentor contentor--texto">
          <p class="artigo-card__meta"><span class="fase">${T(f.nome)} · ${T(f.objetivo)}</span>${seloProposta}</p>
          <h1 class="titulo-pagina">${esc(T(a.titulo))}</h1>
          <p class="entrada">${esc(T(a.excerto))}</p>
          <p class="artigo__dados">${esc(T(a.tema))} · ${formatarCampo(a.autor)} · ${formatarCampo(a.data)} · ${esc(a.leitura)} ${UI.leitura}</p>
        </header>
        <div class="contentor contentor--texto">
          <figure class="artigo__foto">
            <img src="${IMG_BASE}${foto.file}" alt="${esc(T(foto.alt))}" width="1600" height="900">
            <figcaption>${esc(T(foto.alt))}</figcaption>
          </figure>
          <div class="artigo__texto">${corpo}</div>
          <aside class="artigo__aviso"><p><strong>${UI.nota}</strong> ${UI.notaArtigo}</p></aside>
          <div class="artigo__rodape-acoes">
            <button type="button" class="botao botao--pequeno" data-copiar-artigo>${UI.copiarLink}</button>
          </div>
        </div>
        <section class="contentor secao-curta" aria-labelledby="mais-artigos">
          <h2 id="mais-artigos" class="titulo-secao" style="margin-bottom:1.5rem">${UI.outrasPropostas}</h2>
          <div class="grelha-artigos grelha-artigos--duas">${ARTIGOS.filter((x) => x !== a).map(cartaoArtigo).join("")}</div>
          <p class="acoes" style="margin-top:1.5rem"><a class="botao botao--secundario" href="blog.html">${UI.verTodas}</a></p>
        </section>`;

      const btnCopiar = $("[data-copiar-artigo]", alvo);
      if (btnCopiar) {
        btnCopiar.addEventListener("click", () => {
          if (navigator.clipboard) navigator.clipboard.writeText(location.href).catch(() => {});
          btnCopiar.textContent = UI.linkCopiado;
          setTimeout(() => { btnCopiar.textContent = UI.copiarLink; }, 1800);
        });
      }
      window.scrollTo(0, 0);
    }
    mostrar();
    addEventListener("hashchange", mostrar);
  }

  /* ---------- Edições anteriores ---------- */

  function edicoes() {
    const alvo = $("[data-edicoes]");
    if (!alvo) return;
    const anos = $("[data-anos]");
    anos.innerHTML = EDICOES.map((e) => `<li><a href="#ano-${e.ano}">${e.ano}</a></li>`).join("");

    const resumo = $("[data-arquivo-resumo]");
    if (resumo) {
      const anosNums = EDICOES.map((e) => +e.ano);
      resumo.innerHTML = `
        <div class="numero"><span class="numero__valor">${EDICOES.length}</span><span class="numero__rotulo">${UI.edicoesDoc}</span></div>
        <div class="numero"><span class="numero__valor">${Math.min(...anosNums)}–${Math.max(...anosNums)}</span><span class="numero__rotulo">${UI.arcoTemporal}</span></div>
        <div class="numero"><span class="numero__valor">${Object.keys(FONTES).length}</span><span class="numero__rotulo">${UI.fontesOficiais}</span></div>
        <div class="numero"><span class="numero__valor">${ANO_INICIO}</span><span class="numero__rotulo">${UI.desdeAno} ${ANO_INICIO}</span></div>
        ${typeof CARTAZES !== "undefined" ? `<div class="numero"><span class="numero__valor">${CARTAZES.length}</span><span class="numero__rotulo">${UI.cartazesOficiais}</span></div>` : ""}`;
    }

    const temCartaz = (ano) => typeof CARTAZES !== "undefined" && CARTAZES.some((c) => c.ano === ano);

    alvo.innerHTML = EDICOES.map((e) => {
      const lista = (arr) => arr.map((x) => `<li>${formatarCampo(x)}</li>`).join("");
      const cartaz = temCartaz(e.ano) ? `
          <button type="button" class="edicao__cartaz" data-cartaz-abrir="${e.ano}" aria-label="${UI.cartazAmpliar} ${e.ano}">
            <img src="${IMG_BASE}evento/cartazes/${e.ano}.jpg" alt="${UI.cartaz} ${e.ano}" width="600" height="850" loading="lazy" decoding="async">
            <span>${UI.cartaz} ${e.ano}</span>
          </button>` : "";
      return `
      <article class="edicao" id="ano-${e.ano}" aria-labelledby="titulo-${e.ano}">
        <header class="edicao__cabecalho">
          <h2 class="edicao__ano" id="titulo-${e.ano}"><span class="sr-only">${UI.edicao} </span>${e.ano}</h2>
          <dl class="edicao__ficha">
            <div><dt>${UI.quando}</dt><dd>${formatarCampo(e.datas)}</dd></div>
            <div><dt>${UI.onde}</dt><dd>${formatarCampo(e.local)}</dd></div>
          </dl>
          ${cartaz}
        </header>
        <div class="edicao__corpo">
          ${e.numeros.length ? `<div class="edicao__numeros" aria-label="${UI.numeros}">${e.numeros.map((n) =>
            `<div class="numero numero--edicao"><span class="numero__valor">${esc(T(n.valor))}</span><span class="numero__rotulo">${esc(T(n.rotulo))}</span></div>`).join("")}</div>` : ""}
          ${e.moda.length ? `<section class="edicao__bloco edicao__bloco--moda"><h3>${UI.passerelle}</h3><ul>${lista(e.moda)}</ul></section>` : ""}
          ${e.destaques.length ? `<section class="edicao__bloco"><h3>${UI.destaques}</h3><ul>${lista(e.destaques)}</ul></section>` : ""}
          <p class="edicao__fontes"><span>${UI.fontes}:</span> ${e.fontes.map((f) =>
            `<a href="${FONTES[f].url}" target="_blank" rel="noopener">${esc(FONTES[f].nome)}</a>`).join(" · ")}</p>
        </div>
      </article>`;
    }).join("");

    const falta = $("[data-anos-falta]");
    if (falta) {
      const conhecidos = new Set(EDICOES.map((e) => e.ano));
      const ultimo = Math.max(...EDICOES.map((e) => +e.ano));
      const lista = [];
      for (let a = +ANO_INICIO; a < ultimo; a++) if (!conhecidos.has(String(a))) lista.push(a);
      const cartazDe = (a) => (typeof CARTAZES !== "undefined" ? CARTAZES.find((c) => c.ano === String(a)) : null);
      falta.innerHTML = `
        <h2 class="titulo-secao">${UI.anosPorDocumentar}</h2>
        <p class="entrada">${UI.desde} ${ANO_INICIO} (<a href="${FONTES.cm2025n.url}" target="_blank" rel="noopener">${esc(FONTES.cm2025n.nome)}</a>). ${UI.anosNotaCartaz}</p>
        ${lista.some(cartazDe) ? `<ul class="anos-cartaz">${lista.filter(cartazDe).map((a) => {
          const c = cartazDe(a);
          return `<li id="ano-${a}"><button type="button" data-cartaz-abrir="${a}" aria-label="${UI.cartazAmpliar} ${a}">
                 <img src="${IMG_BASE}evento/cartazes/${a}.jpg" alt="${UI.cartaz} ${a}" width="300" height="425" loading="lazy" decoding="async">
                 <span>${a}</span><small>${esc(T(c.datas))} · ${UI.cartaz}</small></button></li>`;
        }).join("")}</ul>` : ""}
        <ul class="anos-falta">${lista.filter((a) => !cartazDe(a)).map((a) => `<li><span>${a}</span><small>${UI.semDados}</small></li>`).join("")}</ul>`;
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((ents) => {
        ents.forEach((en) => {
          if (en.isIntersecting) {
            $$("a", anos).forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id));
          }
        });
      }, { rootMargin: "-40% 0px -55% 0px" });
      $$(".edicao", alvo).forEach((el) => io.observe(el));
    }
    if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
  }

  /* ---------- Programa (pesquisa + filtros + roteiro pessoal + diálogo) ---------- */

  function programa() {
    const alvo = $("[data-programa]");
    if (!alvo) return;
    const filtrosTipo = $("[data-filtros-tipo]");
    const filtrosDia = $("[data-filtros-dia]");
    const ferramentas = $("[data-programa-ferramentas]");
    const contagemEl = $("[data-programa-contagem]");
    const dialogo = $("#detalhe-atividade");

    let tipoSel = "todos", diaSel = "todos", textoPesquisa = "", soRoteiro = false, origem = null;
    const CHAVE_ROTEIRO = "mostra-renda-bilros-roteiro";
    let guardadas = new Set();
    try {
      const raw = localStorage.getItem(CHAVE_ROTEIRO);
      if (raw) guardadas = new Set(JSON.parse(raw));
    } catch (_) {}

    const gravarRoteiro = () => {
      try { localStorage.setItem(CHAVE_ROTEIRO, JSON.stringify([...guardadas])); } catch (_) {}
      const btnRot = $("[data-filtro-roteiro]");
      if (btnRot) btnRot.textContent = `${UI.meuRoteiro} (${guardadas.size})`;
    };

    if (ferramentas) {
      ferramentas.innerHTML = `
        <div class="programa__pesquisa">
          <label class="sr-only" for="pesquisa-programa">${UI.pesquisarLabel}</label>
          <input id="pesquisa-programa" type="search" placeholder="${UI.pesquisarPh}">
        </div>
        <div class="programa__acoes-barra">
          <button type="button" class="botao-guardar" data-filtro-roteiro aria-pressed="false">${UI.meuRoteiro} (${guardadas.size})</button>
          <button type="button" class="botao botao--pequeno" data-imprimir>${UI.imprimir}</button>
        </div>`;

      $("#pesquisa-programa", ferramentas).addEventListener("input", (e) => {
        textoPesquisa = e.target.value.trim().toLowerCase();
        desenhar();
      });
      $("[data-filtro-roteiro]", ferramentas).addEventListener("click", (e) => {
        soRoteiro = !soRoteiro;
        e.currentTarget.setAttribute("aria-pressed", String(soRoteiro));
        desenhar();
      });
      $("[data-imprimir]", ferramentas).addEventListener("click", () => window.print());
    }

    filtrosTipo.innerHTML = [`<button type="button" data-tipo="todos" aria-pressed="true">${UI.todos}</button>`]
      .concat(Object.keys(TIPOS).filter((t) => ATIVIDADES.some((a) => a.tipo === t))
        .map((t) => `<button type="button" data-tipo="${t}" aria-pressed="false">${tipoTexto(t)}</button>`)).join("");
    filtrosDia.innerHTML = [`<button type="button" data-dia="todos" aria-pressed="true">${UI.todosDias}</button>`]
      .concat(DIAS.map((d) => `<button type="button" data-dia="${d.id}" aria-pressed="false">${T(d.nome)}</button>`)).join("");

    function desenhar() {
      const lista = ATIVIDADES.filter((a) => {
        if (tipoSel !== "todos" && a.tipo !== tipoSel) return false;
        if (diaSel !== "todos" && a.dia !== diaSel) return false;
        if (soRoteiro && !guardadas.has(a.id)) return false;
        if (textoPesquisa) {
          const hay = `${T(a.titulo)} ${T(a.resumo)} ${T(a.descricao)} ${tipoTexto(a.tipo)}`.toLowerCase();
          if (!hay.includes(textoPesquisa)) return false;
        }
        return true;
      });
      contagemEl.textContent = `${lista.length} ${lista.length === 1 ? UI.atividade : UI.atividades}`;
      const blocos = DIAS.map((d) => {
        const doDia = lista.filter((a) => a.dia === d.id);
        if (!doDia.length) return "";
        return `
          <section class="dia" aria-labelledby="titulo-${d.id}">
            <h2 class="dia__titulo" id="titulo-${d.id}">${T(d.nome)} <span>${formatarCampo(d.data, "datas")}</span></h2>
            <ol class="atividades">${doDia.map((a) => {
              const emRoteiro = guardadas.has(a.id);
              return `
              <li class="atividade" id="${a.id}">
                <p class="atividade__hora">${formatarCampo(a.hora)}</p>
                <div class="atividade__info">
                  <h3 class="atividade__titulo">${esc(T(a.titulo))}</h3>
                  <p>${esc(T(a.resumo))}</p>
                  <p class="atividade__meta"><span class="tipo">${tipoTexto(a.tipo)}</span>${a.provisorio ? seloProvisorio : ""} · <span class="atividade__espaco">${formatarCampo(a.espaco)}</span></p>
                </div>
                <div class="atividade__acoes">
                  <button type="button" class="botao-guardar" data-guardar="${a.id}" aria-pressed="${emRoteiro}">
                    ${emRoteiro ? UI.guardado : UI.guardar}
                  </button>
                  <button type="button" class="botao botao--pequeno" data-detalhe="${a.id}">
                    ${UI.verDetalhes}<span class="sr-only"> ${UI.de} ${esc(T(a.titulo))}</span>
                  </button>
                </div>
              </li>`;
            }).join("")}
            </ol>
          </section>`;
      }).join("");
      alvo.innerHTML = blocos || `<p class="vazio">${UI.vazio} <button type="button" class="ligacao" data-limpar>${UI.mostrarTodas}</button></p>`;
    }
    const escolher = (grupo, attr, v) => $$("button", grupo).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset[attr] === v)));

    filtrosTipo.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; tipoSel = b.dataset.tipo; escolher(filtrosTipo, "tipo", tipoSel); desenhar(); });
    filtrosDia.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; diaSel = b.dataset.dia; escolher(filtrosDia, "dia", diaSel); desenhar(); });

    function alternarGuardar(id) {
      if (guardadas.has(id)) guardadas.delete(id);
      else guardadas.add(id);
      gravarRoteiro();
      desenhar();
    }

    function abrir(id) {
      const a = ATIVIDADES.find((x) => x.id === id);
      if (!a || !dialogo) return;
      const d = diaDe(a.dia);
      const emRoteiro = guardadas.has(a.id);
      $(".dialogo__conteudo", dialogo).innerHTML = `
        <p class="atividade__meta"><span class="tipo">${tipoTexto(a.tipo)}</span>${a.provisorio ? seloProvisorio : ""}</p>
        <h2 id="detalhe-titulo" class="dialogo__titulo">${esc(T(a.titulo))}</h2>
        <dl class="ficha">
          <div><dt>${UI.quando}</dt><dd>${esc(T(d.nome))} · ${formatarCampo(d.data, "datas")} · ${formatarCampo(a.hora)}</dd></div>
          <div><dt>${UI.onde}</dt><dd>${formatarCampo(a.espaco)}</dd></div>
          <div><dt>${UI.paraQuem}</dt><dd>${esc(T(a.publico))}</dd></div>
          <div><dt>${UI.inscricao}</dt><dd>${formatarCampo(a.inscricao)}</dd></div>
        </dl>
        <p>${formatarCampo(a.descricao)}</p>
        <div class="acoes">
          <a class="botao" href="como-chegar.html">${UI.comoChegar}</a>
          <a class="botao botao--secundario" href="visitar.html#participar">${UI.condicoes}</a>
          <button type="button" class="botao-guardar" data-dialogo-guardar="${a.id}" aria-pressed="${emRoteiro}">${emRoteiro ? UI.guardado : UI.guardar}</button>
          <button type="button" class="botao botao--pequeno" data-copiar-ativ="${a.id}">${UI.copiarLink}</button>
        </div>`;

      $("[data-dialogo-guardar]", dialogo).addEventListener("click", (e) => {
        alternarGuardar(a.id);
        const em = guardadas.has(a.id);
        e.currentTarget.setAttribute("aria-pressed", String(em));
        e.currentTarget.textContent = em ? UI.guardado : UI.guardar;
      });
      $("[data-copiar-ativ]", dialogo).addEventListener("click", (e) => {
        const url = location.href.split("#")[0] + "#" + a.id;
        if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
        e.currentTarget.textContent = UI.linkCopiado;
        setTimeout(() => { e.currentTarget.textContent = UI.copiarLink; }, 1800);
      });

      if (typeof dialogo.showModal === "function") dialogo.showModal(); else dialogo.setAttribute("open", "");
      $(".dialogo__fechar", dialogo).focus();
    }
    function fecharDialogo() {
      if (typeof dialogo.close === "function") dialogo.close(); else dialogo.removeAttribute("open");
      if (origem) origem.focus();
    }
    alvo.addEventListener("click", (e) => {
      const g = e.target.closest("[data-guardar]");
      if (g) { alternarGuardar(g.dataset.guardar); return; }
      const b = e.target.closest("[data-detalhe]");
      if (b) { origem = b; abrir(b.dataset.detalhe); return; }
      if (e.target.closest("[data-limpar]")) {
        tipoSel = diaSel = "todos"; textoPesquisa = ""; soRoteiro = false;
        const inp = $("#pesquisa-programa"); if (inp) inp.value = "";
        const btnRot = $("[data-filtro-roteiro]"); if (btnRot) btnRot.setAttribute("aria-pressed", "false");
        escolher(filtrosTipo, "tipo", "todos"); escolher(filtrosDia, "dia", "todos");
        desenhar();
      }
    });
    if (dialogo) {
      $(".dialogo__fechar", dialogo).setAttribute("aria-label", UI.fechar);
      $(".dialogo__fechar", dialogo).addEventListener("click", fecharDialogo);
      dialogo.addEventListener("click", (e) => { if (e.target === dialogo) fecharDialogo(); });
      dialogo.addEventListener("cancel", (e) => { e.preventDefault(); fecharDialogo(); });
    }
    function lerHash() {
      const h = (location.hash || "").slice(1);
      if (TIPOS[h]) { tipoSel = h; escolher(filtrosTipo, "tipo", h); }
      desenhar();
      const a = ATIVIDADES.find((x) => x.id === h);
      if (a) {
        const el = document.getElementById(a.id);
        if (el) el.scrollIntoView({ block: "center" });
        origem = el ? $("[data-detalhe]", el) : null;
        abrir(a.id);
      }
    }
    lerHash();
    addEventListener("hashchange", lerHash);
  }

  /* ---------- Sobre: Tear interativo + Anatomia dos 4 elementos ---------- */

  function rendaAnimada() {
    const cv = $("[data-renda]");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const corFio = "#7e808a", corFioClaro = "#d2d3d8", corAzul = "#12294c", corPino = "#0e0e10", corMadeira = "#9c7046";
    let padrao = "torchon", pausado = false, L2 = 0, A2 = 0, dpr = 1, inicio = 0, pausaAcum = 0, pausaEm = 0;
    let visivel = true, raf = 0, ponteiroX = -999, ponteiroAtivo = false;
    const S = 28, DURACAO = 6800;

    const ctrl = $("[data-renda-controles]");
    if (ctrl) {
      ctrl.innerHTML = `
        <div class="heroi__padroes" role="group" aria-label="${UI.ariaPadroes}">
          <button type="button" data-padrao="torchon" aria-pressed="true">${UI.padraoTorchon}</button>
          <button type="button" data-padrao="tranca" aria-pressed="false">${UI.padraoTranca}</button>
          <button type="button" data-padrao="rosa" aria-pressed="false">${UI.padraoRosa}</button>
        </div>
        <div class="heroi__acoes-tela">
          <button type="button" data-pausar aria-pressed="false">${UI.pausarTear}</button>
          <button type="button" data-recomecar>${UI.recomecarTear}</button>
        </div>`;

      $$("[data-padrao]", ctrl).forEach((b) => {
        b.addEventListener("click", () => {
          padrao = b.dataset.padrao;
          $$("[data-padrao]", ctrl).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          desenhar(performance.now());
        });
      });

      const btnPausa = $("[data-pausar]", ctrl);
      if (reduzir) btnPausa.hidden = true;
      else btnPausa.addEventListener("click", () => {
        pausado = !pausado;
        btnPausa.setAttribute("aria-pressed", String(pausado));
        btnPausa.textContent = pausado ? UI.retomarTear : UI.pausarTear;
        if (pausado) { pausaEm = performance.now(); cancelAnimationFrame(raf); }
        else { pausaAcum += performance.now() - pausaEm; raf = requestAnimationFrame(ciclo); }
      });

      $("[data-recomecar]", ctrl).addEventListener("click", () => {
        inicio = performance.now(); pausaAcum = 0;
        if (pausado && !reduzir) {
          pausado = false; btnPausa.setAttribute("aria-pressed", "false"); btnPausa.textContent = UI.pausarTear;
          raf = requestAnimationFrame(ciclo);
        } else desenhar(performance.now());
      });
    }

    cv.addEventListener("pointermove", (e) => {
      const r = cv.getBoundingClientRect(); ponteiroX = e.clientX - r.left; ponteiroAtivo = true;
      if (pausado || reduzir) desenhar(performance.now());
    });
    cv.addEventListener("pointerleave", () => { ponteiroAtivo = false; });

    function medir() {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      L2 = r.width; A2 = r.height;
      cv.width = Math.round(L2 * dpr); cv.height = Math.round(A2 * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function desenhar(t) {
      if (!L2 || !A2) return;
      const tEf = t - pausaAcum;
      const p = reduzir ? 1 : Math.min(1, Math.max(0, (tEf - inicio) / DURACAO));
      const facil = 1 - Math.pow(1 - p, 3);
      const borda = 28 + facil * (A2 * 0.68 - 28);
      ctx.clearRect(0, 0, L2, A2);

      ctx.fillStyle = corFioClaro;
      for (let y = 14; y < A2 * 0.74; y += S / 2) {
        const desloc = (Math.round(y / (S / 2)) % 2) * (S / 2);
        for (let x = desloc + 14; x < L2 - 10; x += S) { ctx.beginPath(); ctx.arc(x, y, 0.9, 0, Math.PI * 2); ctx.fill(); }
      }

      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, L2, borda); ctx.clip();
      ctx.lineWidth = 0.95; ctx.strokeStyle = corFio;
      for (let k = -A2; k < L2 + A2; k += S) {
        ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k + A2, A2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k - A2, A2); ctx.stroke();
      }
      ctx.strokeStyle = corAzul; ctx.lineWidth = 1.5;
      if (padrao === "torchon") {
        const meio = L2 * 0.5;
        for (let f = 0; f < 2; f++) {
          ctx.beginPath();
          for (let y = 0; y <= borda; y += 4) { const x = meio + Math.sin(y / 18 + f * Math.PI) * 8; y === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
      } else if (padrao === "tranca") {
        [0.28, 0.5, 0.72].forEach((pos, idx) => {
          const cx = L2 * pos;
          for (let f = 0; f < 2; f++) {
            ctx.beginPath();
            for (let y = 0; y <= borda; y += 4) { const x = cx + Math.sin(y / 15 + f * Math.PI + idx) * 10; y === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
            ctx.stroke();
          }
        });
      } else {
        for (let y = S * 1.5; y < borda; y += S * 3) {
          for (let x = S * 2; x < L2 - S; x += S * 3.5) {
            ctx.beginPath(); ctx.arc(x, y, S * 0.68, 0, Math.PI * 2); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(x - S * 0.68, y); ctx.lineTo(x + S * 0.68, y); ctx.moveTo(x, y - S * 0.68); ctx.lineTo(x, y + S * 0.68); ctx.stroke();
          }
        }
      }
      ctx.fillStyle = corPino;
      for (let y = 14; y < borda; y += S / 2) {
        const desloc = (Math.round(y / (S / 2)) % 2) * (S / 2);
        for (let x = desloc + 14; x < L2 - 10; x += S) { ctx.beginPath(); ctx.arc(x, y, 1.65, 0, Math.PI * 2); ctx.fill(); }
      }
      ctx.restore();

      const balancoBase = reduzir ? 0 : Math.sin(tEf / 850);
      for (let x = S / 2 + 6, i = 0; x < L2 - 12; x += S, i++) {
        let empurrao = 0;
        if (ponteiroAtivo) { const dist = x - ponteiroX; if (Math.abs(dist) < 70) empurrao = Math.sign(dist || 1) * (1 - Math.abs(dist) / 70) * 14; }
        const osc = balancoBase * (2.2 + (i % 3)) * (i % 2 ? 1 : -1) + empurrao;
        const comp = 30 + (i % 4) * 8, bx = x + osc, by = borda + comp;
        ctx.strokeStyle = i % 5 === 2 ? corAzul : corFio; ctx.lineWidth = i % 5 === 2 ? 1.25 : 0.9;
        ctx.beginPath(); ctx.moveTo(x, borda); ctx.quadraticCurveTo(x + osc * 0.35, borda + comp * 0.5, bx, by); ctx.stroke();
        ctx.save(); ctx.translate(bx, by); ctx.rotate(osc * 0.018);
        ctx.fillStyle = corMadeira; ctx.beginPath(); ctx.ellipse(0, 4, 2.3, 4.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = i % 5 === 2 ? corAzul : "#e6e6e2"; ctx.fillRect(-2, 8, 4, 7);
        ctx.fillStyle = corMadeira; ctx.beginPath(); ctx.ellipse(0, 23, 4.3, 10, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    function ciclo(t) { if (!inicio) inicio = t; desenhar(t); if (!reduzir && visivel && !pausado) raf = requestAnimationFrame(ciclo); }
    medir(); desenhar(performance.now());
    if (!reduzir) {
      raf = requestAnimationFrame(ciclo);
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(([e]) => {
          visivel = e.isIntersecting;
          if (visivel && !pausado) { cancelAnimationFrame(raf); raf = requestAnimationFrame(ciclo); }
        }).observe(cv);
      }
    }
    let tm;
    addEventListener("resize", () => { clearTimeout(tm); tm = setTimeout(() => { medir(); desenhar(performance.now()); }, 120); });
  }

  function anatomiaRenda() {
    const alvo = $("[data-anatomia]");
    if (!alvo) return;
    const pecas = {
      pt: [
        { id: "almofada", nome: "Almofada", resumo: "A base firme onde assenta o trabalho. Dá inclinação e apoio para que os fios fiquem tensos enquanto as mãos cruzam os pares." },
        { id: "pique", nome: "Pique", resumo: "Cartão perfurado com o desenho da renda. Cada furo marca exatamente onde o ponto nasce." },
        { id: "alfinetes", nome: "Alfinetes", resumo: "Espetados nos furos do pique, seguram os cruzamentos e mantêm a geometria da rede enquanto a renda avança." },
        { id: "bilros", nome: "Bilros", resumo: "Pequenas peças de madeira torneada que guardam o fio e funcionam como pesos manuseados aos pares." }
      ],
      en: [
        { id: "almofada", nome: "Pillow", resumo: "The firm cushioned base that supports the work and keeps the threads taut as hands cross and twist pairs." },
        { id: "pique", nome: "Pricking", resumo: "A patterned card pierced with tiny holes. Each hole marks the exact position where a stitch is formed." },
        { id: "alfinetes", nome: "Pins", resumo: "Placed into the pricking holes, pins hold each crossing in place while the lace grows row by row." },
        { id: "bilros", nome: "Bobbins", resumo: "Turned wooden spools that hold the thread and act as balanced weights worked in pairs." }
      ]
    }[L];

    let ativa = pecas[0].id;
    alvo.innerHTML = `
      <div class="anatomia__grelha">
        <div class="anatomia__diagrama">
          <svg viewBox="0 0 360 280" fill="none" role="img" aria-label="${UI.anatomiaTitulo}">
            <g class="anatomia__peca" data-peca="almofada">
              <ellipse cx="180" cy="128" rx="124" ry="96" fill="#ffffff" stroke="#12294c" stroke-width="2"/>
            </g>
            <g class="anatomia__peca" data-peca="pique">
              <rect x="128" y="64" width="104" height="128" fill="#f1efea" stroke="#52515a" stroke-width="1.5"/>
              <path d="M144 90 L180 126 L216 90 M144 126 L180 162 L216 126" stroke="#12294c" stroke-width="1.5"/>
            </g>
            <g class="anatomia__peca" data-peca="alfinetes">
              <circle cx="144" cy="90" r="4" fill="#0e0e10"/><circle cx="216" cy="90" r="4" fill="#0e0e10"/>
              <circle cx="180" cy="126" r="4" fill="#0e0e10"/><circle cx="144" cy="126" r="4" fill="#0e0e10"/>
              <circle cx="216" cy="126" r="4" fill="#0e0e10"/><circle cx="180" cy="162" r="4" fill="#0e0e10"/>
            </g>
            <g class="anatomia__peca" data-peca="bilros">
              <path d="M150 175 L118 228 M170 175 L156 232 M190 175 L204 232 M210 175 L242 228" stroke="#4b4d56" stroke-width="1.3"/>
              <ellipse cx="116" cy="242" rx="6" ry="15" fill="#9c7046"/><ellipse cx="155" cy="246" rx="6" ry="15" fill="#9c7046"/>
              <ellipse cx="205" cy="246" rx="6" ry="15" fill="#9c7046"/><ellipse cx="244" cy="242" rx="6" ry="15" fill="#9c7046"/>
            </g>
          </svg>
        </div>
        <div class="anatomia__painel">
          <h3 style="font-size:var(--t-lead)">${UI.anatomiaTitulo}</h3>
          <div class="anatomia__botoes" role="tablist" aria-label="${UI.anatomiaTitulo}">
            ${pecas.map((p) => `<button type="button" role="tab" data-tab-peca="${p.id}" aria-selected="${p.id === ativa}">${p.nome}</button>`).join("")}
          </div>
          <div class="anatomia__detalhe" role="tabpanel" data-anatomia-texto></div>
        </div>
      </div>`;

    const atualizar = () => {
      const p = pecas.find((x) => x.id === ativa) || pecas[0];
      $("[data-anatomia-texto]", alvo).innerHTML = `<h3>${p.nome}</h3><p>${p.resumo}</p>`;
      $$("[data-tab-peca]", alvo).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tabPeca === ativa)));
      $$("[data-peca]", alvo).forEach((g) => {
        g.classList.toggle("ativa", g.dataset.peca === ativa);
        g.classList.toggle("inativa", g.dataset.peca !== ativa);
      });
    };

    $$("[data-tab-peca]", alvo).forEach((b) => b.addEventListener("click", () => { ativa = b.dataset.tabPeca; atualizar(); }));
    $$("[data-peca]", alvo).forEach((g) => g.addEventListener("click", () => { ativa = g.dataset.peca; atualizar(); }));
    atualizar();
  }

  /* ---------- Contactos & Formulário ---------- */

  function contactos() {
    const alvo = $("[data-contactos]");
    if (!alvo) return;
    const c = EVENTO.contactos;
    alvo.innerHTML = [[UI.email, c.email], [UI.telefone, c.telefone], [UI.morada, c.morada], [UI.site, c.site]]
      .map(([rot, v]) => `
      <div class="ficha-contacto"><dt>${rot}</dt>
        <dd>${v ? `<span class="selecionavel">${esc(v)}</span>` : `<span class="nota-pendente">${UI.aAnunciar}</span>`}</dd></div>`).join("");
    const redes = $("[data-redes]");
    if (redes) redes.innerHTML = EVENTO.redes.length
      ? EVENTO.redes.map((r) => `<li><a class="botao botao--secundario" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.nome)}</a></li>`).join("")
      : `<li class="nota-pendente">${UI.redesPh}</li>`;
  }

  function formularios() {
    $$("form[data-demo]").forEach((f) => f.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = $(".form__mensagem", f);
      const email = $("input[type='email']", f);
      const consent = $("input[type='checkbox']", f);
      if (!msg) return;
      msg.classList.remove("form__mensagem--erro");
      if (email && (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()))) {
        msg.hidden = false; msg.classList.add("form__mensagem--erro"); msg.textContent = UI.erroEmail; email.focus(); return;
      }
      if (consent && !consent.checked) {
        msg.hidden = false; msg.classList.add("form__mensagem--erro"); msg.textContent = UI.erroConsent; consent.focus(); return;
      }
      msg.hidden = false; msg.textContent = UI.demo;
    }));
  }

  /* ---------- Cartazes oficiais (pista horizontal + lightbox) ---------- */

  function lightboxCartaz() {
    let dlg = $("#lightbox-cartaz");
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.id = "lightbox-cartaz";
    dlg.className = "lightbox lightbox--cartaz";
    dlg.setAttribute("aria-labelledby", "lightbox-cartaz-titulo");
    dlg.innerHTML = `<div class="lightbox__interior">
      <button type="button" class="lightbox__fechar" aria-label="${UI.fecharFoto}">×</button>
      <div class="lightbox__media"></div>
      <div class="lightbox__rodape">
        <div><p class="lightbox__titulo" id="lightbox-cartaz-titulo"></p><p class="lightbox__meta"></p></div>
        <div class="lightbox__nav">
          <button type="button" class="cartazes__seta" data-lb-ant aria-label="←">←</button>
          <button type="button" class="cartazes__seta" data-lb-seg aria-label="→">→</button>
          <a class="ligacao-seta" href="#"></a>
        </div>
      </div>
    </div>`;
    document.body.appendChild(dlg);
    const fechar = () => { if (dlg.open) dlg.close(); };
    $(".lightbox__fechar", dlg).addEventListener("click", fechar);
    dlg.addEventListener("click", (e) => { if (e.target === dlg) fechar(); });
    return dlg;
  }

  function abrirCartaz(ano) {
    if (typeof CARTAZES === "undefined") return;
    const dlg = lightboxCartaz();
    const ordem = [...CARTAZES].reverse();
    const idx = ordem.findIndex((c) => c.ano === ano);
    if (idx < 0) return;
    const mostrar = (i) => {
      const c = ordem[(i + ordem.length) % ordem.length];
      dlg.dataset.ano = c.ano;
      const ed = EDICOES.find((e) => e.ano === c.ano);
      $(".lightbox__media", dlg).innerHTML = `<img class="lightbox__img" src="${IMG_BASE}evento/cartazes/${c.ano}.jpg" alt="${UI.cartaz} ${c.ano}">`;
      $(".lightbox__titulo", dlg).textContent = `${UI.cartaz} ${c.ano}`;
      $(".lightbox__meta", dlg).textContent = `${T(c.datas)} ${c.ano} · Peniche${ed ? "" : " · " + UI.cartazSemFicha}`;
      const a = $(".lightbox__rodape a", dlg);
      a.href = `edicoes.html#ano-${c.ano}`;
      a.textContent = ed ? `${UI.verEdicao} ${c.ano}` : UI.verArquivo;
    };
    $("[data-lb-ant]", dlg).onclick = () => mostrar(ordem.findIndex((c) => c.ano === dlg.dataset.ano) - 1);
    $("[data-lb-seg]", dlg).onclick = () => mostrar(ordem.findIndex((c) => c.ano === dlg.dataset.ano) + 1);
    dlg.onkeydown = (e) => {
      if (e.key === "ArrowLeft") $("[data-lb-ant]", dlg).click();
      if (e.key === "ArrowRight") $("[data-lb-seg]", dlg).click();
    };
    mostrar(idx);
    if (typeof dlg.showModal === "function" && !dlg.open) dlg.showModal();
  }

  function cartazes() {
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cartaz-abrir]");
      if (b) abrirCartaz(b.dataset.cartazAbrir);
    });

    const pista = $("[data-cartazes]");
    if (!pista || typeof CARTAZES === "undefined") return;
    const lista = [...CARTAZES].reverse();
    pista.innerHTML = `<ol class="cartazes__lista">${lista.map((c, i) => `
      <li class="cartaz" style="--i:${i}">
        <button type="button" class="cartaz__btn" data-cartaz-abrir="${c.ano}" aria-label="${UI.cartazAmpliar} ${c.ano}, ${esc(T(c.datas))}">
          <span class="cartaz__papel"><img src="${IMG_BASE}evento/cartazes/${c.ano}.jpg" alt="" width="600" height="850" loading="${i < 4 ? "eager" : "lazy"}" decoding="async" draggable="false"></span>
          <span class="cartaz__legenda"><span class="cartaz__ano">${c.ano}</span><span class="cartaz__datas">${esc(T(c.datas))}</span></span>
        </button>
      </li>`).join("")}</ol>`;

    const barra = $("[data-cartazes-progresso]");
    const passo = () => { const c = $(".cartaz", pista); return c ? c.getBoundingClientRect().width + 24 : 300; };
    const progresso = () => {
      const max = pista.scrollWidth - pista.clientWidth;
      if (barra) barra.style.transform = `scaleX(${max > 0 ? Math.max(0.06, pista.scrollLeft / max) : 1})`;
    };
    pista.addEventListener("scroll", progresso, { passive: true });
    progresso();
    const ant = $("[data-cartazes-ant]"), seg = $("[data-cartazes-seg]");
    if (ant) ant.addEventListener("click", () => pista.scrollBy({ left: -passo() * 2, behavior: reduzir ? "auto" : "smooth" }));
    if (seg) seg.addEventListener("click", () => pista.scrollBy({ left: passo() * 2, behavior: reduzir ? "auto" : "smooth" }));
    pista.addEventListener("keydown", (e) => {
      if (e.target !== pista) return;
      if (e.key === "ArrowRight") { e.preventDefault(); pista.scrollBy({ left: passo(), behavior: "smooth" }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); pista.scrollBy({ left: -passo(), behavior: "smooth" }); }
    });

    // Arrastar com o rato (o toque usa o scroll nativo)
    let x0 = 0, s0 = 0, arrastou = false, ativo = false;
    pista.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      ativo = true; arrastou = false; x0 = e.clientX; s0 = pista.scrollLeft;
    });
    addEventListener("pointermove", (e) => {
      if (!ativo) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 5) { arrastou = true; pista.classList.add("a-arrastar"); }
      if (arrastou) pista.scrollLeft = s0 - dx;
    });
    addEventListener("pointerup", () => { ativo = false; pista.classList.remove("a-arrastar"); });
    pista.addEventListener("click", (e) => { if (arrastou) { e.stopPropagation(); e.preventDefault(); arrastou = false; } }, true);

    // Inclinação subtil do cartaz em direção ao cursor
    if (!reduzir && matchMedia("(hover: hover) and (pointer: fine)").matches) {
      $$(".cartaz__btn", pista).forEach((b) => {
        const papel = $(".cartaz__papel", b);
        b.addEventListener("pointermove", (e) => {
          if (ativo) return;
          const r = b.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
          papel.style.transform = `translateY(-10px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg)`;
          papel.style.setProperty("--brilho-x", `${((px + 0.5) * 100).toFixed(1)}%`);
          papel.style.setProperty("--brilho-y", `${((py + 0.5) * 100).toFixed(1)}%`);
        });
        b.addEventListener("pointerleave", () => { papel.style.transform = ""; });
      });
    }
  }

  /* ---------- Herói: parallax subtil do retrato ---------- */

  function heroiMovimento() {
    const ret = $("[data-parallax]");
    const heroi = $(".heroi");
    if (!ret || !heroi || reduzir) return;
    let pedido = 0;
    const atualizar = () => {
      pedido = 0;
      const y = Math.min(scrollY, innerHeight);
      ret.style.setProperty("--py", `${(y * -0.12).toFixed(1)}px`);
      heroi.style.setProperty("--bgy", `${(y * 0.18).toFixed(1)}px`);
    };
    addEventListener("scroll", () => { if (!pedido) pedido = requestAnimationFrame(atualizar); }, { passive: true });
    atualizar();
  }

  /* ---------- FAQ: dados estruturados (FAQPage) ---------- */

  function faqSchema() {
    if (paginaAtual !== "duvidas" || typeof DUVIDAS === "undefined") return;
    const limpar = (v) => String(T(v) ?? "").replace(/\[[^\]]+\]/g, UI.aAnunciar);
    const dados = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: L === "pt" ? "pt-PT" : "en",
      mainEntity: DUVIDAS.map((q) => ({
        "@type": "Question",
        name: limpar(q.pergunta),
        acceptedAnswer: { "@type": "Answer", text: limpar(q.resposta) }
      }))
    };
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(dados);
    document.head.appendChild(s);
  }

  /* ---------- Revelar com scroll ---------- */

  function revelar() {
    if (reduzir) return;
    const els = $$("[data-revelar]");
    const marcar = () => {
      const limite = innerHeight + 320;
      els.forEach((el) => {
        if (el.classList.contains("por-revelar") && el.getBoundingClientRect().top <= limite) {
          el.classList.add("revelado");
        }
      });
    };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((ents) => ents.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("revelado"); io.unobserve(en.target); }
      }), { rootMargin: "320px 0px 320px 0px" });
      els.forEach((el) => {
        if (el.getBoundingClientRect().top > innerHeight + 120) {
          el.classList.add("por-revelar");
          io.observe(el);
        }
      });
      addEventListener("scroll", marcar, { passive: true });
    }
  }

  /* ---------- Arranque ---------- */

  cabecalho(); rodape(); campos(); condicionais();
  contagem(); destaques(); passerelle(); provaInterativa();
  edicoes(); duvidas(); blogLista(); artigo(); programa();
  rendaAnimada(); anatomiaRenda(); contactos(); formularios();
  cartazes(); heroiMovimento(); faqSchema(); revelar();
})();
