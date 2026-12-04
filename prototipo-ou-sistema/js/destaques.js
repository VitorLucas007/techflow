/*
 * Carrossel "Cursos em destaque" (index.html).
 * - Troca sozinho a cada 4s, mas pausa ao passar o mouse, ao receber foco e pelo botão
 *   "Pausar rotação" (WCAG 2.2.2).
 * - Não troca sozinho se "Reduzir movimento" estiver ativo ou se o sistema pedir menos movimento.
 */
(function () {
    'use strict';

    var secao = document.getElementById('destaques');
    if (!secao) { return; }

    var lista = document.getElementById('destaque-lista');
    var slides = Array.prototype.slice.call(secao.querySelectorAll('.destaque-slide'));
    var btnPausa = document.getElementById('destaque-pausa');
    var atual = 0;
    var timer = null;
    var pausadoPeloUsuario = false;
    var sobre = false;

    function menosMovimento() {
        return document.documentElement.classList.contains('a11y-menos-movimento') ||
            (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    function mostrar(i) {
        atual = (i + slides.length) % slides.length;
        slides.forEach(function (s, n) { s.hidden = n !== atual; });
    }

    function parar() { if (timer) { clearInterval(timer); timer = null; } }

    function atualizar() {
        parar();
        var rodando = !pausadoPeloUsuario && !sobre && !menosMovimento();
        if (rodando) { timer = setInterval(function () { mostrar(atual + 1); }, 4000); }
        // Parado: o leitor de tela pode anunciar a troca manual
        lista.setAttribute('aria-live', rodando ? 'off' : 'polite');
        var parado = pausadoPeloUsuario || menosMovimento();
        btnPausa.textContent = parado ? 'Retomar rotação' : 'Pausar rotação';
        btnPausa.setAttribute('aria-pressed', String(pausadoPeloUsuario));
        btnPausa.disabled = menosMovimento();
    }

    document.getElementById('destaque-anterior').addEventListener('click', function () { mostrar(atual - 1); });
    document.getElementById('destaque-proximo').addEventListener('click', function () { mostrar(atual + 1); });
    btnPausa.addEventListener('click', function () { pausadoPeloUsuario = !pausadoPeloUsuario; atualizar(); });

    secao.addEventListener('mouseenter', function () { sobre = true; atualizar(); });
    secao.addEventListener('mouseleave', function () { sobre = false; atualizar(); });
    secao.addEventListener('focusin', function () { sobre = true; atualizar(); });
    secao.addEventListener('focusout', function () { sobre = false; atualizar(); });
    document.addEventListener('techflow:preferencias', atualizar);

    mostrar(0);
    atualizar();
})();
