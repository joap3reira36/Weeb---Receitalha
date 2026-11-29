/* =========================================================
   RECEITALHA — JS GLOBAL
   Carregado em todas as páginas (com "defer").
   ========================================================= */

/* ---------- MENU LATERAL ----------
   O botão ☰ do header abre o menu.
   Fecha clicando no X, no fundo escuro ou apertando Esc. */
const botaoMenu = document.querySelector('.btn-menu');
const menuLateral = document.getElementById('menu-lateral');
const fecharMenuEls = document.querySelectorAll('[data-fechar-menu]');

function abrirMenu() {
    document.body.classList.add('menu-aberto');
    botaoMenu.setAttribute('aria-expanded', 'true');
    // Leva o foco para dentro do menu (acessibilidade)
    menuLateral.querySelector('.menu-lateral__fechar').focus();
}

function fecharMenu() {
    document.body.classList.remove('menu-aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.focus();
}

if (botaoMenu && menuLateral) {
    botaoMenu.addEventListener('click', abrirMenu);

    fecharMenuEls.forEach(function (el) {
        el.addEventListener('click', fecharMenu);
    });

    document.addEventListener('keydown', function (evento) {
        if (evento.key === 'Escape' && document.body.classList.contains('menu-aberto')) {
            fecharMenu();
        }
    });
}

/* ---------- CHIPS DE FILTRO (página Categorias) ----------
   Em cada grupo só um chip fica ativo por vez.
   Clicar de novo no chip ativo desmarca. */
document.querySelectorAll('.filtro-opcoes').forEach(function (grupo) {
    const chips = grupo.querySelectorAll('.chip');

    chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
            const jaAtivo = chip.getAttribute('aria-pressed') === 'true';

            chips.forEach(function (outro) {
                outro.setAttribute('aria-pressed', 'false');
            });

            if (!jaAtivo) {
                chip.setAttribute('aria-pressed', 'true');
            }
        });
    });
});

/* ---------- BUSCA NO CELULAR ----------
   No celular a barra de busca fica escondida; a lupa do header
   mostra/esconde ela embaixo do header. */
const botaoBuscaMobile = document.querySelector('.btn-busca-mobile');
const cabecalho = document.querySelector('.site-header');

if (botaoBuscaMobile && cabecalho) {
    botaoBuscaMobile.addEventListener('click', function () {
        const aberta = cabecalho.classList.toggle('busca-aberta');
        botaoBuscaMobile.setAttribute('aria-expanded', String(aberta));
        botaoBuscaMobile.setAttribute('aria-label', aberta ? 'Fechar pesquisa' : 'Abrir pesquisa');
        if (aberta) {
            document.getElementById('busca').focus();
        }
    });
}
