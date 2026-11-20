# Receitalha 🍝

Site de receitas italianas desenvolvido para a disciplina **Ferramentas Web e UX (N3)**, a partir do protótipo de alta fidelidade feito no Figma na N1.

- **Protótipo (Figma):** https://www.figma.com/design/qGYCgl5iG6pI11yt47SqT5/Receitalha---N1-UI
- **Site publicado (GitHub Pages):** _adicionar o link quando publicar_

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis, Flexbox, Grid, media queries), sem frameworks
- JavaScript puro
- Fontes: [Montserrat](https://fonts.google.com/specimen/Montserrat), [Inter](https://fonts.google.com/specimen/Inter) e [Dancing Script](https://fonts.google.com/specimen/Dancing+Script) (Google Fonts)

## Estrutura de pastas

```
├── index.html            → Home (precisa estar na raiz para o GitHub Pages)
├── html/
│   ├── categorias.html
│   ├── receita1.html     → Bruschetta italiana
│   ├── login.html
│   ├── registrar.html
│   └── contato.html
├── css/
│   ├── style.css         → global: variáveis, header, menu lateral, footer, botões
│   ├── categorias.css    → só da página de categorias
│   └── receita.css       → modelo usado por todas as receitas
├── js/
│   └── index.js          → menu lateral e filtros
└── imagens/
```

## Padrões do projeto

- **Header, menu lateral e footer** são iguais em todas as páginas: copie de uma página pronta (ex.: `html/categorias.html`).
- Cada página carrega `css/style.css` + o CSS específico dela.
- Use as **variáveis de cor** do `style.css` (`var(--vinho)`, `var(--verde)`, `var(--creme)`...) em vez de escrever as cores direto.
- Imagens: prefira `.jpg` com até ~300 KB para o site carregar rápido.
- Nada de `style="..."` no HTML: os estilos ficam nos arquivos `.css`.

## Telas

| Tela | Arquivo | Status |
|---|---|---|
| Home | `index.html` | em construção |
| Menu lateral | (em todas as páginas) | ✅ |
| Categorias | `html/categorias.html` | ✅ |
| Receita 1: Bruschetta | `html/receita1.html` | ✅ |
| Receita 2: Lasanha | `html/receita2.html` | a fazer |
| Receita 3: Tiramisù | `html/receita3.html` | a fazer |
| Login | `html/login.html` | em construção |
| Registrar | `html/registrar.html` | em construção |
| Contato | `html/contato.html` | em construção |

## Como rodar

Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

## Integrantes

- _Nome — responsável por..._
