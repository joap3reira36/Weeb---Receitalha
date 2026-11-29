/* =========================================================
   PÁGINAS DE RECEITA (receita1.html, receita2.html, ...)
   - "Salvar receita": marca/desmarca como favorita
     (guardado no navegador, no localStorage)
   - "Compartilhar": abre o compartilhar do celular ou
     copia o link da página
   ========================================================= */

const botaoSalvar = document.querySelector('[data-salvar]');
const botaoCompartilhar = document.querySelector('[data-compartilhar]');

const CHAVE_FAVORITOS = 'receitalha-favoritos';
const paginaAtual = window.location.pathname.split('/').pop() || 'index.html';

/* ---------- Favoritos ---------- */
function lerFavoritos() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_FAVORITOS)) || [];
    } catch (erro) {
        return [];
    }
}

function gravarFavoritos(lista) {
    try {
        localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(lista));
    } catch (erro) {
        // navegador sem localStorage: não guarda
    }
}

function mostrarEstadoSalvo(salva) {
    botaoSalvar.setAttribute('aria-pressed', String(salva));
    botaoSalvar.textContent = salva ? '♥ Receita salva' : '♡ Salvar receita';
}

if (botaoSalvar) {
    mostrarEstadoSalvo(lerFavoritos().indexOf(paginaAtual) !== -1);

    botaoSalvar.addEventListener('click', function () {
        const favoritos = lerFavoritos();
        const posicao = favoritos.indexOf(paginaAtual);

        if (posicao === -1) {
            favoritos.push(paginaAtual);
        } else {
            favoritos.splice(posicao, 1);
        }

        gravarFavoritos(favoritos);
        mostrarEstadoSalvo(posicao === -1);
    });
}

/* ---------- Compartilhar ---------- */
function avisar(texto) {
    const original = 'Compartilhar';
    botaoCompartilhar.textContent = texto;
    setTimeout(function () {
        botaoCompartilhar.textContent = original;
    }, 2000);
}

if (botaoCompartilhar) {
    botaoCompartilhar.addEventListener('click', function () {
        const titulo = document.querySelector('h1').textContent;
        const link = window.location.href;

        // Celular: abre a janela de compartilhar do sistema
        if (navigator.share) {
            navigator.share({ title: titulo + ' - Receitalha', url: link }).catch(function () {
                // pessoa cancelou: não faz nada
            });
            return;
        }

        // Computador: copia o link
        if (navigator.clipboard) {
            navigator.clipboard.writeText(link)
                .then(function () { avisar('Link copiado!'); })
                .catch(function () { avisar('Copie o link da barra de endereço'); });
        } else {
            avisar('Copie o link da barra de endereço');
        }
    });
}
