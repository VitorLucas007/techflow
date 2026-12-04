/*
 * Painel de acessibilidade do TechFlow.
 * - Tamanho do texto (5 níveis), alto contraste, tema escuro,
 *   botões maiores e menos movimento.
 * - Foco no <main> ao usar o link "Pular para o conteúdo" (o link fica no HTML).
 * - Preferências salvas em localStorage e aplicadas em todas as páginas.
 * Carregar no <head> (sem defer) para evitar "flash" antes de aplicar o tema.
 */
(function () {
    'use strict';

    var CHAVE = 'techflow-acessibilidade';
    var FONTE_MAX = 5;
    var padrao = { fonte: 0, contraste: false, escuro: false, alvos: false, movimento: false };
    var prefs = carregar();

    function carregar() {
        var salvo = {};
        try { salvo = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { salvo = {}; }
        var p = {};
        for (var k in padrao) { p[k] = salvo.hasOwnProperty(k) ? salvo[k] : padrao[k]; }
        p.fonte = Math.min(Math.max(parseInt(p.fonte, 10) || 0, 0), FONTE_MAX);
        // respeita a preferência do sistema na primeira visita
        if (!salvo.hasOwnProperty('movimento') && window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches) { p.movimento = true; }
        if (!salvo.hasOwnProperty('escuro') && window.matchMedia &&
            window.matchMedia('(prefers-color-scheme: dark)').matches) { p.escuro = true; }
        return p;
    }

    function salvar() {
        try { localStorage.setItem(CHAVE, JSON.stringify(prefs)); } catch (e) { /* sem armazenamento: segue sem salvar */ }
    }

    function aplicar() {
        var h = document.documentElement;
        if (prefs.fonte > 0) { h.setAttribute('data-a11y-fonte', prefs.fonte); } else { h.removeAttribute('data-a11y-fonte'); }
        h.classList.toggle('a11y-contraste-alto', prefs.contraste);
        h.classList.toggle('a11y-alvos-grandes', prefs.alvos);
        h.classList.toggle('a11y-menos-movimento', prefs.movimento);
        h.setAttribute('data-bs-theme', prefs.escuro && !prefs.contraste ? 'dark' : 'light');
        document.dispatchEvent(new CustomEvent('techflow:preferencias'));
    }

    aplicar();

    document.addEventListener('DOMContentLoaded', function () {
        prepararConteudo();
        criarPainel();
    });

    // O link "Pular para o conteúdo" e o id/tabindex do <main> já estão no HTML
    // (funcionam sem JavaScript). Aqui só garantimos o foco no <main> ao ativar o link.
    function prepararConteudo() {
        var link = document.querySelector('.skip-link');
        var main = document.querySelector('main');
        if (!link || !main) { return; }
        link.addEventListener('click', function () { main.focus(); });
    }

    function criarPainel() {
        var botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'btn btn-primary a11y-toggle';
        botao.id = 'a11y-botao';
        botao.setAttribute('aria-expanded', 'false');
        botao.setAttribute('aria-controls', 'a11y-painel');
        botao.setAttribute('aria-label', 'Opções de acessibilidade');
        botao.innerHTML = '<i class="bi bi-universal-access-circle" aria-hidden="true"></i>';

        var painel = document.createElement('section');
        painel.id = 'a11y-painel';
        painel.className = 'a11y-panel p-3';
        painel.hidden = true;
        painel.setAttribute('aria-labelledby', 'a11y-titulo');
        painel.innerHTML =
            '<div class="d-flex justify-content-between align-items-center mb-3">' +
              '<h2 class="h5 mb-0" id="a11y-titulo">Acessibilidade</h2>' +
              '<button type="button" class="btn btn-outline-secondary" id="a11y-fechar">Fechar</button>' +
            '</div>' +
            '<p class="fw-semibold mb-2" id="a11y-rotulo-fonte">Tamanho do texto: <span id="a11y-nivel"></span></p>' +
            '<div class="btn-group w-100 mb-3" role="group" aria-labelledby="a11y-rotulo-fonte">' +
              '<button type="button" class="btn btn-outline-primary" id="a11y-menor" aria-label="Diminuir texto">A−</button>' +
              '<button type="button" class="btn btn-outline-primary" id="a11y-padrao" aria-label="Tamanho padrão do texto">A</button>' +
              '<button type="button" class="btn btn-outline-primary" id="a11y-maior" aria-label="Aumentar texto">A+</button>' +
            '</div>' +
            opcao('a11y-contraste', 'Alto contraste', 'Preto, branco e amarelo, com bordas bem marcadas.') +
            opcao('a11y-escuro', 'Tema escuro', 'Fundo escuro para ambientes com pouca luz.') +
            opcao('a11y-alvos', 'Botões e campos maiores', 'Facilita o clique e o toque, com mais espaço entre eles.') +
            opcao('a11y-movimento', 'Reduzir movimento', 'Desliga animações e transições.') +
            '<button type="button" class="btn btn-outline-secondary w-100 mt-2" id="a11y-restaurar">Restaurar padrão</button>' +
            '<p class="visually-hidden" id="a11y-aviso" role="status" aria-live="polite"></p>';

        document.body.appendChild(painel);
        document.body.appendChild(botao);

        var aviso = painel.querySelector('#a11y-aviso');
        var nivel = painel.querySelector('#a11y-nivel');
        var campos = {
            contraste: painel.querySelector('#a11y-contraste'),
            escuro: painel.querySelector('#a11y-escuro'),
            alvos: painel.querySelector('#a11y-alvos'),
            movimento: painel.querySelector('#a11y-movimento')
        };

        function sincronizar(msg) {
            aplicar();
            salvar();
            nivel.textContent = prefs.fonte === 0 ? 'padrão' : (100 + [0, 12.5, 25, 50, 75, 100][prefs.fonte]) + '%';
            painel.querySelector('#a11y-menor').disabled = prefs.fonte === 0;
            painel.querySelector('#a11y-maior').disabled = prefs.fonte === FONTE_MAX;
            for (var k in campos) { campos[k].checked = prefs[k]; }
            campos.escuro.disabled = prefs.contraste;
            if (msg) { aviso.textContent = msg; }
        }

        function abrir() {
            painel.hidden = false;
            botao.setAttribute('aria-expanded', 'true');
            painel.querySelector('#a11y-menor').disabled ? painel.querySelector('#a11y-maior').focus() : painel.querySelector('#a11y-menor').focus();
        }
        function fechar() {
            painel.hidden = true;
            botao.setAttribute('aria-expanded', 'false');
            botao.focus();
        }

        botao.addEventListener('click', function () { painel.hidden ? abrir() : fechar(); });
        painel.querySelector('#a11y-fechar').addEventListener('click', fechar);
        document.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape' && !painel.hidden) { fechar(); }
        });

        painel.querySelector('#a11y-menor').addEventListener('click', function () {
            prefs.fonte = Math.max(prefs.fonte - 1, 0); sincronizar('Texto menor.');
        });
        painel.querySelector('#a11y-maior').addEventListener('click', function () {
            prefs.fonte = Math.min(prefs.fonte + 1, FONTE_MAX); sincronizar('Texto maior.');
        });
        painel.querySelector('#a11y-padrao').addEventListener('click', function () {
            prefs.fonte = 0; sincronizar('Tamanho padrão do texto.');
        });

        var rotulos = { contraste: 'Alto contraste', escuro: 'Tema escuro', alvos: 'Botões e campos maiores', movimento: 'Reduzir movimento' };
        Object.keys(campos).forEach(function (k) {
            campos[k].addEventListener('change', function () {
                prefs[k] = campos[k].checked;
                sincronizar(rotulos[k] + (prefs[k] ? ' ativado.' : ' desativado.'));
            });
        });

        painel.querySelector('#a11y-restaurar').addEventListener('click', function () {
            for (var k in padrao) { prefs[k] = padrao[k]; }
            sincronizar('Configurações restauradas para o padrão.');
        });

        sincronizar();
    }

    function opcao(id, titulo, ajuda) {
        return '<div class="form-check form-switch mb-3 ps-0 d-flex align-items-start gap-3">' +
            '<input class="form-check-input ms-0 flex-shrink-0" type="checkbox" role="switch" id="' + id + '" aria-describedby="' + id + '-ajuda">' +
            '<label class="form-check-label" for="' + id + '"><span class="fw-semibold d-block">' + titulo + '</span>' +
            '<small class="text-body-secondary" id="' + id + '-ajuda">' + ajuda + '</small></label></div>';
    }
})();
