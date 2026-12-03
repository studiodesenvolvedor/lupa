# TV Lupa 1 — site institucional

Site estático, responsivo e sem dependências de servidor, preparado para publicação no GitHub Pages.

## Arquivos

- `index.html`: estrutura, conteúdo e links oficiais.
- `css/styles.css`: identidade visual responsiva, abertura animada e estados de interação.
- `js/main.js`: abertura, menu móvel, ano do rodapé e aviso de privacidade.
- `assets/tv-lupa1-logo.jpg`: imagem original do perfil oficial `@tvlupa1`, usada sem redesenho.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie para ele os arquivos e pastas que estão dentro desta pasta. O `index.html` deve ficar na raiz do repositório.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/(root)`; clique em **Save**.
5. Aguarde a publicação indicada na tela do Pages e acesse o endereço mostrado pelo GitHub.

Para atualizar o site, altere os arquivos, faça commit e envie as mudanças para a mesma branch. O Pages fará uma nova publicação automaticamente.

## Editar conteúdo

- Substitua os cartões marcados com colchetes (`[ ... ]`) por dados e textos publicados pela emissora.
- Para notícias, altere título, resumo, categoria, data, imagem e destino dos links em `index.html`. Use matérias e imagens oficiais.
- Para acrescentar programas, copie um bloco `<article class="program-card">` da área de programação e substitua todos os campos editáveis.
- A transmissão usa o endereço público oficial `https://tv.lupa1.tv/`. O player da emissora não é incorporado aqui porque o endereço disponível é uma página completa, não um endereço de incorporação confirmado; os botões abrem a transmissão oficial em nova aba.
- Os links do Instagram e YouTube apontam para os perfis oficiais. Endereço, telefone e e-mail não foram preenchidos porque não foram confirmados para este projeto.
- A seção Privacidade é um aviso de edição; inclua a política oficial antes de adicionar formulário ou coleta de dados.
- A abertura mostra o arquivo original do logotipo por inteiro para preservar a marca. Ela dura cerca de 3,4 segundos, pode ser pulada, não se repete na mesma sessão e é simplificada para quem prefere movimento reduzido.

## Ajustes importantes

Este projeto não usa formulário com envio simulado, API, rastreadores ou reprodução automática. Fontes tipográficas externas são carregadas do Google Fonts; se indisponíveis, o site usa fontes locais de sistema.
