/*
 * ============================================================================
 * MÓDULO: icecream.js — Sorvete vendido por peso (kg)
 * ============================================================================
 * Calcula o preço a partir do peso da balança (g) ou do valor desejado (R$).
 * O preço por quilo é configurável pelo dono na aba "Sabores e preços".
 * ============================================================================
 */
'use strict';

// ── 1. ESTADO E CÁLCULO POR PESO ────────────────────────────────
let iceChosenFlavors = new Set();

function quoteIce() {
    const price = Number(db.settings.weightPrice);
    if (!Number.isFinite(price) || price <= 0) {
        return null;
    }

    const raw = Number($('iceAmount').value);
    if (!positive($('iceAmount').value) || raw > 1000000) {
        return null;
    }

    const fromValue = $('iceInputMode').value === 'valor';
    // Calcula em centavos para evitar diferenças no meio centavo por ponto flutuante.
    const total = fromValue
        ? fromCents(toCents(raw))
        : fromCents(Math.round(raw * toCents(price) / 1000 + 1e-9));
    const grams = fromValue ? (total / price) * 1000 : raw;

    if (total <= 0 || !Number.isFinite(grams) || grams <= 0) {
        return null;
    }

    return {
        mode: 'peso',
        qty: grams / 1000,
        unit: 'kg',
        weightGrams: grams,
        fromValue,
        price,
        total,
        description: `${fromValue ? '≈ ' : ''}${grams.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} g · ${money(price)}/kg`
    };
}

// ── 2. RENDERIZAÇÃO NO PDV E NA GESTÃO DE SABORES ───────────────
function renderIce() {
    if (!$('iceCalculator')) {
        return;
    }

    $('icePriceSummary').textContent = `${money(db.settings.weightPrice)}/kg`;

    const amountMode = $('iceInputMode').value;
    $('iceAmountLabel').textContent = amountMode === 'valor' ? 'Valor em reais (R$)' : 'Peso em gramas (g)';
    $('iceAmount').placeholder = amountMode === 'valor' ? 'Ex.: 20.00' : 'Ex.: 350';

    const available = new Set(db.flavors.filter(f => !f.soldOut).map(f => f.id));
    iceChosenFlavors = new Set([...iceChosenFlavors].filter(id => available.has(id)));

    $('iceFlavors').innerHTML = db.flavors.map(f => `
        <button
            type="button"
            class="ice-flavor ice-flavor-card ${f.soldOut ? 'flavor-sold-out' : ''}"
            data-ice-flavor="${esc(f.id)}"
            aria-pressed="${iceChosenFlavors.has(f.id)}"
            ${f.soldOut ? 'disabled aria-disabled="true"' : ''}
            title="${f.soldOut ? 'Esgotado' : 'Selecionar'} ${esc(f.name)}"
        >
            <span class="ice-flavor-photo">
                <img
                    src="${esc(f.image || 'assets/sem-foto.webp')}"
                    alt="Foto de ${esc(f.name)}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='assets/sem-foto.webp'"
                >
            </span>
            <span class="ice-flavor-name">
                ${esc(f.name)}
                ${f.soldOut ? '<span class="sold-out-chip">ESGOTADO</span>' : ''}
            </span>
        </button>
    `).join('') || '<small>Nenhum sabor cadastrado. Peça ao dono para cadastrar.</small>';

    const quote = quoteIce();
    $('iceCalcTotal').textContent = quote ? money(quote.total) : money(0);
    $('iceQuoteDetail').textContent = quote ? quote.description : 'Informe o peso ou o valor para calcular';
    $('iceAddToCart').disabled = !quote || !available.size;
}

function renderFlavors() {
    if (!Access.isOwner()) {
        return;
    }

    $('flavorRows').innerHTML = db.flavors.map(f => `
        <tr>
            <td><b>${esc(f.name)}</b></td>
            <td>${esc(f.category || 'Sorvetes')}</td>
            <td>
                <button
                    type="button"
                    class="btn ${f.soldOut ? 'btn-danger' : 'btn-secondary'}"
                    data-ice-status="${esc(f.id)}"
                    title="Alternar disponibilidade"
                >${f.soldOut ? '⛔ Esgotado · Liberar' : '✓ Disponível · Esgotar'}</button>
                ${actionButtons('flavors', f.id)}
            </td>
        </tr>
    `).join('') || emptyRow(3, 'Cadastre seus sabores para começar.');

    $('iceWeightPrice').value = Number(db.settings.weightPrice);
}

// ── 3. ADIÇÃO AO CARRINHO E EVENTOS ─────────────────────────────
function addIceToCart() {
    const quote = quoteIce();
    if (!quote) {
        return toast('Informe um peso ou valor válido.');
    }
    if (!db.flavors.some(f => !f.soldOut)) {
        return toast('Todos os sabores estão esgotados.');
    }

    const flavors = db.flavors
        .filter(f => iceChosenFlavors.has(f.id) && !f.soldOut)
        .map(f => f.name);
    const flavorText = flavors.length ? flavors.join(' + ') : 'Sortido / não informado';

    const item = {
        kind: 'ice',
        id: uid(),
        name: `Sorvete por peso · ${flavorText}`,
        mode: 'peso',
        flavors,
        unit: 'kg',
        price: quote.price,
        qty: quote.qty,
        weightGrams: quote.weightGrams,
        fromValue: quote.fromValue,
        lineTotal: quote.total,
        cost: 0
    };

    // Cada pesagem é independente; não junta pesos de clientes diferentes.
    cart.push(item);
    $('iceAmount').value = '';
    iceChosenFlavors.clear();
    renderIce();
    renderCart();
    toast(`Sorvete adicionado: ${money(quote.total)}. Finalize no pagamento.`);
}

function bindIceEvents() {
    $('flavorRows').addEventListener('click', event => {
        const button = event.target.closest('[data-ice-status]');
        if (!button || !Access.requireOwner()) {
            return;
        }
        const flavor = db.flavors.find(f => f.id === button.dataset.iceStatus);
        if (!flavor) {
            return;
        }
        if (commit(() => { flavor.soldOut = !flavor.soldOut; })) {
            if (flavor.soldOut) {
                iceChosenFlavors.delete(flavor.id);
            }
            render();
            toast(`${flavor.name}: ${flavor.soldOut ? 'Esgotado' : 'Disponível'}`);
        }
    });

    $('iceFlavors').addEventListener('click', event => {
        const button = event.target.closest('[data-ice-flavor]');
        if (!button) {
            return;
        }
        const id = button.dataset.iceFlavor;
        if (!db.flavors.some(f => f.id === id && !f.soldOut)) {
            return;
        }
        if (iceChosenFlavors.has(id)) {
            iceChosenFlavors.delete(id);
        } else {
            iceChosenFlavors.add(id);
        }
        renderIce();
    });

    $('iceInputMode').addEventListener('change', () => {
        $('iceAmount').value = '';
        renderIce();
    });
    $('iceAmount').addEventListener('input', renderIce);
    $('iceAddToCart').addEventListener('click', addIceToCart);

    $('icePricesForm').addEventListener('submit', event => {
        event.preventDefault();
        if (!Access.requireOwner()) {
            return;
        }
        const weight = Number($('iceWeightPrice').value);
        if (!positive($('iceWeightPrice').value) || weight > 100000) {
            return toast('Preço inválido. Informe um valor positivo por quilo.');
        }
        if (commit(() => { db.settings.weightPrice = fromCents(toCents(weight)); })) {
            render();
            toast('Preço por quilo atualizado com sucesso.');
        }
    });
}
