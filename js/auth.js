/* =========================================================
   LOGIN SIMULADO (mock) — carregado em TODAS as páginas
   Não existe servidor: o "usuário logado" é só um registro no
   localStorage do navegador, o que permite navegar entre as
   páginas sem perder o login.

   Este arquivo é carregado SEM "defer" (no <head>) de propósito:
   assim o redirecionamento das páginas protegidas acontece antes
   de a página aparecer.

   O que ele faz:
   1. Guarda / lê / apaga o usuário logado (Receitalha.auth)
   2. Protege páginas (publicar.html exige login)
   3. Troca o botão "Entrar" do header pelo avatar do usuário
   4. Troca "Entrar" por "Sair" no menu lateral
   ========================================================= */
(function () {
    'use strict';

    const CHAVE_USUARIO = 'receitalha-usuario';
    const PAGINAS_PROTEGIDAS = ['publicar'];   // só entra quem está logado
    const PAGINA_ACESSO = 'acesso';            // tela "entre para publicar"

    /* ---------- Guardar e ler o usuário ---------- */
    function lerUsuario() {
        try {
            const texto = localStorage.getItem(CHAVE_USUARIO);
            return texto ? JSON.parse(texto) : null;
        } catch (erro) {
            return null; // navegador sem localStorage: fica deslogado
        }
    }

    function nomeDoEmail(email) {
        const parte = (email || '').split('@')[0].replace(/[._-]+/g, ' ').trim();
        return parte ? parte.charAt(0).toUpperCase() + parte.slice(1) : 'Visitante';
    }

    /* Aceita QUALQUER dado: não confere senha nem procura conta. */
    function entrar(dados) {
        const email = ((dados && dados.email) || '').trim();
        const nome = ((dados && dados.nome) || '').trim() || nomeDoEmail(email);
        try {
            localStorage.setItem(CHAVE_USUARIO, JSON.stringify({ nome: nome, email: email }));
        } catch (erro) {
            // sem localStorage não dá para manter o login
        }
    }

    function sair() {
        try {
            localStorage.removeItem(CHAVE_USUARIO);
        } catch (erro) {
            // ignora
        }
    }

    /* ---------- Para onde ir depois do login / cadastro ----------
       A página de acesso manda "?destino=publicar.html" para o login.
       Só aceitamos nomes simples de páginas do próprio site. */
    function destinoSeguro(valor) {
        const ok = /^[a-z0-9_-]+\.html$/i.test(valor || '') &&
                   !/^(login|registrar)\.html$/i.test(valor);
        return ok ? valor : 'index.html';
    }

    function destinoDaUrl() {
        return new URLSearchParams(window.location.search).get('destino');
    }

    function irParaDestino() {
        window.location.href = destinoSeguro(destinoDaUrl());
    }

    window.Receitalha = window.Receitalha || {};
    window.Receitalha.auth = {
        usuario: lerUsuario,
        logado: function () { return lerUsuario() !== null; },
        entrar: entrar,
        sair: sair,
        irParaDestino: irParaDestino
    };

    /* ---------- Proteção de páginas ---------- */
    const pagina = (window.location.pathname.split('/').pop() || 'index')
        .toLowerCase().replace(/\.html$/, '');
    const usuario = lerUsuario();

    if (PAGINAS_PROTEGIDAS.indexOf(pagina) !== -1 && !usuario) {
        window.location.replace(PAGINA_ACESSO + '.html');
        return;
    }
    if (pagina === PAGINA_ACESSO && usuario) {
        window.location.replace('publicar.html');
        return;
    }

    /* Esconde o botão "Entrar" já no início (evita ele "piscar"
       antes de virar o avatar). Ver .esta-logado no style.css. */
    if (usuario) {
        document.documentElement.classList.add('esta-logado');
    }

    /* ---------- Header e menu lateral ---------- */
    function sairEAtualizar() {
        sair();
        if (PAGINAS_PROTEGIDAS.indexOf(pagina) !== -1) {
            window.location.replace(PAGINA_ACESSO + '.html');
        } else {
            window.location.reload();
        }
    }

    function criarAvatar(user) {
        const primeiroNome = user.nome.split(' ')[0];
        const inicial = user.nome.charAt(0).toUpperCase() || '?';

        const caixa = document.createElement('div');
        caixa.className = 'usuario-menu';
        caixa.innerHTML =
            '<button type="button" class="btn-avatar" aria-haspopup="true" aria-expanded="false">' +
                '<span class="btn-avatar__inicial" aria-hidden="true"></span>' +
                '<span class="btn-avatar__nome"></span>' +
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>' +
            '</button>' +
            '<div class="usuario-menu__lista" hidden>' +
                '<div class="usuario-menu__perfil">' +
                    '<p class="usuario-menu__nome"></p>' +
                    '<p class="usuario-menu__email"></p>' +
                '</div>' +
                '<a href="publicar.html" class="usuario-menu__item">' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>' +
                    'Publicar receita</a>' +
                '<button type="button" class="usuario-menu__item" data-sair>' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>' +
                    'Sair</button>' +
            '</div>';

        // textContent (e não innerHTML) para o nome nunca virar HTML
        caixa.querySelector('.btn-avatar__inicial').textContent = inicial;
        caixa.querySelector('.btn-avatar__nome').textContent = primeiroNome;
        caixa.querySelector('.usuario-menu__nome').textContent = user.nome;
        caixa.querySelector('.usuario-menu__email').textContent = user.email;
        caixa.querySelector('.btn-avatar').setAttribute('aria-label', 'Menu do usuário ' + user.nome);

        const botao = caixa.querySelector('.btn-avatar');
        const lista = caixa.querySelector('.usuario-menu__lista');

        function abrir(abrirLista) {
            lista.hidden = !abrirLista;
            botao.setAttribute('aria-expanded', String(abrirLista));
        }

        botao.addEventListener('click', function () {
            abrir(lista.hidden);
        });

        document.addEventListener('click', function (evento) {
            if (!caixa.contains(evento.target)) {
                abrir(false);
            }
        });

        document.addEventListener('keydown', function (evento) {
            if (evento.key === 'Escape' && !lista.hidden) {
                abrir(false);
                botao.focus();
            }
        });

        caixa.querySelector('[data-sair]').addEventListener('click', sairEAtualizar);

        return caixa;
    }

    function montarPagina() {
        // Quem veio da tela de acesso mantém o destino ao trocar entre Login e Cadastro
        const destino = destinoDaUrl();
        if (destino && destinoSeguro(destino) === destino) {
            document.querySelectorAll('main a[href="login.html"], main a[href="registrar.html"]').forEach(function (link) {
                link.setAttribute('href', link.getAttribute('href') + '?destino=' + encodeURIComponent(destino));
            });
        }

        if (!usuario) {
            return;
        }

        // Header: "Entrar" vira o avatar
        const botaoEntrar = document.querySelector('.btn-entrar');
        if (botaoEntrar) {
            botaoEntrar.replaceWith(criarAvatar(usuario));
        }

        // Menu lateral: "Entrar" vira "Sair"
        const linkEntrar = document.querySelector('.menu-lateral a[href="login.html"]');
        if (linkEntrar) {
            linkEntrar.textContent = 'Sair';
            linkEntrar.setAttribute('href', '#');
            linkEntrar.removeAttribute('aria-current');
            linkEntrar.addEventListener('click', function (evento) {
                evento.preventDefault();
                sairEAtualizar();
            });
        }
    }

    document.addEventListener('DOMContentLoaded', montarPagina);
})();
