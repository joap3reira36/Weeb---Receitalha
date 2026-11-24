const formulario = document.getElementById('form-cadastro');
const nome = document.getElementById('nome');
const sobrenome = document.getElementById('sobrenome');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const confirmarSenha = document.getElementById('confirmar-senha');
const mensagem = document.getElementById('mensagem-form');

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    if (!nome.value.trim() || !sobrenome.value.trim()) {
        mensagem.textContent = 'Preencha seu nome e sobrenome.';
        (!nome.value.trim() ? nome : sobrenome).focus();
        return;
    }

    if (!email.checkValidity()) {
        mensagem.textContent = 'Digite um e-mail válido.';
        email.focus();
        return;
    }

    if (senha.value.length < 8) {
        mensagem.textContent = 'A senha deve ter pelo menos 8 caracteres.';
        senha.focus();
        return;
    }

    if (senha.value !== confirmarSenha.value) {
        mensagem.textContent = 'As senhas não coincidem.';
        confirmarSenha.focus();
        return;
    }

    window.location.href = 'index.html';
});
