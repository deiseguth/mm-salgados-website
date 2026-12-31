
// ==================================================
// 01. FUNÇÕES AUXILIARES
// ==================================================

const money = n => n.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
});

const el = id => document.getElementById(id);


// ==================================================
// 02. ESTADO DA APLICAÇÃO
// ==================================================

let filter = 0;
let cart = {};
let timer;

// Recupera o pedido salvo no navegador.

try {
    cart = JSON.parse(
        localStorage.getItem('mm-order') || '{}'
    );
} catch {
    cart = {};
}


// ==================================================
// 03. RENDERIZAÇÃO DO CARDÁPIO
// ==================================================

function renderMenu() {

    // Exibe os botões de categorias.

    el('tabs').innerHTML = categories.map((category, index) => `
        <button
            class="tab ${index === filter ? 'active' : ''}"
            data-tab="${index}"
            aria-pressed="${index === filter}"
        >
            ${category}
        </button>
    `).join('');

    // Filtra e exibe os produtos.

    el('menu').innerHTML = items
        .filter(item => filter === 0 || item.cat === filter)
        .map(item => `
            <article class="card">

                <div
                    class="photo"
                    role="img"
                    aria-label="${item.name}"
                    style="
                        background-image: url(assets/${item.img}.webp);
                        background-size: ${item.size};
                        background-position: ${item.pos};
                    "
                ></div>

                <div class="card-body">

                    <span class="category">
                        ${categories[item.cat]}
                    </span>

                    <h3>${item.name}</h3>

                    <p class="desc">${item.desc}</p>

                    <div class="card-foot">

                        <div class="price">
                            ${money(item.price ?? item.listed)}

                            <small>
                                ${item.price === null
                                    ? 'quantidade a confirmar'
                                    : item.unit}
                            </small>
                        </div>

                        <button
                            class="add"
                            data-add="${item.id}"
                        >
                            ${item.price === null
                                ? 'Consultar'
                                : 'Adicionar +'}
                        </button>

                    </div>

                </div>

            </article>
        `).join('');
}


// ==================================================
// 04. NOTIFICAÇÕES
// ==================================================

function notify(text) {

    el('toast').textContent = text;
    el('toast').classList.add('show');

    clearTimeout(timer);

    timer = setTimeout(() => {
        el('toast').classList.remove('show');
    }, 2100);
}


// ==================================================
// 05. ADICIONAR PRODUTOS AO CARRINHO
// ==================================================

function add(item) {

    if (cart[item.id]) {

        cart[item.id].qty++;

    } else {

        cart[item.id] = {
            id: item.id,
            name: item.name,
            price: item.price,
            unit: item.unit || 'sob consulta',
            qty: 1
        };

    }

    update();
    notify('Adicionado ao seu pedido');
}


// ==================================================
// 06. ATUALIZAR O CARRINHO
// ==================================================

function update() {

    const entries = Object.values(cart);

    // Salva o pedido no navegador.

    try {
        localStorage.setItem(
            'mm-order',
            JSON.stringify(cart)
        );
    } catch {}

    // Atualiza o contador de itens.

    el('count').textContent = entries.reduce(
        (total, item) => total + item.qty,
        0
    );

    // Exibe os produtos adicionados.

    el('cartContent').innerHTML = entries.length

        ? entries.map(item => `
            <div class="lineitem">

                <div>

                    <strong>${item.name}</strong>

                    <small>
                        ${item.price === null
                            ? 'Valor a confirmar'
                            : money(item.price) + ' · ' + item.unit}
                    </small>

                    <div class="qty">

                        <button
                            data-minus="${item.id}"
                            aria-label="Diminuir quantidade"
                        >−</button>

                        <span>${item.qty}</span>

                        <button
                            data-plus="${item.id}"
                            aria-label="Aumentar quantidade"
                        >+</button>

                    </div>

                </div>

                <strong>
                    ${item.price === null
                        ? 'Consulta'
                        : money(item.price * item.qty)}
                </strong>

            </div>
        `).join('')

        : `
            <div class="empty">
                Seu pedido ainda está vazio.<br>
                Escolha seus favoritos no cardápio.
            </div>
        `;

    // Calcula o subtotal.

    const subtotal = entries.reduce(
        (total, item) => total + (item.price || 0) * item.qty,
        0
    );

    el('total').textContent = money(subtotal);

    // Controla o botão de finalização.

    el('finish').disabled = !entries.length;
    el('finish').style.opacity = entries.length ? 1 : 0.5;

    // Informa sobre produtos com preços não confirmados.

    el('cartNotice').textContent = entries.some(
        item => item.price === null
    )
        ? 'Itens de consulta não estão no subtotal. Confirme quantidade, valor e entrega.'
        : 'A entrega e a disponibilidade serão confirmadas pelo atendimento.';
}


// ==================================================
// 07. ABERTURA E FECHAMENTO DO CARRINHO
// ==================================================

function openCart(open) {

    el('overlay').classList.toggle('open', open);

    document.body.style.overflow = open ? 'hidden' : '';

    if (open) {
        el('cartClose').focus();
    } else {
        el('cartOpen').focus();
    }
}


// ==================================================
// 08. EVENTOS DOS BOTÕES
// ==================================================

document.addEventListener('click', event => {

    const button = event.target.closest('button');

    if (!button) return;

    // Filtrar categorias.

    if (button.dataset.tab !== undefined) {

        filter = Number(button.dataset.tab);
        renderMenu();

    }

    // Adicionar produto.

    if (button.dataset.add) {

        const item = items.find(
            item => item.id === button.dataset.add
        );

        add(item);

    }

    // Aumentar quantidade.

    if (button.dataset.plus) {

        cart[button.dataset.plus].qty++;
        update();

    }

    // Diminuir quantidade.

    if (button.dataset.minus) {

        if (--cart[button.dataset.minus].qty <= 0) {
            delete cart[button.dataset.minus];
        }

        update();

    }
});


// ==================================================
// 09. EVENTOS DO CARRINHO
// ==================================================

el('cartOpen').onclick = () => openCart(true);

el('cartClose').onclick = () => openCart(false);

el('overlay').onclick = event => {

    if (event.target === el('overlay')) {
        openCart(false);
    }

};

// Fecha o carrinho com a tecla Escape.

document.addEventListener('keydown', event => {

    if (
        event.key === 'Escape' &&
        el('overlay').classList.contains('open')
    ) {
        openCart(false);
    }

});


// ==================================================
// 10. SIMULADOR DE ORÇAMENTO
// ==================================================

function quote() {

    const rate = Number(el('tipo').value);
    const quantity = Number(el('quant').value);
    const service = Number(el('service').value);

    const base = quantity * rate / 100;

    let fee = 0;

    // Taxas de fritura no local do evento.

    if (service) {

        if (quantity <= 200) {
            fee = 100;
        } else if (quantity <= 300) {
            fee = 130;
        } else if (quantity <= 500) {
            fee = 150;
        } else if (quantity <= 700) {
            fee = 170;
        } else {
            fee = 200;
        }

    }

    const total = base + fee;

    el('estimate').textContent = money(total);

    el('detail').textContent =
        money(base) + ' em salgados' +
        (fee ? ' + ' + money(fee) + ' de fritura' : '');

    const type = rate === 60
        ? 'tradicionais'
        : 'premium';

    const serviceName = service
        ? ' + fritura no evento'
        : ' congelados';

    return {
        id: `quote-${rate}-${quantity}-${service}`,
        name: `${quantity} salgados ${type}${serviceName}`,
        price: total,
        unit: 'encomenda'
    };
}


// Atualiza o orçamento quando uma opção é alterada.

['tipo', 'quant', 'service'].forEach(id => {
    el(id).onchange = quote;
});

// Adiciona o orçamento ao carrinho.

el('addQuote').onclick = () => add(quote());


// ==================================================
// 11. FINALIZAÇÃO DO PEDIDO PELO WHATSAPP
// ==================================================

el('finish').onclick = () => {

    const entries = Object.values(cart);

    if (!entries.length) return;

    const message = [

        'Olá, M&M Salgados! Gostaria de fazer um pedido:',

        ...entries.map(item =>
            `• ${item.qty} × ${item.name}` +
            (
                item.price === null
                    ? ' (confirmar quantidade e valor)'
                    : ' — ' + money(item.qty * item.price)
            )
        ),

        '',

        'Subtotal estimado: ' + el('total').textContent,

        'Observações: ' +
            (el('notes').value.trim() || 'Nenhuma'),

        'Podem confirmar a disponibilidade e a taxa de entrega?'

    ].join('\n');

    const phone = '5598970286019';

    const url =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener');
};


// ==================================================
// 12. INICIALIZAÇÃO DA APLICAÇÃO
// ==================================================

renderMenu();
update();
quote();
