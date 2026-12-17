/*
 * ============================================================================
 * MÓDULO: data.js — Dados iniciais, migrações e persistência local
 * ============================================================================
 * Banco independente salvo no localStorage.
 * ATENÇÃO: Não altere DB_KEY após começar a vender, para não perder os dados.
 * ============================================================================
 */
'use strict';

// ── 1. CHAVE DO BANCO E CATÁLOGO INICIAL ────────────────────────
const DB_KEY = 'devkayko_sorveteria_v1';

// Instalação nova: sem vendas, funcionários, caixa, salários ou movimentações.
// Preços do catálogo são sugestões editáveis; estoque inicial sempre zero.
const INITIAL_SERVICES = [
    { name: 'Cobertura extra', category: 'Adicionais', unit: 'unidade', price: 3 },
    { name: 'Granulado extra', category: 'Adicionais', unit: 'unidade', price: 2 }
];

// Mini Paleta Premium — produtos individuais vendidos por unidade.
const PREMIUM_PALETAS = [
    { name: 'Mini Paleta Premium - Chocolate Branco', category: 'Mini Paleta Premium', code: 'MPP-CHOC-BRANCO', cost: 0, price: 10, stock: 0, minStock: 5, image: '' },
    { name: 'Mini Paleta Premium - Chocolate Black', category: 'Mini Paleta Premium', code: 'MPP-CHOC-BLACK', cost: 0, price: 10, stock: 0, minStock: 5, image: '' },
    { name: 'Mini Paleta Premium - Morango com Leite Condensado', category: 'Mini Paleta Premium', code: 'MPP-MORANGO-LC', cost: 0, price: 10, stock: 0, minStock: 5, image: '' },
    { name: 'Mini Paleta Premium - Brigadeiro de Colher', category: 'Mini Paleta Premium', code: 'MPP-BRIG-COLHER', cost: 0, price: 10, stock: 0, minStock: 5, image: '' },
    { name: 'Mini Paleta Premium - Leite com Avelã', category: 'Mini Paleta Premium', code: 'MPP-LEITE-AVELA', cost: 0, price: 10, stock: 0, minStock: 5, image: '' },
    { name: 'Mini Paleta Premium - Bolo de Rolo', category: 'Mini Paleta Premium', code: 'MPP-BOLO-ROLO', cost: 0, price: 10, stock: 0, minStock: 5, image: '' }
];

// Catálogo complementar de produtos (a migração nunca sobrescreve itens editados).
const NEW_CATALOG_PRODUCTS = [
    { name: 'Sorvete 1,5 L - Chocolate', category: 'Sorvete Pote 1,5 L', code: 'SP15-01', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete 1,5 L - Morango', category: 'Sorvete Pote 1,5 L', code: 'SP15-02', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete 1,5 L - Napolitano', category: 'Sorvete Pote 1,5 L', code: 'SP15-03', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete 1,5 L - Flocos', category: 'Sorvete Pote 1,5 L', code: 'SP15-04', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete 1,5 L - Nata Goiaba', category: 'Sorvete Pote 1,5 L', code: 'SP15-05', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Açaí 900 ml', category: 'Açaí Pote 900 ml', code: 'ACAI-900', price: 27, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete 1 L - Açaí com Leitinho', category: 'Sorvete Pote 1 L', code: 'SP1L-ACAI-LEITINHO', price: 35, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete 1 L - Pavê', category: 'Sorvete Pote 1 L', code: 'SP1L-01', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete 1 L - Leite Trufado', category: 'Sorvete Pote 1 L', code: 'SP1L-02', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete 1 L - Leite com Avelã', category: 'Sorvete Pote 1 L', code: 'SP1L-03', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete 1 L - Delicia de Abacaxi', category: 'Sorvete Pote 1 L', code: 'SP1L-04', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete 1 L - Brigadeiro de Colher', category: 'Sorvete Pote 1 L', code: 'SP1L-05', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete 1 L - Chocolate Belga Crocante', category: 'Sorvete Pote 1 L', code: 'SP1L-06', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete Zero Açúcar - Açaí zero açúcar', category: 'Zero Açúcar', code: 'SZ-01', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Sorvete Zero Açúcar - Chocolate Zero', category: 'Zero Açúcar', code: 'SZ-02', price: 30, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Salada de Frutas 300 ml', category: 'Salada de Frutas', code: 'SF-300', price: 10, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Salada de Frutas 400 ml', category: 'Salada de Frutas', code: 'SF-400', price: 14, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cobertura Chocolate', category: 'Coberturas', code: 'COB-01', price: 15, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cobertura Morango', category: 'Coberturas', code: 'COB-02', price: 12, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cobertura Caramelo', category: 'Coberturas', code: 'COB-03', price: 12, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Picolé Especial 60 g - Cookies', category: 'Picolés Especiais', code: 'PIC-ESP-01', price: 7, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Picolé Especial 60 g - Sensação', category: 'Picolés Especiais', code: 'PIC-ESP-02', price: 7, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Picolé Especial 60 g - Chocolate zero açúcar', category: 'Picolés Especiais', code: 'PIC-ESP-03', price: 7, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cremosinn - Leite condensado', category: 'Cremosinn', code: 'CREM-01', price: 2, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cremosinn - Açaí com banana', category: 'Cremosinn', code: 'CREM-02', price: 2, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cremosinn - Chocolate branco', category: 'Cremosinn', code: 'CREM-03', price: 2, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cremosinn - Morango', category: 'Cremosinn', code: 'CREM-04', price: 2, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cremosinn - Blue', category: 'Cremosinn', code: 'CREM-05', price: 2, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cremosinn - Frutas tropicais', category: 'Cremosinn', code: 'CREM-06', price: 2, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cremosinn - Maracujá', category: 'Cremosinn', code: 'CREM-07', price: 2, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cremosinn - Coco', category: 'Cremosinn', code: 'CREM-08', price: 2, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cremosinn - Graviola', category: 'Cremosinn', code: 'CREM-09', price: 2, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Cremosinn - Uva', category: 'Cremosinn', code: 'CREM-10', price: 2, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Água Mineral 500 ml', category: 'Água Mineral', code: 'AG-500', price: 2, cost: 0, stock: 0, minStock: 5, image: '' },
    { name: 'Água Mineral 1,5 L', category: 'Água Mineral', code: 'AG-1500', price: 4, cost: 0, stock: 0, minStock: 5, image: '' }
];

const DEFAULT_POPSICLES = [
    { name: 'Picolé de Açaí', category: 'Picolés', code: 'PIC-ACAI', cost: 0, price: 2, stock: 0, minStock: 5, image: 'assets/sem-foto.webp' },
    { name: 'Picolé de Amendoim', category: 'Picolés', code: 'PIC-AMENDOIM', cost: 0, price: 2, stock: 0, minStock: 5, image: 'assets/sem-foto.webp' },
    { name: 'Picolé de Chocolate', category: 'Picolés', code: 'PIC-CHOC', cost: 0, price: 2, stock: 0, minStock: 5, image: 'assets/sem-foto.webp' },
    { name: 'Picolé de Coco', category: 'Picolés', code: 'PIC-COCO', cost: 0, price: 2, stock: 0, minStock: 5, image: 'assets/sem-foto.webp' },
    { name: 'Picolé de Leite Condensado', category: 'Picolés', code: 'PIC-COND', cost: 0, price: 2, stock: 0, minStock: 5, image: 'assets/sem-foto.webp' },
    { name: 'Picolé de Limão', category: 'Picolés', code: 'PIC-LIMAO', cost: 0, price: 2, stock: 0, minStock: 5, image: 'assets/sem-foto.webp' },
    { name: 'Picolé de Maçã Verde', category: 'Picolés', code: 'PIC-MACA', cost: 0, price: 2, stock: 0, minStock: 5, image: 'assets/sem-foto.webp' },
    { name: 'Picolé de Maracujá', category: 'Picolés', code: 'PIC-MARACUJA', cost: 0, price: 2, stock: 0, minStock: 5, image: 'assets/sem-foto.webp' },
    { name: 'Picolé de Milho Verde', category: 'Picolés', code: 'PIC-MILHO', cost: 0, price: 2, stock: 0, minStock: 5, image: 'assets/sem-foto.webp' },
    { name: 'Picolé de Morango', category: 'Picolés', code: 'PIC-MORANGO', cost: 0, price: 2, stock: 0, minStock: 5, image: 'assets/sem-foto.webp' }
];

const INITIAL_PRODUCTS = [
    ...DEFAULT_POPSICLES,
    ...PREMIUM_PALETAS,
    ...NEW_CATALOG_PRODUCTS
];

// ── 2. SABORES DE SORVETE POR QUILO ─────────────────────────────
const INITIAL_FLAVORS = [
    'Morango',
    'Brigadeiro',
    'Chiclete',
    'Napolitano',
    'Sonho de Valsa',
    'Abacaxi',
    'Coco',
    'Maracujá',
    'Maçã Verde',
    'Creme com Passas',
    'Nata Goiaba',
    'Flocos'
];

// Fotos padrão dos sabores vendidos por quilo.
const DEFAULT_FLAVOR_IMAGES = {
    'Morango': 'assets/sem-foto.webp',
    'Brigadeiro': 'assets/sem-foto.webp',
    'Chiclete': 'assets/sem-foto.webp',
    'Napolitano': 'assets/sem-foto.webp',
    'Sonho de Valsa': 'assets/sem-foto.webp',
    'Abacaxi': 'assets/sem-foto.webp',
    'Coco': 'assets/sem-foto.webp',
    'Maracujá': 'assets/sem-foto.webp',
    'Maçã Verde': 'assets/sem-foto.webp',
    'Creme com Passas': 'assets/sem-foto.webp',
    'Nata Goiaba': 'assets/sem-foto.webp',
    'Flocos': 'assets/sem-foto.webp'
};

const LEGACY_FLAVORS = [
    'Chocolate', 'Morango', 'Creme', 'Flocos', 'Baunilha',
    'Doce de leite', 'Coco', 'Napolitano', 'Maracujá', 'Açaí'
];

// ── 3. CONFIGURAÇÃO DE MILK-SHAKES ──────────────────────────────
const MILK_FLAVORS = {
    tradicional: ['Brigadeiro', 'Chiclete', 'Coco', 'Creme com Passas', 'Flocos', 'Maracujá', 'Morango'],
    especial: ['Ninho com Nutella', 'Ninho com Oreo', 'Ninho Trufado', 'Ovomaltine', 'Kinder Ovo', 'Sensação', 'Cookies']
};

const MILK_PRICES = {
    tradicional: { 300: 12, 400: 14, 500: 16 },
    especial: { 300: 15, 400: 17, 500: 19 }
};

function defaultMilkConfig() {
    return {
        prices: structuredClone(MILK_PRICES),
        flavors: Object.entries(MILK_FLAVORS).flatMap(([type, names]) =>
            names.map(name => ({ type, name, image: '', soldOut: false }))
        )
    };
}

function normalizeMilkConfig(value) {
    const base = defaultMilkConfig();
    if (!value || typeof value !== 'object') {
        return base;
    }

    for (const type of Object.keys(MILK_FLAVORS)) {
        for (const size of ['300', '400', '500']) {
            const price = Number(value.prices?.[type]?.[size]);
            if (Number.isFinite(price) && price > 0 && price < 100000) {
                base.prices[type][size] = price;
            }
        }
    }

    // Preserva sabores cadastrados pelo dono, exclusões, fotos e disponibilidade.
    if (Array.isArray(value.flavors)) {
        const seen = new Set();
        base.flavors = value.flavors
            .filter(f =>
                f &&
                ['tradicional', 'especial'].includes(f.type) &&
                typeof f.name === 'string' &&
                f.name.trim().length > 0 &&
                f.name.length <= 120
            )
            .slice(0, 500)
            .map(f => ({
                type: f.type,
                publicCatalogId: typeof f.publicCatalogId === 'string' ? f.publicCatalogId : '',
                name: f.name.trim(),
                image: typeof f.image === 'string' ? f.image.slice(0, 400) : '',
                soldOut: f.soldOut === true,
                options: Array.isArray(f.options)
                    ? f.options
                        .filter(o => o && typeof o.label === 'string' && Number.isFinite(Number(o.price)))
                        .slice(0, 12)
                        .map(o => ({ label: o.label, price: Number(o.price) }))
                    : []
            }))
            .filter(f => {
                const key = `${f.type}|${f.name.toLocaleLowerCase('pt-BR')}`;
                if (seen.has(key)) {
                    return false;
                }
                seen.add(key);
                return true;
            });
    }

    return base;
}

// ── 4. ESTRUTURA LIMPA, NORMALIZAÇÃO E VALIDAÇÃO ────────────────
const uid = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;

function freshData() {
    return {
        version: 1,
        businessType: 'sorveteria',
        settings: {
            name: 'Sorveteria',
            phone: '',
            city: '',
            address: '',
            weightPrice: 69.90
        },
        flavors: INITIAL_FLAVORS.map(name => ({
            id: uid(),
            name,
            category: 'Sorvetes',
            image: DEFAULT_FLAVOR_IMAGES[name] || ''
        })),
        products: INITIAL_PRODUCTS.map(item => ({ id: uid(), ...item })),
        services: INITIAL_SERVICES.map(item => ({ id: uid(), ...item })),
        milkshakes: defaultMilkConfig(),
        employees: [],
        movements: [],
        sales: [],
        sessions: [],
        tableOrders: [],
        goals: { daily: 0, monthly: 0 },
        ui: { theme: 'light', favorites: [], operatorId: '' },
        security: null,         // senha do dono
        cashSecurity: null,     // senha operacional para abrir/fechar/desbloquear o caixa
        recoverySecurity: null, // verificador do código de recuperação do dono
        lastBackup: null
    };
}

function normalizeData(data) {
    const legacyNames = ['sorveteria manager', 'papelaria manager', 'minha papelaria', 'minha sorveteria'];
    if (legacyNames.includes(String(data.settings.name || '').trim().toLocaleLowerCase('pt-BR'))) {
        data.settings.name = 'Sorveteria';
    }

    data.flavors = Array.isArray(data.flavors) ? data.flavors : [];
    data.tableOrders = Array.isArray(data.tableOrders) ? data.tableOrders.filter(order => order && typeof order === 'object' && typeof order.id === 'string') : [];
    data.milkshakes = normalizeMilkConfig(data.milkshakes);

    if (Array.isArray(data.services)) {
        data.services = data.services.filter(item => {
            const isDemo = item.name === 'Milk-shake 300 ml' &&
                item.category === 'Bebidas' &&
                item.unit === 'unidade' &&
                Number(item.price) === 15;
            if (!isDemo) {
                return true;
            }
            return Array.isArray(data.sales) && data.sales.some(s => (s.items || []).some(i => i.id === item.id));
        });
    }

    const normalizeFlavor = name => String(name || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();

    const oldDefaultsOnly = data.flavors.length === LEGACY_FLAVORS.length &&
        data.flavors.every(f => LEGACY_FLAVORS.some(old => normalizeFlavor(old) === normalizeFlavor(f.name)));

    if (oldDefaultsOnly) {
        const existingByName = new Map(data.flavors.map(f => [normalizeFlavor(f.name), f]));
        data.flavors = INITIAL_FLAVORS.map(name => {
            const existing = existingByName.get(normalizeFlavor(name));
            return existing
                ? { ...existing, name, category: existing.category || 'Sorvetes' }
                : { id: uid(), name, category: 'Sorvetes', image: DEFAULT_FLAVOR_IMAGES[name] || '' };
        });
    } else {
        for (const name of INITIAL_FLAVORS) {
            if (!data.flavors.some(f => normalizeFlavor(f.name) === normalizeFlavor(name))) {
                data.flavors.push({ id: uid(), name, category: 'Sorvetes', image: DEFAULT_FLAVOR_IMAGES[name] || '' });
            }
        }
    }

    data.flavors.forEach(f => {
        f.soldOut = f.soldOut === true;
        if (typeof f.image !== 'string') {
            f.image = '';
        }
        if (!f.image.trim()) {
            const defaultName = INITIAL_FLAVORS.find(name => normalizeFlavor(name) === normalizeFlavor(f.name));
            if (defaultName) {
                f.image = DEFAULT_FLAVOR_IMAGES[defaultName] || '';
            }
        }
    });

    data.products = Array.isArray(data.products) ? data.products : [];

    // Produtos descontinuados a pedido do proprietário.
    // Remove somente o cadastro do estoque; vendas e comandas antigas mantêm
    // seus próprios registros históricos e valores já lançados.
    const removedProductCodes = new Set([
        'PIC-PISTACHE-60', 'SC-01', 'SC-02', 'SC-03',
        'CASQ', 'CASCAO', 'COPO200', 'POTE500', 'POTE1000'
    ]);
    const removedProductNames = new Set([
        'picole pistache 60 g',
        'super cremoso - leite trufado (270 ml)',
        'super cremoso - napolitano (270 ml)',
        'super cremoso - bombom de doce de leite (110 g)',
        'copo 200 ml', 'pote 1 litro', 'pote 500 ml',
        'cascao', 'casquinha'
    ]);
    const normalizeProductName = value => String(value || '')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase('pt-BR').replace(/\s+/g, ' ').trim();
    data.products = data.products.filter(product =>
        !removedProductCodes.has(String(product.code || '').trim().toUpperCase()) &&
        !removedProductNames.has(normalizeProductName(product.name))
    );

    for (const paleta of PREMIUM_PALETAS) {
        const present = data.products.some(p =>
            String(p.code || '').toUpperCase() === paleta.code ||
            String(p.name || '').trim().toLocaleLowerCase('pt-BR') === paleta.name.toLocaleLowerCase('pt-BR')
        );
        if (!present) {
            data.products.push({ id: uid(), ...paleta });
        }
    }

    for (const product of NEW_CATALOG_PRODUCTS) {
        const found = data.products.some(p =>
            String(p.code || '').toUpperCase() === product.code ||
            String(p.name || '').trim().toLocaleLowerCase('pt-BR') === product.name.toLocaleLowerCase('pt-BR')
        );
        if (!found) {
            data.products.push({ id: uid(), ...product });
        }
    }

    for (const pop of DEFAULT_POPSICLES) {
        const existing = data.products.find(p =>
            String(p.code || '').toUpperCase() === pop.code ||
            String(p.name || '').trim().toLocaleLowerCase('pt-BR') === pop.name.toLocaleLowerCase('pt-BR')
        );
        if (existing) {
            if (existing.image === undefined || existing.image === null) {
                existing.image = pop.image;
            }
            if (!existing.category) {
                existing.category = pop.category;
            }
            if (!(Number(existing.price) > 0)) {
                existing.price = pop.price;
            }
            if (!Number.isFinite(Number(existing.minStock))) {
                existing.minStock = pop.minStock;
            }
            if (!Number.isFinite(Number(existing.stock))) {
                existing.stock = pop.stock;
            }
        } else {
            data.products.push({ id: uid(), ...pop });
        }
    }

    data.settings.weightPrice = Number.isFinite(Number(data.settings.weightPrice)) && Number(data.settings.weightPrice) > 0
        ? Number(data.settings.weightPrice)
        : 69.90;
    delete data.settings.scoopPrice;

    data.goals = data.goals && typeof data.goals === 'object'
        ? { daily: Number(data.goals.daily) || 0, monthly: Number(data.goals.monthly) || 0 }
        : { daily: 0, monthly: 0 };

    data.ui = data.ui && typeof data.ui === 'object'
        ? {
            theme: data.ui.theme === 'dark' ? 'dark' : 'light',
            favorites: Array.isArray(data.ui.favorites)
                ? [...new Set(data.ui.favorites.filter(x => typeof x === 'string' && /^(p|s):/.test(x)))].slice(0, 500)
                : [],
            operatorId: typeof data.ui.operatorId === 'string' ? data.ui.operatorId : ''
        }
        : { theme: 'light', favorites: [], operatorId: '' };

    const validCredential = record =>
        record &&
        typeof record === 'object' &&
        typeof record.salt === 'string' &&
        typeof record.hash === 'string' &&
        Number.isSafeInteger(record.iterations) &&
        record.iterations >= 100000;

    data.security = validCredential(data.security) ? data.security : null;
    data.cashSecurity = validCredential(data.cashSecurity)
        ? data.cashSecurity
        : validCredential(data.operatorSecurity)
            ? data.operatorSecurity
            : null;
    data.operatorSecurity = null;
    data.recoverySecurity = validCredential(data.recoverySecurity) ? data.recoverySecurity : null;

    data.employees.forEach(e => {
        if (!e.department) {
            e.department = e.role || 'Geral';
        }
        if (!e.hiredAt) {
            e.hiredAt = '';
        }
        if (!e.status) {
            e.status = e.dismissedAt ? 'dismissed' : 'active';
        }
    });

    data.movements.forEach(m => {
        if (typeof m.voided !== 'boolean') {
            m.voided = false;
        }
    });

    return data;
}

function validData(data) {
    if (!data || data.version !== 1 || data.businessType !== 'sorveteria' || !data.settings || typeof data.settings.name !== 'string') {
        return false;
    }
    const collections = ['products', 'services', 'employees', 'movements', 'sales', 'sessions'];
    if (!Array.isArray(data.flavors) || data.flavors.length > 3000 || !data.flavors.every(f => f && typeof f.id === 'string' && typeof f.name === 'string')) {
        return false;
    }
    if (!collections.every(key => Array.isArray(data[key]) && data[key].length <= 200000)) {
        return false;
    }
    return collections.every(key => data[key].every(item => item && typeof item === 'object' && typeof item.id === 'string'));
}

// ── 5. SINCRONIZAÇÃO COM CATÁLOGO PUBLICADO (cardapio-dados.js) ─
let storageError = false;

function syncPublishedCatalog(data) {
    const catalog = window.CARDAPIO_DADOS;
    if (!catalog || !Array.isArray(catalog.categories)) {
        return data;
    }

    const normalized = text => String(text || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    const groupPrefixes = {
        'picoles-tradicionais': 'Picolé de ',
        'mini-paleta-premium': 'Mini Paleta Premium - ',
        'sorvete-1-5-litro': 'Sorvete 1,5 L - ',
        'sorvete-1-litro': 'Sorvete 1 L - ',
        'sorvete-1-l-acai-com-leitinho': 'Sorvete 1 L - ',
        'sorvete-1-l-sabores-especiais': 'Sorvete 1 L - ',
        'zero-acucar': 'Sorvete Zero Açúcar - ',
        'super-cremosos': 'Super Cremoso - ',
        'picoles-especiais': 'Picolé Especial 60 g - ',
        'cremosinn': 'Cremosinn - ',
        'coberturas': 'Cobertura '
    };

    // Códigos oficiais definidos pelo proprietário. A chave usa o ID estável
    // do item publicado, permitindo atualizar também cadastros já existentes.
    const standardizedProductCodes = {
        'super-cremosos-leite-trufado': 'SUPC-01',
        'super-cremosos-napolitano': 'SUPC-02',
        'super-cremosos-bombom-de-doce-de-leite': 'SUPC-03',
        'picole-pistache-picole-pistache': 'PIC-ESP-04',
        'batidinha-de-acai-batidinha-de-acai': 'BDA-01'
    };

    const usedProductIds = new Set();
    const groups = Array.isArray(data.products) ? data.products : (data.products = []);
    const flavors = Array.isArray(data.flavors) ? data.flavors : (data.flavors = []);
    const milk = data.milkshakes || (data.milkshakes = defaultMilkConfig());

    for (const category of catalog.categories) {
        if (!category || !Array.isArray(category.items)) {
            continue;
        }
        const id = String(category.id || '');

        if (id === 'sorvete-por-quilo') {
            for (const item of category.items) {
                if (!item || !item.id || !item.name) {
                    continue;
                }
                let flavor = flavors.find(f => f.publicCatalogId === item.id) ||
                    flavors.find(f => normalized(f.name) === normalized(item.name) && !f.publicCatalogId);
                if (!flavor) {
                    flavor = { id: uid(), name: item.name, category: 'Sorvetes', image: '', soldOut: false };
                    flavors.push(flavor);
                }
                flavor.publicCatalogId = item.id;
                flavor.name = String(item.name);
                if (item.image) {
                    flavor.image = String(item.image);
                }
                flavor.soldOut = typeof item.soldOut === 'boolean' ? item.soldOut : Boolean(flavor.soldOut);
            }
            continue;
        }

        if (id === 'milk-shakes-tradicionais' || id === 'milk-shakes-especiais') {
            const type = id === 'milk-shakes-tradicionais' ? 'tradicional' : 'especial';
            for (const item of category.items) {
                if (!item || !item.id || !item.name) {
                    continue;
                }
                const match = milk.flavors.find(f => f.publicCatalogId === item.id) ||
                    milk.flavors.find(f => f.type === type && normalized(f.name) === normalized(item.name) && !f.publicCatalogId);
                const flavor = match || { type, name: item.name, image: '', soldOut: false };
                if (!match) {
                    milk.flavors.push(flavor);
                }
                flavor.publicCatalogId = item.id;
                flavor.name = String(item.name);
                if (item.image) {
                    flavor.image = String(item.image);
                }
                flavor.soldOut = typeof item.soldOut === 'boolean' ? item.soldOut : Boolean(flavor.soldOut);
                flavor.options = Array.isArray(item.options)
                    ? item.options.map(o => ({ label: String(o.label || ''), price: Number(o.price) || 0 }))
                    : [];
                if (Array.isArray(item.options)) {
                    for (const opt of item.options) {
                        const size = String(opt.label || '').match(/(300|400|500)/)?.[1];
                        const price = Number(opt.price);
                        if (size && Number.isFinite(price) && price > 0) {
                            milk.prices[type][size] = price;
                        }
                    }
                }
            }
            continue;
        }

        for (const item of category.items) {
            if (!item || typeof item.id !== 'string' || !item.name) {
                continue;
            }
            const variants = Array.isArray(item.options) && item.options.length
                ? item.options
                : [{ label: '', price: item.price }];

            for (const opt of variants) {
                const suffix = opt.label ? '-' + normalized(opt.label).replaceAll(' ', '-') : '';
                const catalogKey = item.id + suffix;
                const nameWithPrefix = (groupPrefixes[id] || '') + item.name;
                const publicName = opt.label ? `${nameWithPrefix} ${opt.label}` : nameWithPrefix;
                const desired = normalized(publicName);

                let product = groups.find(p => p.publicCatalogId === catalogKey);
                if (!product) {
                    const candidates = groups.filter(p =>
                        !p.publicCatalogId &&
                        !usedProductIds.has(p.id) &&
                        (
                            normalized(p.name) === desired ||
                            normalized(p.name).endsWith(' ' + desired) ||
                            (id === 'picoles-tradicionais' && normalized(p.name) === normalized('Picolé de ' + item.name)) ||
                            (id === 'salada-de-frutas' && normalized(p.name) === normalized('Salada de Frutas ' + opt.label))
                        )
                    );
                    if (candidates.length === 1) {
                        product = candidates[0];
                    }
                }

                if (!product) {
                    product = {
                        id: uid(),
                        name: publicName,
                        category: category.name,
                        code: ('WEB-' + catalogKey).toUpperCase(),
                        cost: 0,
                        stock: 0,
                        minStock: 5
                    };
                    groups.push(product);
                }

                usedProductIds.add(product.id);
                product.publicCatalogId = catalogKey;
                if (standardizedProductCodes[catalogKey]) {
                    product.code = standardizedProductCodes[catalogKey];
                }
                product.name = publicName;
                if (item.image) {
                    product.image = String(item.image);
                }
                const price = Number(opt.price);
                if (Number.isFinite(price) && price >= 0) {
                    product.price = price;
                }
                if (!product.category) {
                    product.category = category.name;
                }
            }
        }
    }

    return data;
}

// ── 6. LEITURA, GRAVAÇÃO E BACKUP JSON ──────────────────────────
function loadData() {
    try {
        const raw = localStorage.getItem(DB_KEY);
        if (!raw) {
            return syncPublishedCatalog(freshData());
        }
        const data = JSON.parse(raw);
        if (!validData(data)) {
            throw Error('Registros locais incompatíveis');
        }
        const previousCodes = new Map((Array.isArray(data.products) ? data.products : [])
            .map(product => [product.id, product.code]));
        const normalizedData = syncPublishedCatalog(normalizeData(data));
        const officialCodes = new Set(['SUPC-01', 'SUPC-02', 'SUPC-03', 'PIC-ESP-04', 'BDA-01']);
        const hasCodeMigration = normalizedData.products.some(product =>
            officialCodes.has(product.code) && previousCodes.get(product.id) !== product.code
        );
        // Persiste somente quando a migração de códigos realmente alterou
        // produtos existentes; não reinicializa nem substitui o banco local.
        if (hasCodeMigration) {
            try {
                localStorage.setItem(DB_KEY, JSON.stringify(normalizedData));
            } catch {
                // Os dados continuam disponíveis em memória; o próximo salvamento
                // normal do sistema tentará persistir a atualização novamente.
            }
        }
        return normalizedData;
    } catch {
        storageError = true;
        alert('Não foi possível ler os registros antigos. Nenhum dado foi sobrescrito. Restaure um backup ou examine o armazenamento antes de salvar novos registros.');
        return freshData();
    }
}

let db = loadData();

function saveData() {
    if (storageError) {
        alert('O armazenamento anterior está com erro. Para proteger os dados existentes, o salvamento foi bloqueado nesta aba.');
        return false;
    }
    try {
        localStorage.setItem(DB_KEY, JSON.stringify(db));
        return true;
    } catch {
        alert('Não foi possível salvar. O armazenamento pode estar cheio ou bloqueado. Faça backup antes de continuar.');
        return false;
    }
}

function commit(modifier) {
    const original = structuredClone(db);
    try {
        modifier();
        if (!saveData()) {
            db = original;
            return false;
        }
        return true;
    } catch (error) {
        db = original;
        alert(error.message || 'Erro ao salvar');
        return false;
    }
}

function exportData() {
    const snapshot = structuredClone(db);
    const when = new Date().toISOString();
    snapshot.lastBackup = when;
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sorveteria-manager-backup-${new Date().toLocaleDateString('sv-SE')}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2500);
    commit(() => { db.lastBackup = when; });
}

async function importData(file) {
    if (!file || file.size > 30 * 1024 * 1024) {
        throw Error('Escolha um backup JSON de até 30 MB.');
    }
    let data;
    try {
        data = JSON.parse(await file.text());
    } catch {
        throw Error('O arquivo JSON não pôde ser lido.');
    }
    if (!validData(data)) {
        throw Error('O arquivo não é um backup compatível do Sorveteria Manager.');
    }
    if (!confirm('ATENÇÃO: restaurar substitui todos os dados locais, inclusive vendas e estoque. Deseja continuar?')) {
        return false;
    }
    const original = db;
    db = syncPublishedCatalog(normalizeData(data));
    if (!saveData()) {
        db = original;
        return false;
    }
    return true;
}
