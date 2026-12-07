/*
 * Filtro da lista de cursos (cursos.html).
 *
 * Requisitos atendidos:
 *  - Filtra enquanto digita e também no envio do formulário (Enter ou botão).
 *  - Ignora maiúsculas e acentos; todos os termos digitados precisam aparecer
 *    no título, na descrição, no instrutor ou nas etiquetas do curso.
 *  - A quantidade de resultados é anunciada em uma região aria-live.
 *  - Sem resultados: mensagem clara e botão "Limpar busca" que devolve o foco ao campo.
 *  - Sem JavaScript, o formulário continua enviando ?q=... e a lista fica completa.
 */
(function () {
    'use strict';

    var form = document.querySelector('form[role="search"]');
    var campo = document.getElementById('busca');
    var lista = document.querySelector('main section.row');
    if (!form || !campo || !lista) {
        return;
    }

    var itens = Array.prototype.slice.call(lista.children);
    var textos = itens.map(function (item) {
        return normalizar(item.textContent);
    });

    // Região de status: criada vazia antes de qualquer mudança, para ser anunciada.
    var status = document.createElement('p');
    status.id = 'resultado-busca';
    status.className = 'small text-body-secondary mb-3';
    status.setAttribute('role', 'status');
    lista.insertAdjacentElement('beforebegin', status);

    var vazio = document.createElement('div');
    vazio.className = 'alert alert-secondary align-items-center gap-3';
    vazio.hidden = true;
    var textoVazio = document.createElement('span');
    var limpar = document.createElement('button');
    limpar.type = 'button';
    limpar.className = 'btn btn-outline-secondary btn-sm';
    limpar.textContent = 'Limpar busca';
    vazio.appendChild(textoVazio);
    vazio.appendChild(limpar);
    lista.insertAdjacentElement('beforebegin', vazio);

    var espera;

    form.addEventListener('submit', function (evento) {
        evento.preventDefault();
        filtrar();
    });

    campo.addEventListener('input', function () {
        // Pequena pausa para o leitor de tela não anunciar a cada letra.
        clearTimeout(espera);
        espera = setTimeout(filtrar, 400);
    });

    limpar.addEventListener('click', function () {
        campo.value = '';
        filtrar();
        campo.focus();
    });

    var inicial = new URLSearchParams(window.location.search).get('q');
    if (inicial) {
        campo.value = inicial;
    }
    filtrar();

    function filtrar() {
        var digitado = campo.value.trim();
        var termos = normalizar(digitado).split(' ').filter(Boolean);
        var total = 0;

        itens.forEach(function (item, i) {
            var visivel = termos.every(function (termo) {
                return textos[i].indexOf(termo) !== -1;
            });
            item.hidden = !visivel;
            if (visivel) {
                total++;
            }
        });

        if (total === 0) {
            var mensagem = 'Nenhum curso encontrado para "' + digitado + '". Tente outro termo ou limpe a busca.';
            textoVazio.textContent = mensagem;
            status.textContent = mensagem;
        } else if (digitado === '') {
            status.textContent = 'Exibindo todos os ' + total + ' cursos.';
        } else {
            status.textContent = total + (total === 1 ? ' curso encontrado' : ' cursos encontrados') +
                ' para "' + digitado + '".';
        }
        vazio.hidden = total !== 0;
        vazio.classList.toggle('d-flex', total === 0);
        vazio.classList.toggle('flex-wrap', total === 0);
        vazio.classList.toggle('d-none', total !== 0);
    }

    document.addEventListener('keydown', function (evento) {
        if (evento.key === 'Escape') {
            document.querySelectorAll('.curso-card:hover, .curso-card:focus-within').forEach(function (card) {
                card.classList.add('curso-extra-oculto');
            });
        }
    });
    document.querySelectorAll('.curso-card').forEach(function (card) {
        card.addEventListener('mouseleave', function () {
            card.classList.remove('curso-extra-oculto');
        });
        card.addEventListener('focusout', function () {
            setTimeout(function () {
                if (!card.contains(document.activeElement)) {
                    card.classList.remove('curso-extra-oculto');
                }
            }, 0);
        });
    });

    function normalizar(texto) {
        return texto
            .normalize('NFD')
            .replace(/[̀-ͯ]/g, '')
            .toLowerCase()
            .replace(/\s+/g, ' ')
            .trim();
    }
})();
