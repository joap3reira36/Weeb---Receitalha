/* =========================================================
   TELA DE PUBLICAR RECEITA (publicar.html)
   - Pré-visualização da foto de capa
   - Listas dinâmicas: ingredientes e passos do preparo
   - Validação dos campos antes de "publicar"
   Obs.: o site não tem servidor, então a publicação é só
   simulada (nada é salvo).
   ========================================================= */
(function () {
    'use strict';

    const form = document.getElementById('form-receita');
    const sucesso = document.getElementById('publicar-sucesso');

    /* ---------- Funções de erro ----------
       Cada campo tem um <p class="publicar__erro" id="erro-<id>"> */
    function mostrarErro(campo, texto) {
        campo.setAttribute('aria-invalid', 'true');
        const erro = document.getElementById('erro-' + (campo.dataset.erro || campo.id));
        if (erro) {
            erro.textContent = texto;
        }
    }

    function limparErro(campo) {
        campo.removeAttribute('aria-invalid');
        const erro = document.getElementById('erro-' + (campo.dataset.erro || campo.id));
        if (erro) {
            erro.textContent = '';
        }
    }

    /* Tira o erro assim que a pessoa começa a corrigir */
    form.addEventListener('input', function (evento) {
        if (evento.target.hasAttribute('aria-invalid')) {
            limparErro(evento.target);
        }
    });
    form.addEventListener('change', function (evento) {
        if (evento.target.hasAttribute('aria-invalid')) {
            limparErro(evento.target);
        }
    });

    /* ---------- Contador da descrição ---------- */
    const descricao = document.getElementById('descricao');
    const contador = document.getElementById('contador-descricao');

    function atualizarContador() {
        contador.textContent = descricao.value.length + '/' + descricao.maxLength;
    }
    descricao.addEventListener('input', atualizarContador);
    atualizarContador();

    /* ---------- Foto de capa ---------- */
    const campoCapa = document.getElementById('capa');
    const areaUpload = document.getElementById('upload-area');
    const previa = document.getElementById('upload-previa');
    const imagemPrevia = document.getElementById('capa-previa');
    const botaoRemoverCapa = document.getElementById('remover-capa');
    const TAMANHO_MAX = 5 * 1024 * 1024; // 5 MB
    let urlPrevia = null;

    function limparCapa() {
        if (urlPrevia) {
            URL.revokeObjectURL(urlPrevia);
            urlPrevia = null;
        }
        campoCapa.value = '';
        imagemPrevia.removeAttribute('src');
        previa.hidden = true;
        areaUpload.hidden = false;
        limparErro(campoCapa);
    }

    function mostrarCapa(arquivo) {
        limparErro(campoCapa);

        if (!arquivo.type.startsWith('image/')) {
            limparCapa();
            mostrarErro(campoCapa, 'Escolha um arquivo de imagem (JPG, PNG ou WEBP).');
            return;
        }
        if (arquivo.size > TAMANHO_MAX) {
            limparCapa();
            mostrarErro(campoCapa, 'A imagem passa de 5 MB. Escolha uma menor.');
            return;
        }

        if (urlPrevia) {
            URL.revokeObjectURL(urlPrevia);
        }
        urlPrevia = URL.createObjectURL(arquivo);
        imagemPrevia.src = urlPrevia;
        previa.hidden = false;
        areaUpload.hidden = true;
    }

    campoCapa.addEventListener('change', function () {
        if (campoCapa.files.length > 0) {
            mostrarCapa(campoCapa.files[0]);
        }
    });

    botaoRemoverCapa.addEventListener('click', function () {
        limparCapa();
        campoCapa.focus();
    });

    /* Arrastar e soltar a imagem na área tracejada */
    ['dragenter', 'dragover'].forEach(function (nome) {
        areaUpload.addEventListener(nome, function (evento) {
            evento.preventDefault();
            areaUpload.classList.add('upload__area--arrastando');
        });
    });
    ['dragleave', 'drop'].forEach(function (nome) {
        areaUpload.addEventListener(nome, function (evento) {
            evento.preventDefault();
            areaUpload.classList.remove('upload__area--arrastando');
        });
    });
    areaUpload.addEventListener('drop', function (evento) {
        const arquivos = evento.dataTransfer.files;
        if (arquivos.length > 0) {
            // passa o arquivo para o input, assim o formulário "enxerga" a imagem
            try {
                campoCapa.files = arquivos;
            } catch (erro) {
                // navegador antigo: só mostra a prévia
            }
            mostrarCapa(arquivos[0]);
        }
    });

    /* ---------- Ingredientes (lista dinâmica) ---------- */
    const listaIngredientes = document.getElementById('lista-ingredientes');
    const modeloIngrediente = document.getElementById('modelo-ingrediente');
    const botaoAddIngrediente = document.getElementById('add-ingrediente');

    function adicionarIngrediente() {
        const linha = modeloIngrediente.content.firstElementChild.cloneNode(true);
        listaIngredientes.appendChild(linha);
        atualizarListas();
        return linha;
    }

    botaoAddIngrediente.addEventListener('click', function () {
        adicionarIngrediente().querySelector('input').focus();
    });

    listaIngredientes.addEventListener('click', function (evento) {
        const botao = evento.target.closest('.btn-lixeira');
        if (botao && !botao.disabled) {
            botao.closest('.ingrediente').remove();
            atualizarListas();
            botaoAddIngrediente.focus();
        }
    });

    /* ---------- Passos do preparo (lista numerada dinâmica) ---------- */
    const listaPassos = document.getElementById('lista-passos');
    const modeloPasso = document.getElementById('modelo-passo');
    const botaoAddPasso = document.getElementById('add-passo');

    function adicionarPasso() {
        const item = modeloPasso.content.firstElementChild.cloneNode(true);
        listaPassos.appendChild(item);
        atualizarListas();
        return item;
    }

    botaoAddPasso.addEventListener('click', function () {
        adicionarPasso().querySelector('textarea').focus();
    });

    listaPassos.addEventListener('click', function (evento) {
        const botao = evento.target.closest('.btn-lixeira');
        if (botao && !botao.disabled) {
            botao.closest('.passo').remove();
            atualizarListas();
            botaoAddPasso.focus();
        }
    });

    /* Renumera os passos e só deixa remover quando sobra mais de 1 linha */
    function atualizarListas() {
        const ingredientes = listaIngredientes.querySelectorAll('.ingrediente');
        ingredientes.forEach(function (linha) {
            linha.querySelector('.btn-lixeira').disabled = ingredientes.length === 1;
        });

        const passos = listaPassos.querySelectorAll('.passo');
        passos.forEach(function (item, indice) {
            const numero = indice + 1;
            item.querySelector('.passo__num').textContent = 'Passo ' + numero;
            item.querySelector('textarea').setAttribute('aria-label', 'Descrição do passo ' + numero);
            item.querySelector('.btn-lixeira').setAttribute('aria-label', 'Remover passo ' + numero);
            item.querySelector('.btn-lixeira').disabled = passos.length === 1;
        });
    }

    // Começa com 1 linha em cada lista
    adicionarIngrediente();
    adicionarPasso();

    /* ---------- Validação ---------- */
    const QUANTIDADE_OK = /^(\d+([.,]\d+)?|\d+\/\d+|\d+\s+\d+\/\d+)$/; // 2, 1,5, 1/2, 1 1/2

    function validar() {
        let ok = true;

        function exigir(campo, condicao, mensagem) {
            if (!condicao) {
                mostrarErro(campo, mensagem);
                ok = false;
            }
        }

        const titulo = document.getElementById('titulo');
        exigir(titulo, titulo.value.trim().length >= 3, 'Digite o título da receita.');

        exigir(descricao, descricao.value.trim().length >= 10, 'Escreva uma descrição com pelo menos 10 caracteres.');

        // A foto é opcional, mas se foi escolhida precisa ser válida (o erro já aparece ao escolher)
        if (campoCapa.hasAttribute('aria-invalid')) {
            ok = false;
        }

        const categoria = document.getElementById('categoria');
        exigir(categoria, categoria.value !== '', 'Escolha uma categoria.');

        const tempo = document.getElementById('tempo');
        exigir(tempo, Number.isInteger(Number(tempo.value)) && Number(tempo.value) >= 1 && tempo.value !== '', 'Informe o tempo em minutos (mínimo 1).');

        const rendimento = document.getElementById('rendimento');
        exigir(rendimento, Number.isInteger(Number(rendimento.value)) && Number(rendimento.value) >= 1 && rendimento.value !== '', 'Informe quantas porções rende (mínimo 1).');

        const dificuldade = document.getElementById('dificuldade');
        exigir(dificuldade, dificuldade.value !== '', 'Escolha a dificuldade.');

        // Ingredientes: cada linha precisa de quantidade, unidade e nome
        const erroIngredientes = document.getElementById('erro-ingredientes');
        let ingredientesOk = true;
        listaIngredientes.querySelectorAll('.ingrediente').forEach(function (linha) {
            const qtd = linha.querySelector('.ingrediente__qtd');
            const unidade = linha.querySelector('.ingrediente__unidade');
            const nome = linha.querySelector('.ingrediente__nome');

            if (!QUANTIDADE_OK.test(qtd.value.trim())) {
                qtd.setAttribute('aria-invalid', 'true');
                ingredientesOk = false;
            }
            if (unidade.value === '') {
                unidade.setAttribute('aria-invalid', 'true');
                ingredientesOk = false;
            }
            if (nome.value.trim() === '') {
                nome.setAttribute('aria-invalid', 'true');
                ingredientesOk = false;
            }
        });
        if (!ingredientesOk) {
            erroIngredientes.textContent = 'Preencha quantidade (ex.: 2, 1,5 ou 1/2), unidade e nome em todos os ingredientes.';
            ok = false;
        }

        // Passos: todos precisam de texto
        const erroPassos = document.getElementById('erro-passos');
        let passosOk = true;
        listaPassos.querySelectorAll('textarea').forEach(function (texto) {
            if (texto.value.trim() === '') {
                texto.setAttribute('aria-invalid', 'true');
                passosOk = false;
            }
        });
        if (!passosOk) {
            erroPassos.textContent = 'Descreva todos os passos ou remova os que estiverem vazios.';
            ok = false;
        }

        return ok;
    }

    // Os erros das listas somem quando a pessoa mexe em qualquer linha
    function limparErroDaLista(lista, idErro) {
        lista.addEventListener('input', function () {
            document.getElementById(idErro).textContent = '';
        });
        lista.addEventListener('change', function () {
            document.getElementById(idErro).textContent = '';
        });
    }
    limparErroDaLista(listaIngredientes, 'erro-ingredientes');
    limparErroDaLista(listaPassos, 'erro-passos');

    /* ---------- Envio do formulário ---------- */
    form.addEventListener('submit', function (evento) {
        evento.preventDefault(); // não recarrega a página

        if (!validar()) {
            // coloca o foco no primeiro campo com erro
            form.querySelector('[aria-invalid="true"]').focus();
            return;
        }

        // Publicação simulada: mostra o sucesso e volta para a Home
        document.getElementById('sucesso-titulo').textContent = document.getElementById('titulo').value.trim();
        form.hidden = true;
        sucesso.hidden = false;
        sucesso.focus();
        window.scrollTo({ top: 0, behavior: 'smooth' });

        setTimeout(function () {
            window.location.href = 'index.html';
        }, 4000);
    });
})();
