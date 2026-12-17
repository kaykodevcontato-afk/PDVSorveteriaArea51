/*
 * ============================================================================
 * MÓDULO: fotos-pasta-local.js — Seletor de pasta de fotos do computador
 * ============================================================================
 * Cada clique em "Selecionar pasta de fotos" abre novamente o seletor para
 * permitir trocar a pasta, mesmo quando já existe uma pasta salva.
 * As fotos escolhidas são copiadas para o armazenamento local do navegador.
 * ============================================================================
 */
(() => {
    'use strict';

    // ── 1. BANCO LOCAL DE PASTA E LEITURA DE ARQUIVOS ──────────
    const DB_NAME = 'devkayko_sorveteria_pasta_fotos_v1';
    const STORE = 'pastas';
    let selectedFiles = [];

    function openDb() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, 1);
            request.onupgradeneeded = () => {
                if (!request.result.objectStoreNames.contains(STORE)) {
                    request.result.createObjectStore(STORE);
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async function saveFolder(handle) {
        const idb = await openDb();
        try {
            await new Promise((resolve, reject) => {
                const tx = idb.transaction(STORE, 'readwrite');
                tx.objectStore(STORE).put(handle, 'pasta-fotos');
                tx.oncomplete = resolve;
                tx.onerror = () => reject(tx.error);
            });
        } finally {
            idb.close();
        }
    }

    async function collectImages(directory, prefix = '') {
        const files = [];
        for await (const [name, handle] of directory.entries()) {
            if (handle.kind === 'file' && /\.(png|jpe?g|webp)$/i.test(name)) {
                files.push({ name, path: prefix + name, handle });
            } else if (handle.kind === 'directory') {
                files.push(...await collectImages(handle, prefix + name + '/'));
            }
        }
        return files;
    }

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[char]));
    }

    // ── 2. INTERFACE DO SELETOR DE FOTOS ───────────────────────
    async function chooseInto(input, button) {
        if (!window.showDirectoryPicker) {
            alert('Seu navegador não oferece acesso direto à pasta. Use Microsoft Edge ou Google Chrome atualizado.');
            return;
        }

        button.disabled = true;
        const oldText = button.textContent;
        button.textContent = 'Abrindo pasta…';

        try {
            // Abrir o seletor em todo clique permite trocar a pasta salva.
            const folder = await window.showDirectoryPicker({
                mode: 'read',
                id: 'sorveteria-fotos'
            });

            let permission = await folder.queryPermission({ mode: 'read' });
            if (permission !== 'granted') {
                permission = await folder.requestPermission({ mode: 'read' });
            }
            if (permission !== 'granted') {
                throw new Error('Permissão de leitura da pasta não concedida.');
            }

            button.textContent = 'Lendo nova pasta…';
            const files = await collectImages(folder);
            if (!files.length) {
                throw new Error('Não encontrei JPG, PNG ou WebP nessa pasta ou nas subpastas. A pasta anterior foi mantida.');
            }

            // Só substitui a pasta salva depois de confirmar que a nova tem imagens.
            await saveFolder(folder);
            selectedFiles = files.sort((a, b) => a.path.localeCompare(b.path, 'pt-BR'));

            let picker = document.getElementById('localFolderPhotoChoice');
            if (!picker) {
                picker = document.createElement('select');
                picker.id = 'localFolderPhotoChoice';
                picker.setAttribute('aria-label', 'Escolha uma foto da pasta');
                input.insertAdjacentElement('afterend', picker);
            }

            picker.innerHTML = '<option value="">Selecione uma foto da pasta…</option>' +
                selectedFiles
                    .map((file, index) => `<option value="${index}">${escapeHtml(file.path)}</option>`)
                    .join('');
            picker.value = '';
            picker.style.borderColor = '';
            picker.title = `${selectedFiles.length} foto(s) encontradas na pasta selecionada`;

            picker.onchange = async () => {
                if (picker.value === '') {
                    return;
                }
                try {
                    const file = await selectedFiles[Number(picker.value)].handle.getFile();
                    const transfer = new DataTransfer();
                    transfer.items.add(file);
                    input.files = transfer.files;
                    picker.title = 'Foto selecionada: ' + file.name;
                    picker.style.borderColor = '#16a34a';
                } catch (error) {
                    alert('Não consegui abrir essa foto: ' + error.message);
                }
            };

            picker.focus();
            alert(`${selectedFiles.length} foto(s) encontrada(s) na nova pasta. Escolha uma imagem na lista.`);
        } catch (error) {
            if (error.name !== 'AbortError') {
                alert(error.message || 'Não foi possível acessar a pasta.');
            }
        } finally {
            button.disabled = false;
            button.textContent = oldText;
        }
    }

    window.escolherFotoDaPasta = button => {
        const input = button.closest('#modalFields')?.querySelector('input[name="localPhoto"]');
        if (!input) {
            return;
        }
        chooseInto(input, button);
    };
})();
