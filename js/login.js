/* =========================================================
   TELA DE LOGIN (login.html)
   - Mostrar/ocultar a senha
   - Validar e-mail e senha antes de "entrar"
   - "Lembrar de mim": guarda o e-mail no navegador (localStorage)
   Obs.: o site não tem servidor, então o login é só simulado
   (o estado de "logado" fica no localStorage, ver js/auth.js).
   ========================================================= */

const formLogin = document.getElementById('form-login');
const campoEmail = document.getElementById('email');
const campoSenha = document.getElementById('senha');
const lembrar = document.getElementById('lembrar');
const mensagem = document.getElementById('mensagem-login');
const botaoOlho = document.querySelector('.campo__olho');

const CHAVE_EMAIL = 'receitalha-email';

/* ---------- Mostrar / ocultar senha ---------- */
botaoOlho.addEventListener('click', function () {
    const mostrando = campoSenha.type === 'text';
    campoSenha.type = mostrando ? 'password' : 'text';
    botaoOlho.setAttribute('aria-pressed', String(!mostrando));
    botaoOlho.setAttribute('aria-label', mostrando ? 'Mostrar senha' : 'Ocultar senha');
});

/* ---------- Funções de erro ---------- */
function mostrarErro(campo, texto) {
    const bloco = campo.closest('.campo');
    bloco.classList.add('campo--invalido');
    bloco.querySelector('.campo__erro').textContent = texto;
    campo.setAttribute('aria-invalid', 'true');
}

function limparErro(campo) {
    const bloco = campo.closest('.campo');
    bloco.classList.remove('campo--invalido');
    bloco.querySelector('.campo__erro').textContent = '';
    campo.removeAttribute('aria-invalid');
}

/* Tira o erro assim que a pessoa começa a corrigir */
[campoEmail, campoSenha].forEach(function (campo) {
    campo.addEventListener('input', function () {
        limparErro(campo);
    });
});

/* ---------- Validação ---------- */
function emailValido(email) {
    // formato simples: algo@algo.algo
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validar() {
    let ok = true;
    const email = campoEmail.value.trim();
    const senha = campoSenha.value;

    if (email === '') {
        mostrarErro(campoEmail, 'Digite seu e-mail.');
        ok = false;
    } else if (!emailValido(email)) {
        mostrarErro(campoEmail, 'Digite um e-mail válido, ex.: voce@email.com');
        ok = false;
    }

    if (senha === '') {
        mostrarErro(campoSenha, 'Digite sua senha.');
        ok = false;
    } else if (senha.length < 8) {
        mostrarErro(campoSenha, 'A senha precisa ter pelo menos 8 caracteres.');
        ok = false;
    }

    return ok;
}

/* ---------- Envio do formulário ---------- */
formLogin.addEventListener('submit', function (evento) {
    evento.preventDefault(); // não recarrega a página
    mensagem.textContent = '';

    if (!validar()) {
        // coloca o foco no primeiro campo com erro
        formLogin.querySelector('[aria-invalid="true"]').focus();
        return;
    }

    // Lembrar de mim
    try {
        if (lembrar.checked) {
            localStorage.setItem(CHAVE_EMAIL, campoEmail.value.trim());
        } else {
            localStorage.removeItem(CHAVE_EMAIL);
        }
    } catch (erro) {
        // navegador sem localStorage: segue sem lembrar
    }

    // Login simulado: aceita qualquer e-mail/senha válidos e já deixa a pessoa logada (js/auth.js)
    Receitalha.auth.entrar({ email: campoEmail.value.trim() });

    mensagem.textContent = 'Login realizado! Redirecionando...';
    setTimeout(function () {
        Receitalha.auth.irParaDestino(); // vem de ?destino=..., senão vai para a Home
    }, 1200);
});

/* ---------- Preenche o e-mail salvo ---------- */
try {
    const emailSalvo = localStorage.getItem(CHAVE_EMAIL);
    if (emailSalvo) {
        campoEmail.value = emailSalvo;
        lembrar.checked = true;
    }
} catch (erro) {
    // ignora
}
