
// ==================================================
// CATEGORIAS DO CARDÁPIO
// ==================================================

const categories = [
    'Todos',
    'Porções e combos',
    'Salgados fritos',
    'Salgados finos',
    'Mini lanches',
    'Bebidas'
];


// ==================================================
// PRODUTOS DO CARDÁPIO
// ==================================================

const items = [

    // Salgados fritos

    {
        id: 'trad',
        cat: 2,
        name: 'Salgados tradicionais',
        desc: 'Frango, carne e queijo.',
        price: 70,
        unit: 'o cento',
        img: 'tradicionais',
        pos: 'left 49%',
        size: '112% auto'
    },
    {
        id: 'premium',
        cat: 2,
        name: 'Salgados premium',
        desc: 'Frango, carne, queijo, quibe e mini churros.',
        price: 80,
        unit: 'o cento',
        img: 'premium',
        pos: 'center 43%',
        size: '110% auto'
    },
    {
        id: 'pastel',
        cat: 2,
        name: 'Mini pastéis',
        desc: 'Recheio de carne.',
        price: 85,
        unit: 'o cento',
        img: 'pasteis',
        pos: 'center 72%',
        size: '110% auto'
    },

    // Porções e combos

    {
        id: 'porcao',
        cat: 1,
        name: 'Porção premium',
        desc: '20 unidades de frango, carne, queijo e mini churros.',
        price: 17,
        unit: '20 unidades',
        img: 'porcao',
        size: '830% auto',
        pos: '2% center'
    },
    {
        id: 'combo',
        cat: 1,
        name: 'Mega combo',
        desc: '20 salgados + batata P + Guaraná 1 L.',
        price: 26.99,
        unit: 'combo',
        img: 'combo',
        size: '125% auto',
        pos: '50% 74%'
    },
    {
        id: 'extra',
        cat: 1,
        name: 'Turbine sua porção',
        desc: 'Batata P + Guaraná Antarctica 350 ml.',
        price: 9.99,
        unit: 'adicional',
        img: 'adicional',
        size: '120% auto',
        pos: '42% 91%'
    },

    // Salgados finos

    {
        id: 'cartucho',
        cat: 3,
        name: 'Cartuchinhos',
        desc: 'Frango, carne ou doce de leite.',
        price: 130,
        unit: 'o cento',
        img: 'finos',
        size: '330% auto',
        pos: '10% 24%'
    },
    {
        id: 'croquete',
        cat: 3,
        name: 'Croquete de camarão',
        desc: 'Salgado fino de camarão.',
        price: 140,
        unit: 'o cento',
        img: 'finos',
        size: '330% auto',
        pos: '10% 44%'
    },
    {
        id: 'empada',
        cat: 3,
        name: 'Mini empada',
        desc: 'Recheio de frango.',
        price: 150,
        unit: 'o cento',
        img: 'finos',
        size: '330% auto',
        pos: '10% 64%'
    },
    {
        id: 'camafeu',
        cat: 3,
        name: 'Camafeu de camarão',
        desc: 'Salgado fino de camarão.',
        price: 160,
        unit: 'o cento',
        img: 'finos',
        size: '330% auto',
        pos: '10% 86%'
    },

    // Mini lanches
    // Quantidades e valores sujeitos à confirmação.

    {
        id: 'dog',
        cat: 4,
        name: 'Mini dog',
        desc: 'Carne moída, salsicha e batata palha. Mínimo 50 unidades.',
        price: null,
        listed: 140,
        img: 'minis',
        size: '169% auto',
        pos: 'left 35%'
    },
    {
        id: 'pizza',
        cat: 4,
        name: 'Mini pizza',
        desc: 'Calabresa e mussarela. Mínimo 50 unidades.',
        price: null,
        listed: 150,
        img: 'minis',
        size: '169% auto',
        pos: 'left 57%'
    },
    {
        id: 'sand',
        cat: 4,
        name: 'Mini sanduíches',
        desc: 'Pedido mínimo de 50 unidades.',
        price: null,
        listed: 180,
        img: 'minis',
        size: '169% auto',
        pos: 'left 78%'
    },

    // Bebidas

    {
        id: 'tropical',
        cat: 5,
        name: 'Guaraná Tropical',
        desc: '250 ml.',
        price: 2.5,
        unit: 'unidade',
        img: 'bebidas',
        size: '215% auto',
        pos: 'left 49%'
    },
    {
        id: 'coca250',
        cat: 5,
        name: 'Coca-Cola / Guaraná Jesus',
        desc: '250 ml. Indique o sabor nas observações.',
        price: 4,
        unit: 'unidade',
        img: 'bebidas',
        size: '215% auto',
        pos: 'right 49%'
    },
    {
        id: 'lata',
        cat: 5,
        name: 'Refrigerante em lata',
        desc: '350 ml: Coca-Cola, Fanta, Guaraná Jesus ou Antarctica.',
        price: 6,
        unit: 'unidade',
        img: 'bebidas',
        size: '215% auto',
        pos: 'left 85%'
    },
    {
        id: 'refri1',
        cat: 5,
        name: 'Refrigerante 1 L',
        desc: 'Guaraná Antarctica, Coca-Cola ou Guaraná Jesus.',
        price: 10,
        unit: 'unidade',
        img: 'bebidas',
        size: '215% auto',
        pos: 'right 85%'
    }
];
