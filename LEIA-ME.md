# Protótipo do site da Mostra Internacional de Renda de Bilros

Site estático em HTML, CSS e JavaScript. Não precisa de instalação, servidor nem base de dados.

## Abrir

Faça duplo clique em `index.html`. Abre no navegador e todas as páginas funcionam.

## Estrutura

```
index.html          Início (seis blocos do documento)
edicoes.html        Arquivo das edições anteriores, com fontes
en/                 Versão inglesa (gerada a partir dos mesmos modelos)
programa.html       Programa por dias, filtros e detalhes de cada atividade
visitar.html        Visitar e participar
como-chegar.html    Como chegar
faq.html            FAQ (perguntas frequentes); duvidas.html redireciona para aqui
blog.html           Lista de artigos (antes, durante, depois)
artigo.html         Artigo individual (artigo.html#nome-do-artigo)
sobre.html          Sobre
contactos.html      Contactos e newsletter demonstrativa
css/estilo.css      Aspeto visual (cores e letras no início do ficheiro)
js/conteudo.js      TODOS os textos editáveis: datas, local, programa, dúvidas, blog
js/main.js          Comportamento (menu, filtros, perguntas expansíveis)
img/                Fotografias; img/evento/ tem o logótipo oficial, as fotografias do evento e os cartazes 2011–2026
ESTRATEGIA.md       Estratégia, mapa do site, ação de cada página e dados por confirmar
.docs/              Documentação completa do projeto (contexto, histórico, pendentes)
```

## Duas línguas

Os textos em `js/conteudo.js` têm a forma `{ pt: "...", en: "..." }`. Os textos fixos de cada página estão no HTML: altere o ficheiro na raiz (português) e o mesmo ficheiro em `en/` (inglês).

## Editar conteúdos

Quase tudo se muda em `js/conteudo.js`:

- **Data, local, entrada:** objeto `EVENTO` no início.
- **Programa:** lista `ATIVIDADES`. Para destacar uma atividade na página inicial, use `destaque: true`.
- **FAQ:** lista `DUVIDAS`. `inicio: true` mostra a pergunta na página inicial.
- **Blog:** lista `ARTIGOS`.
- **Cartazes oficiais:** lista `CARTAZES` (ano e datas lidas no cartaz). Ficheiros em `img/evento/cartazes/<ano>.jpg`.

Um texto entre `[PARÊNTESES RETOS]` aparece a amarelo como "por confirmar". Quando escrever o dado real, o amarelo desaparece.

Botões que dependem de dados reais (Google Maps, bilhetes, inscrições, redes sociais) só aparecem quando a ligação correspondente for preenchida.

## Inserir fotografias

1. Guarde a fotografia em `img/` (por exemplo `img/heroi.jpg`).
2. No HTML, substitua o bloco `<figure class="foto-reservada" ...>` por:
   `<img src="img/heroi.jpg" alt="Descrição da fotografia">`
   Há um comentário junto de cada espaço reservado com o exemplo.
3. Use apenas fotografias com autorização e indique o autor.

## Mudar cores e letras

No início de `css/estilo.css`, em `:root`: `--marfim`, `--tinta`, `--azul`, etc.
