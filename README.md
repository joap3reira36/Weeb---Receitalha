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
├── categorias.html
├── receita1.html         → Bruschetta italiana
├── login.html
├── registrar.html
├── contato.html
├── css/
│   ├── style.css         → global: variáveis, header, menu lateral, footer, botões
│   ├── home.css          → só da Home
│   ├── categorias.css    → só da página de categorias
│   ├── conta.css         → telas de conta (login; pode ser usado no registrar)
│   └── receita.css       → modelo usado por todas as receitas
├── js/
│   ├── index.js          → global: menu lateral e filtros
│   └── login.js          → validação do login, mostrar senha, "lembrar de mim"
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
| Home | `index.html` | João Alexandre de Moura | PARCIAL ⚠️ |
| Menu lateral | (em todas as páginas) | — | ✅ |
| Categorias | `categorias.html` | João Alexandre de Moura | ✅ |
| Login | `login.html` | João Alexandre de Moura | ✅ |
| Receita 1: Bruschetta | `receita1.html` | _a definir_ | ✅ |
| Receita 2: Lasanha | `receita2.html` | Jeovana Klein | ✅ |
| Receita 3: Tiramisù | `receita3.html` | _a definir_ | a fazer |
| Registrar | `registrar.html` | Jeovana Klein | ✅ |
| Contato | `contato.html` | João Vitor Pereira | em construção |

## Pendências

- [ ] **Responsividade para celular** em todas as páginas (layout mobile completo, testes em telas pequenas). **Responsável: em aberto**, ainda não foi definido quem vai fazer.
- [ ] Páginas `receita3.html` (os cards da Home já apontam para elas)
- [ ] Tela de Contato
- [ ] Publicar no GitHub Pages e colocar o link no topo deste README
- [ ] Ajustar formatação e espaçamento no `index.html`, falta também arrumar o design de fundo e adicionar o restante dos elementos.

## Como rodar

Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

## Integrantes

- **João Alexandre de Moura**: Home (`index.html`), Categorias (`categorias.html`) e Login (`login.html`)
- **Jeovana Karine Klein**: receita2 (`receita2.html`), registrar (`registrar.html`,`registrar.css`,`registrar.js`) 
