/*
 * ============================================================================
 * MÓDULO AUXILIAR (OPCIONAL): fotos-pendentes.js
 * ============================================================================
 * Não carregado por padrão no index.html.
 * Detecta fotos adicionadas a assets/produtos por meio de manifest.json.
 * As imagens aparecem como rascunhos até o dono completar o cadastro.
 * ============================================================================
 */
(() => {
    'use strict';

    // ── 1. CONFIGURAÇÃO E NORMALIZAÇÃO DE CAMINHOS ─────────────
    const manifestUrl = new URL('../assets/produtos/manifest.json', document.currentScript?.src || location.href);
    const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[ch]));

    let manifest = [];
    let lastLoad = 0;
    let loading = false;

    function normalizePath(path) {
        return String(path || '').replace(/^\.\//, '').replace(/^\//, '');
    }

    // ── 2. CARREGAMENTO E EXIBIÇÃO DO MANIFESTO ────────────────
    async function loadManifest(force = false) {
        if (loading) {
            return;
        }
        if (!force && Date.now() - lastLoad < 30000) {
            return;
        }

        loading = true;
        const panel = document.getElementById('pendingPhotoGrid');
        try {
            const url = new URL(manifestUrl.href);
            url.searchParams.set('_', String(Date.now()));
            const response = await fetch(url, { cache: 'no-store' });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            manifest = Array.isArray(data) ? data.filter(item => item && typeof item.path === 'string') : [];
            lastLoad = Date.now();
            render(window.__sorveteriaProducts || []);
        } catch (error) {
            if (panel) {
                panel.innerHTML = '<p class="muted">Não foi possível carregar o manifesto de fotos. Confira se assets/produtos/manifest.json foi publicado no GitHub.</p>';
            }
            const count = document.getElementById('pendingPhotoCount');
            if (count) {
                count.textContent = 'Lista indisponível';
            }
            console.warn('Manifesto de fotos:', error);
        } finally {
            loading = false;
        }
    }

    function render(products) {
        const panel = document.getElementById('pendingPhotoGrid');
        const count = document.getElementById('pendingPhotoCount');
        if (!panel || !count) {
            return;
        }

        const registered = new Set((products || []).map(p => normalizePath(p.image)).filter(Boolean));
        const pending = manifest.filter(item => !registered.has(normalizePath(item.path)));
        count.textContent = `${pending.length} pendente(s)`;

        if (!pending.length) {
            panel.innerHTML = '<p class="muted">Nenhuma foto nova pendente. Quando adicionar imagens às pastas de categoria e publicar no GitHub, elas aparecerão aqui.</p>';
            return;
        }

        panel.innerHTML = pending.map((item, index) => {
            const path = normalizePath(item.path);
            const category = item.categoryLabel || item.category || 'Outros';
            const code = `NOVO-${String(index + 1).padStart(3, '0')}`;
            return `<article class="pending-photo-card">
                <img src="${esc(path)}" alt="Prévia de ${esc(item.filename || path)}" loading="lazy" onerror="this.alt='Imagem não carregada';this.style.opacity='.35'">
                <div class="pending-photo-card-body">
                    <strong>${esc(code)} · ${esc(item.filename || path.split('/').pop())}</strong>
                    <small>Categoria: ${esc(category)}</small>
                    <small class="pending-photo-warning">⚠ Falta editar este produto</small>
                    <button class="btn btn-primary" type="button" data-pending-image="${esc(path)}" data-pending-category="${esc(category)}">Cadastrar produto</button>
                </div>
            </article>`;
        }).join('');
    }

    // ── 3. API PÚBLICA E EVENTOS ───────────────────────────────
    window.renderFotosPendentes = products => {
        window.__sorveteriaProducts = products || [];
        if (manifest.length) {
            render(window.__sorveteriaProducts);
        } else {
            loadManifest();
        }
    };

    document.addEventListener('click', event => {
        const button = event.target.closest('[data-pending-image]');
        if (!button) {
            return;
        }
        window.abrirCadastroFotoPendente?.(button.dataset.pendingImage, button.dataset.pendingCategory);
    });

    // Reconsulta quando o dono retorna à tela de produtos após uma atualização do site.
    document.addEventListener('click', event => {
        if (event.target.closest('[data-page="produtos"]')) {
            loadManifest(true);
        }
    });
})();
