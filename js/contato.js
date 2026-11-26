/* =========================================================
   TELA DE CONTATO (contato.html)
   - Valida nome, e-mail, assunto e mensagem antes de "enviar"
   - Mostra o erro embaixo de cada campo
   Obs.: o site não tem servidor, então o envio é só simulado.
   ========================================================= */

const formContato = document.getElementById('form-contato');
const campoNome = document.getElementById('nome');
const campoEmailContato = document.getElementById('email');
const campoAssunto = document.getElementById('assunto');
const campoTexto = document.getElementById('texto');
const mensagemContato = document.getElementById('mensagem-contato');

/* ---------- Funções de erro ---------- */
function mostrarErroContato(campo, texto) {
    const bloco = campo.closest('.contato__campo');
    bloco.classList.add('contato__campo--invalido');
    bloco.querySelector('.contato__erro').textContent = texto;
    campo.setAttribute('aria-invalid', 'true');
}

function limparErroContato(campo) {
    const bloco = campo.closest('.contato__campo');
    bloco.classList.remove('contato__campo--invalido');
    bloco.querySelector('.contato__erro').textContent = '';
    campo.removeAttribute('aria-invalid');
}

/* Tira o erro assim que a pessoa começa a corrigir */
[campoNome, campoEmailContato, campoAssunto, campoTexto].forEach(function (campo) {
    campo.addEventListener('input', function () {
        limparErroContato(campo);
    });
});

/* ---------- Validação ---------- */
function emailContatoValido(email) {
    // formato simples: algo@algo.algo
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validarContato() {
    let ok = true;

    if (campoNome.value.trim() === '') {
        mostrarErroContato(campoNome, 'Digite seu nome.');
        ok = false;
    }

    const email = campoEmailContato.value.trim();
    if (email === '') {
        mostrarErroContato(campoEmailContato, 'Digite seu e-mail.');
        ok = false;
    } else if (!emailContatoValido(email)) {
        mostrarErroContato(campoEmailContato, 'Digite um e-mail válido, ex.: voce@email.com');
        ok = false;
    }

    if (campoAssunto.value === '') {
        mostrarErroContato(campoAssunto, 'Escolha um assunto.');
        ok = false;
    }

    if (campoTexto.value.trim().length < 10) {
        mostrarErroContato(campoTexto, 'Escreva uma mensagem com pelo menos 10 caracteres.');
        ok = false;
    }

    return ok;
}

/* ---------- Envio do formulário ---------- */
formContato.addEventListener('submit', function (evento) {
    evento.preventDefault(); // não recarrega a página
    mensagemContato.textContent = '';

    if (!validarContato()) {
        // coloca o foco no primeiro campo com erro
        formContato.querySelector('[aria-invalid="true"]').focus();
        return;
    }

    formContato.reset();
    mensagemContato.textContent = 'Mensagem enviada! Responderemos assim que possível.';
});
