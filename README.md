# Receitalha 🍝

Site de receitas italianas desenvolvido para a disciplina **Ferramentas Web e UX (N3)**, a partir do protótipo de alta fidelidade feito no Figma na N1.

- **Site publicado (GitHub Pages):** [Acessar o Receitalha](https://joap3reira36.github.io/Weeb---Receitalha/)
- **Protótipo (Figma):** https://www.figma.com/design/qGYCgl5iG6pI11yt47SqT5/Receitalha---N1-UI

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis, Flexbox, Grid, media queries), sem frameworks
- JavaScript puro
- Fontes: [Montserrat](https://fonts.google.com/specimen/Montserrat), [Inter](https://fonts.google.com/specimen/Inter) e [Dancing Script](https://fonts.google.com/specimen/Dancing+Script) (Google Fonts)

## Estrutura de pastas

```
├── index.html            → Home (precisa estar na raiz para o GitHub Pages)
├── categorias.html       → categorias, filtros e resultados da busca
├── receita1.html         → Bruschetta italiana
├── receita2.html         → Lasanha à bolonhesa
├── login.html
├── registrar.html
├── contato.html
├── acesso.html           → "entre para publicar" (quem não está logado cai aqui)
├── publicar.html         → formulário de nova receita (só para logados)
├── css/
│   ├── style.css         → global: variáveis, header, busca, menu lateral, card de receita, footer, botões
│   ├── home.css          → só da Home
│   ├── categorias.css    → só da página de categorias
│   ├── conta.css         → só da tela de login
│   ├── registrar.css     → só da tela de criar conta
│   ├── contato.css       → só da página de contato
│   ├── acesso.css        → só da tela de acesso
│   ├── publicar.css      → só da tela de publicar receita
│   └── receita.css       → modelo usado por todas as receitas
├── js/
│   ├── auth.js           → login simulado em TODAS as páginas (avatar no header, proteção de páginas)
│   ├── index.js          → global: menu lateral, chips de filtro e busca no celular
│   ├── categorias.js     → lista de receitas, filtros por categoria/tempo/porções/dificuldade e busca
│   ├── receita.js        → "Salvar receita" (favoritos) e "Compartilhar" nas páginas de receita
│   ├── login.js          → validação do login, mostrar senha, "lembrar de mim"
│   ├── registrar.js      → validação do cadastro
│   ├── contato.js        → validação do formulário de contato
│   └── publicar.js       → listas dinâmicas, prévia da foto e validação da receita
└── imagens/
```

## Padrões do projeto

- **Header, menu lateral e footer** são iguais em todas as páginas: copie de uma página pronta (ex.: `categorias.html`).
- Cada página carrega `css/style.css` + o CSS específico dela.
- Use as **variáveis de cor** do `style.css` (`var(--vinho)`, `var(--verde)`, `var(--creme)`...) em vez de escrever as cores direto.
- Imagens: prefira `.jpg` com até ~300 KB para o site carregar rápido.
- Nada de `style="..."` no HTML: os estilos ficam nos arquivos `.css`.

## Telas

| Tela | Arquivo | Responsável | Status |
|---|---|---|---|
| Home | `index.html` | João Alexandre de Moura | ✅ |
| Menu lateral | (em todas as páginas) | — | ✅ |
| Categorias | `categorias.html` | Vinicius | ✅ |
| Login | `login.html` | João Alexandre de Moura | ✅ |
| Receita 1: Bruschetta | `receita1.html` | Jeovana Karine Klein | ✅ |
| Receita 2: Lasanha | `receita2.html` | Jeovana Karine Klein | ✅ |
| Receita 3: Tiramisù | `receita3.html` | João Alexandre de Moura | ✅ |
| Registrar | `registrar.html` | Jeovana Karine Klein | ✅ |
| Contato | `contato.html` | João Vitor Pereira | ✅ |
| Acesso (login para publicar) | `acesso.html` | João Vitor Pereira | ✅ |
| Publicar receita | `publicar.html` | João Vitor Pereira | ✅ |

## Login simulado (mock)

Não existe servidor. O `js/auth.js` guarda o usuário no `localStorage` (chave `receitalha-usuario`) e é carregado **sem `defer` no `<head>` de todas as páginas**.

- Login e Registrar aceitam qualquer dado válido e já deixam a pessoa logada.
- Logado: o botão "Entrar" do header vira o avatar (com "Publicar receita" e "Sair") e, no menu lateral, "Entrar" vira "Sair".
- `publicar.html` exige login; quem não está logado cai em `acesso.html`. Depois do login/cadastro volta para `publicar.html` (parâmetro `?destino=`).
- **Página nova do site:** coloque `<script src="js/auth.js"></script>` no `<head>` (antes do `index.js`) e o item no menu lateral.

## Funcionalidades em JavaScript

- **Busca:** a busca do header (em todas as páginas) leva para `categorias.html?q=...`, que mostra as receitas com aquele texto. No celular, a barra abre pela lupa do header.
- **Categorias e filtros:** clicar numa categoria ou nos chips (tempo, porções, dificuldade) filtra as receitas na própria página. Os links `categorias.html?categoria=massas` (e as outras categorias) já abrem filtrados.
- **Receita nova:** além de criar o `receitaN.html`, adicione a receita na lista `RECEITAS` do `js/categorias.js` para ela aparecer nos filtros e na busca.
- **Salvar receita / Compartilhar:** nas receitas, "Salvar" marca como favorita (fica guardado no navegador) e "Compartilhar" abre o compartilhar do celular ou copia o link. Página de receita nova: coloque `data-salvar` e `data-compartilhar` nos botões e carregue o `js/receita.js`.
- **Senha:** Login e Registrar exigem no mínimo **8 caracteres**.

## Responsividade

Todas as páginas foram testadas em 320, 375, 414, 768 e 1024 px de largura: nenhuma rola para o lado e tudo continua legível.

- **Até 768 px (celular):** o conteúdo vira uma coluna só; a busca do header abre pela lupa; categorias em 2 colunas (a última ocupa a linha toda); login e cadastro mostram o formulário primeiro.
- **Até 400 px (celular pequeno):** margens menores nas receitas e botões ocupando a largura.
- **Toque:** os chips de filtro têm pelo menos 36 px de altura, e nenhum texto fica abaixo de 11 px.
- Para testar: no navegador, `F12` e depois o ícone de celular (`Ctrl` + `Shift` + `M`).

## Como rodar

Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

## Integrantes

- **João Alexandre de Moura**: Home (`index.html`) e Login (`login.html`)
- **Jeovana Karine Klein**: Receita 2 (`receita2.html`) e Registrar (`registrar.html`, `registrar.css`, `registrar.js`)
- **Thamires**: Receita 1 (`receita1.html`) e Receita 3 (`receita3.html`)
- **João Vitor Pereira**: Publicar receita (`publicar.html`)
- **Vitor Francener **: Contato (`contato.html`), Acesso (`acesso.html`)
- **Vinicius**: Categorias (`categorias.html`)
