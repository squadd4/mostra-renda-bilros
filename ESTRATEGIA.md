# Estratégia do site: Mostra Internacional de Renda de Bilros

Documento de apoio ao trabalho académico (Comunicação Digital no Turismo, Aula 4 "Website e blog do evento"). Não faz parte das páginas para visitantes.

## 1. Estratégia em resumo

- **Objetivo do site:** divulgar a Mostra, despertar interesse pela renda de bilros e ajudar a planear a visita.
- **Função principal:** INFORMAR. O programa, a data, o local e as informações práticas estão sempre a um toque de distância (primeiro ecrã da página inicial, menu e rodapé).
- **Funções de apoio:**
  - *Convencer*: destaques, prova social (fotografias, testemunhos e números verificados) e a página Sobre, que explica a técnica e o valor cultural.
  - *Converter*: botões de bilhetes e inscrições que só aparecem se existirem (`bilhetesUrl`, `inscricoesUrl`). Nunca se simula uma compra ou inscrição.
  - *Reter*: blog antes, durante e depois, memórias de edições anteriores e newsletter (demonstrativa até haver integração).

### Personas (hipóteses a validar)

| Persona | Quem é | O que procura | Onde está a resposta |
|---|---|---|---|
| Principal | Visitante interessado em cultura e tradições, consulta no telemóvel | Quando e onde, o que ver, como chegar | Início, Programa, Como chegar, FAQ |
| Secundária | Rendilheira, artesão ou entusiasta | Demonstrações, encontros, oficinas, como participar | Programa (filtros), Visitar e participar (bloco para artesãos), Blog |

### Necessidades prioritárias e resposta do site

1. **Saber quando e onde acontece:** bloco "Quando / Onde / Entrada" no primeiro ecrã, repetido no rodapé de todas as páginas.
2. **Descobrir o que pode ver e fazer:** destaques na página inicial e programa por dias, com filtros por tipo e detalhes de cada atividade.
3. **Perceber como chegar e participar:** páginas Como chegar e Visitar e participar, ligadas a partir do herói e de cada atividade.

### Dispersão de informação (hipótese)

O diagnóstico do grupo não foi incluído neste trabalho. **Se** a fraqueza identificada for a dispersão de informação (dados repartidos por agenda municipal, notícias, PDF do programa e redes sociais), a estrutura proposta responde-lhe assim:

- um só lugar para as informações essenciais, visível no primeiro ecrã;
- o programa em página própria e filtrável, em vez de um PDF;
- dúvidas práticas reunidas numa página, com respostas por confirmar assinaladas;
- todos os dados num único ficheiro (`js/conteudo.js`), o que evita versões diferentes do mesmo dado em páginas diferentes.

## 2. Mapa do site

```
Início                (PT na raiz · EN em en/, com seletor PT / EN em todas as páginas)
├── Programa ─────────── detalhes de cada atividade (janela)
├── Edições ──────────── arquivo das edições anteriores (2011–2026), com fontes
├── Visitar e participar
├── Como chegar
├── FAQ (perguntas frequentes)
├── Blog ─────────────── artigo (3 propostas editoriais)
├── Sobre
└── Contactos (inclui newsletter demonstrativa)
```

## 3. Objetivo e ação principal de cada página

| Página | Persona | Ação principal | Argumento | Botão principal |
|---|---|---|---|---|
| Início | Visitante (principal) | Consultar o programa | Datas, local e destaques num só ecrã | **Explorar o programa** |
| Programa | Visitante e artesão | Consultar os detalhes de uma atividade | Saber o que acontece, quando e onde, e se precisa de inscrição | **Ver detalhes** |
| Edições | Ambas | Explorar uma edição anterior e voltar ao programa | Prova do valor e da dimensão internacional, com dados verificados | **Explorar o programa** (chamada final) |
| Visitar e participar | Visitante; bloco para artesãos | Ver as oficinas e as condições de participação | Condições de entrada e participação reunidas, sem surpresas | **Ver oficinas no programa** |
| Como chegar | Visitante | Abrir o local no mapa | Morada, transportes, estacionamento e acessibilidade | **Abrir no Google Maps** (só com local confirmado) |
| FAQ | Visitante, famílias | Encontrar uma resposta e, se faltar, contactar | Respostas curtas às perguntas mais comuns | **Contactar a organização** |
| Blog | Ambas | Ler um artigo | Conhecer a técnica, as pessoas e os bastidores | **Ler artigo** (título do cartão) |
| Sobre | Ambas, sobretudo a secundária | Ver as demonstrações | Perceber o valor cultural da renda de bilros | **Ver demonstrações no programa** |
| Contactos | Ambas | Contactar ou subscrever a newsletter | Canal oficial para dúvidas e novidades | **Subscrever a newsletter** (demonstrativo) |

## 4. Página inicial: verificação dos seis elementos

1. **Mensagem principal:** nome como assinatura tipográfica, imagem forte (espaço reservado) e frase curta. ✔
2. **Data e local:** bloco "Quando / Onde / Entrada" no primeiro ecrã, com campos `[DATA DA EDIÇÃO]` e `[LOCAL]`. ✔
3. **Botão principal:** "Explorar o programa", maior e preenchido. "Como chegar" é uma ligação secundária. ✔
4. **Destaques:** três atividades marcadas como "Exemplo provisório". ✔
5. **Prova social:** galeria, testemunho e números, todos como espaços a preencher com dados verificados. ✔
6. **FAQ:** quatro perguntas à vista e ligação "Ver a FAQ completa". ✔

Extra: seleção de três artigos do blog e rodapé com navegação e contactos.

## 4b. Moda como fio condutor (versão 2)

- Conceito: o site lê-se como uma revista de moda. Cada edição é apresentada como uma "coleção".
- Base factual: os desfiles **Rendas na Moda** (com o MODATEX, documentados desde 2011) e **enLACEs** (criações locais com renda de Peniche), confirmados nas fontes da página Edições.
- Na página inicial: secção noturna "Da almofada à passerelle", com carrossel de coordenados (espaços para fotografias autorizadas).
- Movimento: renda de bilros desenhada em direto no herói (fios, alfinetes e bilros a balançar), faixa de anos em movimento, fio de leitura no topo, carrossel e entrada suave das secções. Tudo para quem pede movimento reduzido.
- Contagem decrescente pronta: ativa-se ao preencher `dataInicio` em `js/conteudo.js`.

## 4c. Versão 3: imagens reais do evento

- Herói com fotografia da Mostra (renda em construção na almofada) e retrato com véu de renda; selo circular e logótipo oficial no cabeçalho e no rodapé.
- Nova secção "A Mostra em cartaz": os 14 cartazes oficiais (2011–2026) numa pista horizontal com ampliação. Reforça a prova social (bloco 5).
- Página Edições: cada edição mostra o seu cartaz; os anos 2012, 2014 e 2016–2019 passam a ter datas lidas no cartaz oficial.
- "Dúvidas" passa a "FAQ" no menu, na página inicial e na página própria (faq.html), com dados estruturados FAQPage para o Google.

## 5. Plano do blog

| Fase | Objetivo | Conteúdos |
|---|---|---|
| Antes | Criar vontade | Apresentação de artesãos, explicação da técnica, dicas para a visita |
| Durante | Mostrar a experiência | Bastidores, demonstrações, destaques, entrevistas breves |
| Depois | Prolongar a memória | Galerias, balanço da edição, histórias dos participantes |

**Três temas editoriais**
1. *A técnica e os materiais*: almofada, pique, alfinetes, bilros e fios; o que distingue a renda de bilros.
2. *As pessoas*: rendilheiras e artesãos de várias gerações, como se aprende e se ensina.
3. *Viver a Mostra*: preparar a visita, bastidores e memória de cada edição.

**Ritmo de publicação proposto**
- Antes: 1 artigo por semana nas 6 semanas anteriores (6 artigos).
- Durante: 1 publicação curta por dia de Mostra (entrevista ou destaque).
- Depois: galeria na primeira semana e balanço até três semanas depois; a seguir, 1 artigo por mês até à edição seguinte.

**Responsáveis por função (sem nomes)**
- Coordenação editorial: aprova o calendário e o tom.
- Redação: escreve artigos e entrevistas.
- Fotografia e vídeo: recolhe imagens e autorizações.
- Validação factual: confirma datas, nomes e números com a organização.
- Redes sociais e newsletter: divulga cada artigo.

**Três propostas de artigo (no site, com a etiqueta "Proposta editorial")**
- Antes: "Da almofada ao pique: como nasce uma renda de bilros".
- Durante: "Mãos que contam histórias: cinco minutos com uma rendilheira".
- Depois: "O que fica depois da Mostra: galeria e balanço da edição".

## 6. Identidade visual

- Fundo marfim e papel quente, texto quase preto, azul profundo como única cor de destaque.
- Padrão gráfico desenhado a partir do **pique** (rede de fios cruzados com pontos de alfinete) e do **fio torcido** (dois fios que se cruzam), usado nos espaços de fotografia, cabeçalhos e divisórias.
- Títulos em Bodoni Moda (traço fino, como a linha), texto em Figtree, dados em IBM Plex Mono.
- Sem logótipo: o nome do evento é a assinatura tipográfica.
- Campos por confirmar a amarelo, com contorno tracejado, para nunca passarem por dados reais.

## 7. Dados verificados

As edições de 2011, 2013, 2015, 2022, 2023, 2024, 2025 e 2026 estão na página Edições, cada uma com as suas fontes (lista `FONTES` em `js/conteudo.js`). Os totais de coordenados de 2024 (68) e 2025 (66) são somas das parcelas indicadas pela Câmara. A fonte de 2013 não é oficial. Não foi encontrado o número de cada edição nem a confirmação de um recorde do Guinness.

### Edição de 2026 (resumo original)

Encontrados em fontes oficiais, referentes à **edição de 2026**, que já decorreu. **Não foram usados como dados atuais no site.**

- Datas: 10 a 12 de julho de 2026. Local: Pavilhão Multiusos de Peniche ("pela primeira vez" nesta edição). Entrada gratuita. Organização: Câmara Municipal de Peniche. Programa com renda ao vivo, desfiles de moda com renda, música e o Dia da Rendilheira (12 de julho).
  - Fonte: [Câmara Municipal de Peniche, agenda do evento](https://www.cm-peniche.pt/visitar/agenda-de-eventos/todos-os-eventos/evento/mostra-internacional-de-renda-de-bilros-peniche-2026)
  - Fonte: [Câmara Municipal de Peniche, notícia de 6 jul. 2026](https://www.cm-peniche.pt/municipio/comunicacao/noticias/cultura/noticia/a-renda-de-bilros-volta-a-ser-protagonista-em-peniche)
  - Fonte: [Diário de Leiria, 10 jul. 2026](https://www.diarioleiria.pt/2026/07/10/peniche-recebe-mostra-internacional-de-renda-de-bilros/)
- Não foram encontrados: número da edição, morada escrita do pavilhão, parceiros, número de participantes ou países, site ou redes próprias do evento.

## 8. Dados por confirmar

- Edição a que o site se refere (2027?) e as suas datas (e `dataInicio` para a contagem).
- Programas de 2013 e 2023 e dados dos anos 2006–2021 em falta.
- Revisão da tradução inglesa por um falante nativo.
- Local exato, morada e ligação do Google Maps.
- Condições de entrada e se há bilhetes ou inscrições.
- Horários de cada dia e programa oficial.
- Organização, parceiros e contactos oficiais do evento.
- Redes sociais oficiais e serviço de newsletter.
- Fotografias autorizadas, testemunhos e números de edições anteriores.
- O diagnóstico do grupo (para confirmar ou corrigir a hipótese da dispersão de informação).
