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
├── acesso.html           → "entre para publicar" (quem não está logado cai aqui)
├── publicar.html         → formulário de nova receita (só para logados)
├── css/
│   ├── style.css         → global: variáveis, header, menu lateral, footer, botões
│   ├── home.css          → só da Home
│   ├── categorias.css    → só da página de categorias
│   ├── conta.css         → telas de conta (login; pode ser usado no registrar)
│   ├── contato.css       → só da página de contato
│   ├── acesso.css        → só da tela de acesso
│   ├── publicar.css      → só da tela de publicar receita
│   └── receita.css       → modelo usado por todas as receitas
├── js/
│   ├── index.js          → global: menu lateral e filtros
│   ├── login.js          → validação do login, mostrar senha, "lembrar de mim"
│   ├── contato.js        → validação do formulário de contato
│   ├── auth.js           → login simulado em TODAS as páginas (avatar no header, proteção de páginas)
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
| Home | `index.html` | João Alexandre de Moura | PARCIAL ⚠️ |
| Menu lateral | (em todas as páginas) | — | ✅ |
| Categorias | `categorias.html` | João Alexandre de Moura | ✅ |
| Login | `login.html` | João Alexandre de Moura | ✅ |
| Receita 1: Bruschetta | `receita1.html` | _a definir_ | ✅ |
| Receita 2: Lasanha | `receita2.html` | Jeovana Klein | ✅ |
| Receita 3: Tiramisù | `receita3.html` | _a definir_ | a fazer |
| Registrar | `registrar.html` | Jeovana Klein | ✅ |
| Contato | `contato.html` | João Vitor Pereira | ✅ |
| Acesso (login para publicar) | `acesso.html` | João Vitor Pereira | ✅ |
| Publicar receita | `publicar.html` | João Vitor Pereira | ✅ |

## Login simulado (mock)

Não existe servidor. O `js/auth.js` guarda o usuário no `localStorage` (chave `receitalha-usuario`) e é carregado **sem `defer` no `<head>` de todas as páginas**.

- Login e Registrar aceitam qualquer dado válido e já deixam a pessoa logada.
- Logado: o botão "Entrar" do header vira o avatar (com "Publicar receita" e "Sair") e, no menu lateral, "Entrar" vira "Sair".
- `publicar.html` exige login; quem não está logado cai em `acesso.html`. Depois do login/cadastro volta para `publicar.html` (parâmetro `?destino=`).
- **Página nova do site:** coloque `<script src="js/auth.js"></script>` no `<head>` (antes do `index.js`) e o item no menu lateral.

## Pendências

- [ ] **Responsividade para celular** em todas as páginas (layout mobile completo, testes em telas pequenas). **Responsável: em aberto**, ainda não foi definido quem vai fazer.
- [ ] Páginas `receita3.html` (os cards da Home já apontam para elas)
- [ ] Publicar no GitHub Pages e colocar o link no topo deste README
- [ ] Ajustar formatação e espaçamento no `index.html`, falta também arrumar o design de fundo e adicionar o restante dos elementos.

## Como rodar

Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.

## Integrantes

- **João Alexandre de Moura**: Home (`index.html`), Categorias (`categorias.html`) e Login (`login.html`)
- **Jeovana Karine Klein**: receita2 (`receita2.html`), registrar (`registrar.html`,`registrar.css`,`registrar.js`) 
