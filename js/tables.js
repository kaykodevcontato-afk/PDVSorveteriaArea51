/*
 * MÓDULO: mesas.js — Atendimento por mesa e comanda.
 * Persistência compartilhada com o banco local já existente (DB_KEY preservada).
 */
'use strict';

let pendingTableOrderId = null;
let selectedTableOrderId = null;
let editingTableOrderId = null;

const tableOrderMoney = value => Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const tableOrderTotal = order => (order.items || []).reduce((sum, item) => {
    const line = item.lineTotal != null ? Number(item.lineTotal) : Number(item.price || 0) * Number(item.qty || 0);
    return sum + (Number.isFinite(line) ? line : 0);
}, 0);
const openTableOrders = () => (db.tableOrders || []).filter(order => order.status !== 'closed' && order.status !== 'cancelled');

function renderTables() {
    const host = document.getElementById('tableOrdersList');
    if (!host) return;
    const orders = openTableOrders().slice().sort((a, b) => String(a.openedAt).localeCompare(String(b.openedAt)));
    const selected = orders.find(order => order.id === selectedTableOrderId);
    host.innerHTML = orders.map(order => {
        const total = tableOrderTotal(order);
        const itemCount = (order.items || []).reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
        const title = order.kind === 'mesa' ? `Mesa ${order.number}` : `Comanda ${order.number}`;
        return `<article class="table-order-card ${order.id === selectedTableOrderId ? 'selected' : ''}">
          <div class="table-order-card-head"><div><strong>${esc(title)}</strong><small>${esc(order.customer || 'Cliente não identificado')} · ${esc(order.operatorName || 'Atendente não informado')}</small></div><span class="table-order-status">Aberta</span></div>
          <div class="table-order-card-total"><span>${itemCount} item(ns)</span><strong>${tableOrderMoney(total)}</strong></div>
          <div class="table-order-card-items">${(order.items || []).map(item => `<div><span>${Number(item.qty) || 0}× ${esc(item.name)}</span><strong>${tableOrderMoney(item.lineTotal != null ? item.lineTotal : Number(item.price || 0) * Number(item.qty || 0))}</strong></div>`).join('') || '<small>Pedido ainda sem itens.</small>'}</div>
          <div class="table-order-card-actions">
            <button type="button" class="btn btn-ghost" data-table-action="select" data-id="${esc(order.id)}">${order.id === selectedTableOrderId ? 'Selecionada' : 'Selecionar'}</button>
            <button type="button" class="btn btn-secondary" data-table-action="print" data-id="${esc(order.id)}">Imprimir comanda</button>
            <button type="button" class="btn btn-secondary" data-table-action="edit" data-id="${esc(order.id)}">Editar pedido</button>
            <button type="button" class="btn btn-primary" data-table-action="checkout" data-id="${esc(order.id)}">Fechar conta</button>
            <button type="button" class="btn btn-danger" data-table-action="cancel" data-id="${esc(order.id)}">Cancelar abertura</button>
          </div>
        </article>`;
    }).join('') || '<p class="muted table-orders-empty">Nenhuma mesa ou comanda aberta. Abra um atendimento acima.</p>';
    const count = document.getElementById('tableOrdersCount');
    if (count) count.textContent = `${orders.length} atendimento(s) aberto(s)`;
    const selectedLabel = document.getElementById('selectedTableOrderLabel');
    if (selectedLabel) selectedLabel.textContent = selected ? `Selecionada: ${selected.kind === 'mesa' ? 'Mesa ' + selected.number : 'Comanda ' + selected.number}` : 'Nenhuma comanda selecionada';
    const addButton = document.getElementById('sendCartToTable');
    if (addButton) { addButton.disabled = !selected || !cart.length; addButton.textContent = editingTableOrderId ? 'Salvar alterações do pedido' : 'Adicionar carrinho à mesa/comanda'; }

    // O seletor dentro de Venda atual oferece os dois destinos: mesa/comanda ou venda normal.
    const destination = document.getElementById('cartTableOrderSelect');
    if (destination) {
        const current = selectedTableOrderId || '';
        destination.innerHTML = '<option value="">Venda normal — sem mesa</option>' + orders.map(order => {
            const label = order.kind === 'mesa' ? `Mesa ${order.number}` : `Comanda ${order.number}`;
            return `<option value="${esc(order.id)}">${esc(label)}${order.customer ? ' · ' + esc(order.customer) : ''}</option>`;
        }).join('');
        destination.value = orders.some(order => order.id === current) ? current : '';
    }
    const quickSend = document.getElementById('sendCartFromSale');
    if (quickSend) {
        quickSend.disabled = !selected || !cart.length;
        quickSend.textContent = editingTableOrderId ? 'Salvar pedido na mesa/comanda' : 'Enviar pedido para mesa/comanda';
    }
    const hint = document.getElementById('cartTableDestinationHint');
    if (hint) hint.textContent = selected
        ? `Pedido destinado a ${selected.kind === 'mesa' ? 'Mesa ' + selected.number : 'Comanda ' + selected.number}. Use o botão para enviar sem cobrar agora.`
        : 'Sem mesa selecionada: finalize normalmente no pagamento.';
}

function createTableOrder() {
    if (!activeSession()) return toast('Abra o caixa antes de iniciar uma mesa ou comanda.');
    if (!operatorUnlocked) return requestCashPassword('resume');
    const kind = document.getElementById('tableOrderKind').value;
    const number = kind === 'mesa'
        ? document.getElementById('tableOrderNumber').value.trim()
        : `C-${String((db.tableOrders || []).filter(o => o.kind === 'comanda').length + 1).padStart(3, '0')}`;
    const customer = document.getElementById('tableOrderCustomer').value.trim();
    if (kind === 'mesa' && !number) return toast('Informe o número da mesa.');
    const duplicate = openTableOrders().some(order => order.kind === kind && String(order.number) === String(number));
    if (duplicate) return toast(`${kind === 'mesa' ? 'Mesa' : 'Comanda'} já está em atendimento.`);
    const operator = HR.currentOperator();
    const order = {
        id: uid(), kind, number, customer,
        items: [], status: 'open',
        openedAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
        operatorId: operator?.id || null,
        operatorName: operator?.name || 'Dono / responsável'
    };
    if (!commit(() => { db.tableOrders = Array.isArray(db.tableOrders) ? db.tableOrders : []; db.tableOrders.push(order); })) return;
    selectedTableOrderId = order.id;
    document.getElementById('tableOrderCustomer').value = '';
    renderTables();
    toast(`${kind === 'mesa' ? 'Mesa' : 'Comanda'} ${number} aberta.`);
}

function sendCartToTable() {
    const order = openTableOrders().find(item => item.id === selectedTableOrderId);
    if (!order) return toast('Selecione uma mesa ou comanda aberta.');
    if (!cart.length) return toast('Adicione produtos ao carrinho antes de enviar.');
    const items = structuredClone(cart);
    const editing = editingTableOrderId === order.id;
    if (!commit(() => {
        const target = db.tableOrders.find(item => item.id === order.id && item.status !== 'closed');
        if (!target) throw Error('Esta comanda já foi encerrada.');
        target.items = editing ? items : [...(target.items || []), ...items];
        target.updatedAt = new Date().toISOString();
    })) return;
    editingTableOrderId = null;
    cart = [];
    document.getElementById('discountValue').value = '0';
    document.getElementById('receivedAmount').value = '';
    render();
    renderTables();
    toast(editing ? 'Pedido da mesa atualizado. O estoque será baixado no fechamento da conta.' : 'Pedido enviado para a mesa/comanda. O estoque será baixado no fechamento da conta.');
}

function editTableOrder(id) {
    const order = openTableOrders().find(item => item.id === id);
    if (!order) return toast('Mesa ou comanda não encontrada.');
    if (!activeSession()) return toast('Abra o caixa antes de editar um pedido.');
    if (!operatorUnlocked) return requestCashPassword('resume');
    if (cart.length && editingTableOrderId !== id && !confirm('O carrinho atual será substituído pelos itens desta mesa para edição. Continuar?')) return;
    selectedTableOrderId = order.id;
    editingTableOrderId = order.id;
    pendingTableOrderId = null;
    cart = structuredClone(order.items || []);
    document.getElementById('discountValue').value = '0';
    document.getElementById('receivedAmount').value = '';
    document.getElementById('saleNote').value = '';
    document.getElementById('posLastSale').textContent = `Editando pedido de ${order.kind === 'mesa' ? 'Mesa ' + order.number : 'Comanda ' + order.number}. Adicione ou remova itens e salve as alterações.`;
    renderCart();
    renderTables();
    document.getElementById('sendCartToTable').scrollIntoView({ behavior: 'smooth', block: 'center' });
    toast('Pedido carregado para edição. Ao terminar, clique em Salvar alterações do pedido.');
}

function checkoutTableOrder(id) {
    const order = openTableOrders().find(item => item.id === id);
    if (!order) return toast('Mesa ou comanda não encontrada.');
    if (!order.items?.length) return toast('Adicione produtos antes de fechar a conta.');
    if (cart.length && !confirm('O carrinho atual será substituído pelos itens desta comanda. Continuar?')) return;
    cart = structuredClone(order.items);
    editingTableOrderId = null;
    pendingTableOrderId = order.id;
    selectedTableOrderId = order.id;
    document.getElementById('discountValue').value = '0';
    document.getElementById('receivedAmount').value = '';
    document.getElementById('saleNote').value = `${order.kind === 'mesa' ? 'Mesa ' + order.number : 'Comanda ' + order.number}${order.customer ? ' · ' + order.customer : ''}`;
    document.getElementById('posLastSale').textContent = `Fechando ${order.kind === 'mesa' ? 'Mesa ' + order.number : 'Comanda ' + order.number}. Confira o pagamento e conclua a venda.`;
    renderCart();
    document.getElementById('paymentMethod').focus();
    document.getElementById('finishSale').scrollIntoView({ behavior: 'smooth', block: 'center' });
    toast('Itens carregados no caixa. Escolha o pagamento e conclua a venda para encerrar a comanda.');
}



function cancelTableOrder(id) {
    const order = openTableOrders().find(item => item.id === id);
    if (!order) return toast('Mesa ou comanda não encontrada.');
    if (!activeSession()) return toast('Abra o caixa antes de cancelar uma mesa ou comanda.');
    if (!operatorUnlocked) return requestCashPassword('resume');
    const title = order.kind === 'mesa' ? `Mesa ${order.number}` : `Comanda ${order.number}`;
    const hasItems = Array.isArray(order.items) && order.items.length > 0;
    const warning = hasItems
        ? `\n\nATENÇÃO: existem ${order.items.length} produto(s) nesta comanda. O pedido será descartado, sem cobrança e sem baixa de estoque.`
        : '\n\nNenhum produto será cobrado.';
    if (!confirm(`Cancelar a abertura de ${title}?${warning}\n\nEssa ação não é o fechamento normal da conta.`)) return;
    if (!commit(() => {
        const target = db.tableOrders.find(item => item.id === id && item.status !== 'closed' && item.status !== 'cancelled');
        if (!target) throw Error('Este atendimento já foi encerrado ou cancelado.');
        target.status = 'cancelled';
        target.cancelledAt = new Date().toISOString();
        target.updatedAt = target.cancelledAt;
    })) return;
    if (editingTableOrderId === id || pendingTableOrderId === id) {
        editingTableOrderId = null;
        pendingTableOrderId = null;
        cart = [];
        const discount = document.getElementById('discountValue');
        const received = document.getElementById('receivedAmount');
        if (discount) discount.value = '0';
        if (received) received.value = '';
        render();
    }
    if (selectedTableOrderId === id) selectedTableOrderId = null;
    renderTables();
    toast(`${title} cancelada. Nenhuma venda ou baixa de estoque foi realizada.`);
}

function printTableOrder(id) {
    const order = openTableOrders().find(item => item.id === id);
    if (!order) return toast('Mesa ou comanda não encontrada.');
    const title = order.kind === 'mesa' ? `Mesa ${order.number}` : `Comanda ${order.number}`;
    const rows = (order.items || []).map(item => {
        const qty = Number(item.qty) || 0;
        const unit = Number(item.price) || 0;
        const total = item.lineTotal != null ? Number(item.lineTotal) : unit * qty;
        return `<tr><td>${qty}x ${esc(item.name)}</td><td>${tableOrderMoney(total)}</td></tr>`;
    }).join('');
    const opened = order.openedAt ? new Date(order.openedAt).toLocaleString('pt-BR') : new Date().toLocaleString('pt-BR');
    const popup = window.open('', '_blank', 'width=420,height=700');
    if (!popup) return toast('Permita pop-ups neste site para imprimir a comanda.');
    popup.document.open();
    popup.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Comanda - ${esc(title)}</title><style>
      @page{size:58mm auto;margin:3mm}*{box-sizing:border-box}body{font:12px Arial,sans-serif;color:#111;width:100%;margin:0}h1{font-size:18px;text-align:center;margin:0 0 5px}p{margin:3px 0}.muted{color:#444;font-size:10px}.rule{border-top:1px dashed #333;margin:9px 0}table{width:100%;border-collapse:collapse;font-size:11px}td{padding:5px 0;vertical-align:top}td:last-child{text-align:right;white-space:nowrap;padding-left:5px}.total{display:flex;justify-content:space-between;font-size:15px;font-weight:bold;margin-top:8px}.foot{text-align:center;margin-top:14px;font-size:10px}@media print{body{width:auto}}
    </style></head><body><h1>COMANDA</h1><p style="text-align:center;font-weight:bold">${esc(title)}</p><div class="rule"></div><p>Cliente: ${esc(order.customer || 'Não informado')}</p><p>Atendente: ${esc(order.operatorName || 'Não informado')}</p><p class="muted">Abertura: ${esc(opened)}</p><div class="rule"></div><table><tbody>${rows || '<tr><td>Sem itens</td><td></td></tr>'}</tbody></table><div class="rule"></div><div class="total"><span>TOTAL</span><span>${tableOrderMoney(tableOrderTotal(order))}</span></div><p class="foot">Documento para conferência — não é comprovante de pagamento.</p><script>window.addEventListener('load',()=>{window.print();});</script></body></html>`);
    popup.document.close();
}

function bindTableOrders() {
    const create = document.getElementById('createTableOrder');
    if (!create) return;
    create.addEventListener('click', createTableOrder);
    document.getElementById('tableOrderKind').addEventListener('change', event => {
        const isTable = event.target.value === 'mesa';
        document.getElementById('tableOrderNumberWrap').hidden = !isTable;
    });
    document.getElementById('sendCartToTable').addEventListener('click', sendCartToTable);
    const destination = document.getElementById('cartTableOrderSelect');
    if (destination) destination.addEventListener('change', event => {
        selectedTableOrderId = event.target.value || null;
        editingTableOrderId = null;
        renderTables();
    });
    const quickSend = document.getElementById('sendCartFromSale');
    if (quickSend) quickSend.addEventListener('click', sendCartToTable);
    document.getElementById('tableOrdersList').addEventListener('click', event => {
        const button = event.target.closest('[data-table-action]');
        if (!button) return;
        if (button.dataset.tableAction === 'select') {
            selectedTableOrderId = button.dataset.id;
            editingTableOrderId = null;
            renderTables();
        } else if (button.dataset.tableAction === 'print') {
            printTableOrder(button.dataset.id);
        } else if (button.dataset.tableAction === 'edit') {
            editTableOrder(button.dataset.id);
        } else if (button.dataset.tableAction === 'checkout') {
            checkoutTableOrder(button.dataset.id);
        } else if (button.dataset.tableAction === 'cancel') {
            cancelTableOrder(button.dataset.id);
        }
    });
    renderTables();
}

bindTableOrders();
