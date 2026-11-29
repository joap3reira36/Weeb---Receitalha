/* =========================================================
   PÁGINA: CATEGORIAS (categorias.html)
   Mostra as receitas e filtra por:
   - categoria (cards vinho)
   - tempo, porções e dificuldade (chips)
   - texto digitado na busca do header (?q=...)
   Também entende links como categorias.html?categoria=massas
   ========================================================= */

/* ---------- Lista de receitas do site ----------
   Receita nova? É só adicionar um objeto aqui. */
const RECEITAS = [
    {
        titulo: 'Bruschetta italiana',
        link: 'receita1.html',
        imagem: 'imagens/bruschetta_italiana.jpg',
        alt: 'Bruschetta italiana com tomate e manjericão',
        categoria: 'entradas',
        tempo: 25,
        porcoes: 4,
        dificuldade: 'facil'
    },
    {
        titulo: 'Lasanha à bolonhesa',
        link: 'receita2.html',
        imagem: 'imagens/lasanha_bolonhesa.jpg',
        alt: 'Lasanha à bolonhesa gratinada',
        categoria: 'massas',
        tempo: 60,
        porcoes: 6,
        dificuldade: 'medio'
    },
    {
        titulo: 'Tiramisù clássico',
        link: 'receita3.html',
        imagem: 'imagens/tiramisu_classico.jpg',
        alt: 'Fatia de tiramisù com cacau',
        categoria: 'sobremesas',
        tempo: 30,
        porcoes: 6,
        dificuldade: 'facil'
    }
];

const NOMES_CATEGORIA = {
    'pizzas': 'Pizzas',
    'entradas': 'Entradas',
    'massas': 'Massas',
    'pratos-principais': 'Pratos principais',
    'sobremesas': 'Sobremesas'
};

const NOMES_DIFICULDADE = { facil: 'Fácil', medio: 'Médio', dificil: 'Difícil' };

/* Regras de cada chip (valor do data-valor -> teste na receita) */
const REGRAS = {
    tempo: {
        ate20: function (r) { return r.tempo < 20; },
        '20a40': function (r) { return r.tempo >= 20 && r.tempo <= 40; },
        '40mais': function (r) { return r.tempo > 40; }
    },
    porcoes: {
        ate2: function (r) { return r.porcoes <= 2; },
        '3a6': function (r) { return r.porcoes > 2 && r.porcoes <= 6; },
        '6mais': function (r) { return r.porcoes > 6; }
    },
    dificuldade: {
        facil: function (r) { return r.dificuldade === 'facil'; },
        medio: function (r) { return r.dificuldade === 'medio'; },
        dificil: function (r) { return r.dificuldade === 'dificil'; }
    }
};

/* ---------- Estado dos filtros ---------- */
const params = new URLSearchParams(window.location.search);
const filtros = {
    categoria: NOMES_CATEGORIA[params.get('categoria')] ? params.get('categoria') : null,
    texto: (params.get('q') || '').trim(),
    tempo: null,
    porcoes: null,
    dificuldade: null
};

/* ---------- Elementos da página ---------- */
const lista = document.getElementById('lista-receitas');
const resumo = document.getElementById('resultados-resumo');
const vazio = document.getElementById('resultados-vazio');
const botaoLimpar = document.getElementById('limpar-filtros');
const cardsCategoria = document.querySelectorAll('.categoria-card[data-categoria]');
const chips = document.querySelectorAll('.chip[data-filtro]');
const campoBusca = document.getElementById('busca');

/* Tira acentos e deixa minúsculo, para "tiramisu" achar "Tiramisù" */
function normalizar(texto) {
    return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/* ---------- Filtragem ---------- */
function receitaPassa(r) {
    if (filtros.categoria && r.categoria !== filtros.categoria) return false;
    if (filtros.tempo && !REGRAS.tempo[filtros.tempo](r)) return false;
    if (filtros.porcoes && !REGRAS.porcoes[filtros.porcoes](r)) return false;
    if (filtros.dificuldade && !REGRAS.dificuldade[filtros.dificuldade](r)) return false;
    if (filtros.texto) {
        const alvo = normalizar(r.titulo + ' ' + NOMES_CATEGORIA[r.categoria]);
        if (alvo.indexOf(normalizar(filtros.texto)) === -1) return false;
    }
    return true;
}

/* Monta o card com createElement (nada de innerHTML com dados) */
function criarCard(r) {
    const li = document.createElement('li');
    const card = document.createElement('article');
    card.className = 'card-receita';

    const img = document.createElement('img');
    img.src = r.imagem;
    img.alt = r.alt;
    img.loading = 'lazy';

    const corpo = document.createElement('div');
    corpo.className = 'card-receita__corpo';

    const titulo = document.createElement('h3');
    titulo.textContent = r.titulo;

    const info = document.createElement('p');
    info.className = 'card-receita__info';
    info.textContent = r.tempo + ' min • ' + NOMES_DIFICULDADE[r.dificuldade] + ' • ' + r.porcoes + ' porções';

    const link = document.createElement('a');
    link.href = r.link;
    link.className = 'btn btn-verde';
    link.textContent = 'Ver receita';

    corpo.append(titulo, info, link);
    card.append(img, corpo);
    li.append(card);
    return li;
}

function descreverFiltros() {
    const partes = [];
    if (filtros.categoria) partes.push(NOMES_CATEGORIA[filtros.categoria]);
    if (filtros.texto) partes.push('"' + filtros.texto + '"');
    chips.forEach(function (chip) {
        if (chip.getAttribute('aria-pressed') === 'true') partes.push(chip.textContent.trim());
    });
    return partes;
}

function atualizar() {
    const encontradas = RECEITAS.filter(receitaPassa);

    lista.replaceChildren.apply(lista, encontradas.map(criarCard));
    vazio.hidden = encontradas.length > 0;

    const partes = descreverFiltros();
    const qtd = encontradas.length + (encontradas.length === 1 ? ' receita' : ' receitas');
    resumo.textContent = partes.length ? qtd + ' para: ' + partes.join(', ') : 'Todas as receitas (' + qtd + ')';
    botaoLimpar.hidden = partes.length === 0;

    // Marca a categoria escolhida
    cardsCategoria.forEach(function (card) {
        const ativa = card.dataset.categoria === filtros.categoria;
        card.classList.toggle('categoria-card--ativa', ativa);
        if (ativa) {
            card.setAttribute('aria-current', 'true');
        } else {
            card.removeAttribute('aria-current');
        }
    });
}

/* ---------- Eventos ---------- */
cardsCategoria.forEach(function (card) {
    card.addEventListener('click', function (evento) {
        evento.preventDefault(); // filtra sem recarregar a página
        const escolhida = card.dataset.categoria;
        filtros.categoria = filtros.categoria === escolhida ? null : escolhida;
        atualizar();
        document.getElementById('resultados').scrollIntoView({ behavior: 'smooth' });
    });
});

/* O js/index.js já liga/desliga o chip; aqui só lemos o resultado */
chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
        const tipo = chip.dataset.filtro;
        filtros[tipo] = chip.getAttribute('aria-pressed') === 'true' ? chip.dataset.valor : null;
        atualizar();
    });
});

botaoLimpar.addEventListener('click', function () {
    filtros.categoria = null;
    filtros.texto = '';
    filtros.tempo = null;
    filtros.porcoes = null;
    filtros.dificuldade = null;
    chips.forEach(function (chip) { chip.setAttribute('aria-pressed', 'false'); });
    if (campoBusca) campoBusca.value = '';
    history.replaceState(null, '', 'categorias.html');
    atualizar();
});

/* ---------- Início ---------- */
if (campoBusca && filtros.texto) {
    campoBusca.value = filtros.texto;
}
atualizar();

// Veio da busca ou de um link de categoria: rola até os resultados
if (filtros.texto || filtros.categoria) {
    document.getElementById('resultados').scrollIntoView();
}
