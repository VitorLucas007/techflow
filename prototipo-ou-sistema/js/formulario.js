/*
 * Validação acessível de formulários (login, cadastro e avaliação da aula).
 * Ativada em qualquer <form data-validar>.
 *
 * Requisitos atendidos:
 *  - Cada campo tem erro específico, ligado a ele por aria-describedby e aria-invalid.
 *  - O erro indica o campo, explica o problema e diz como corrigir.
 *  - Um resumo de erros recebe o foco no envio; cada item leva ao campo.
 *  - O erro não depende só de cor: há o texto "Erro:" e o ícone de borda do Bootstrap.
 *  - Os dados digitados nunca são apagados após um erro (não há recarregamento).
 *  - Sem limite de tempo: nada some ou expira sozinho.
 *
 * Opcional: data-sucesso="mensagem" no <form> impede o envio real e exibe a
 * mensagem de confirmação (usado na avaliação do curso, que é simulada).
 */
(function () {
    'use strict';

    var REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var MENSAGENS_OBRIGATORIAS = {
        'login-email': 'Informe o e-mail cadastrado para acessar sua conta.',
        'login-senha': 'Informe a senha da sua conta para entrar.',
        'cad-nome': 'Informe seu nome completo para criar sua conta.',
        'cad-email': 'Informe um endereço de e-mail para cadastrar sua conta.',
        'cad-senha': 'Crie uma senha para continuar o cadastro.',
        'cad-confirma-senha': 'Digite novamente sua senha para confirmar o cadastro.',
        'novidades-email': 'Informe seu e-mail para receber novidades sobre novos cursos.'
    };
    var MENSAGENS_EMAIL_INVALIDO = {
        'login-email': 'Digite um e-mail válido associado à sua conta.',
        'cad-email': 'Digite um e-mail válido para concluir o cadastro.',
        'novidades-email': 'Digite um e-mail válido para receber as novidades.'
    };

    document.querySelectorAll('form[data-validar]').forEach(iniciar);

    function iniciar(form) {
        // As mensagens vêm deste script, não do balão nativo do navegador.
        form.noValidate = true;

        form.addEventListener('submit', function (evento) {
            removerAvisos(form);
            var erros = validar(form);

            if (erros.length > 0) {
                evento.preventDefault();
                mostrarResumo(form, erros);
                return;
            }

            var sucesso = form.getAttribute('data-sucesso');
            if (sucesso) {
                evento.preventDefault();
                form.reset();
                mostrarSucesso(form, sucesso);
                return;
            }

            var destino = form.getAttribute('data-destino');
            if (destino) {
                evento.preventDefault();
                window.location.href = destino;
            }
        });

        // Ao corrigir um campo com erro, o aviso some sem esperar novo envio.
        form.addEventListener('input', function (evento) {
            var campo = evento.target;
            if (campo.getAttribute('aria-invalid') === 'true' && !mensagemDe(form, campo)) {
                limparErro(campo);
            }
        });
    }

    function camposDe(form) {
        return Array.prototype.filter.call(form.elements, function (el) {
            return /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) &&
                !el.disabled && el.type !== 'hidden' && el.type !== 'submit';
        });
    }

    function validar(form) {
        var erros = [];
        camposDe(form).forEach(function (campo) {
            var mensagem = mensagemDe(form, campo);
            if (mensagem) {
                mostrarErro(campo, mensagem);
                erros.push({ campo: campo, mensagem: mensagem });
            } else {
                limparErro(campo);
            }
        });
        return erros;
    }

    // Devolve a mensagem de erro do campo, ou '' se estiver válido.
    function mensagemDe(form, campo) {
        var nome = rotuloDe(form, campo);
        var vazio = campo.type === 'password' ? campo.value === '' : campo.value.trim() === '';

        if (campo.required && vazio) {
            return MENSAGENS_OBRIGATORIAS[campo.id] ||
                'O campo "' + nome + '" é obrigatório. Preencha-o para continuar.';
        }
        if (vazio) {
            return '';
        }
        if (campo.type === 'email' && !REGEX_EMAIL.test(campo.value.trim())) {
            return MENSAGENS_EMAIL_INVALIDO[campo.id] ||
                'Informe um endereço de e-mail válido, como nome@dominio.com.';
        }
        if (campo.minLength > 0 && campo.value.length < campo.minLength) {
            return 'O campo "' + nome + '" precisa ter pelo menos ' + campo.minLength +
                ' caracteres. Você digitou ' + campo.value.length + '.';
        }
        if (campo.name === 'confirma_senha' && form.elements.senha &&
            campo.value !== form.elements.senha.value) {
            return 'As senhas não coincidem. Digite a mesma senha nos dois campos.';
        }
        return '';
    }

    function rotuloDe(form, campo) {
        var rotulo = campo.id && form.querySelector('label[for="' + campo.id + '"]');
        return rotulo ? rotulo.textContent.replace(/\s+/g, ' ').trim() : campo.name;
    }

    function mostrarErro(campo, mensagem) {
        var id = campo.id + '-erro';
        var aviso = document.getElementById(id);
        if (!aviso) {
            aviso = document.createElement('div');
            aviso.id = id;
            aviso.className = 'text-danger-emphasis small fw-medium mt-1 mb-2';
            var referencia = campo.closest('.form-floating, .input-group') || campo;
            referencia.insertAdjacentElement('afterend', aviso);
        }
        aviso.textContent = 'Erro: ' + mensagem;
        campo.setAttribute('aria-invalid', 'true');
        campo.classList.add('is-invalid');
        tokens(campo, 'add', id);
    }

    function limparErro(campo) {
        var id = campo.id + '-erro';
        var aviso = document.getElementById(id);
        if (aviso) {
            aviso.remove();
        }
        campo.removeAttribute('aria-invalid');
        campo.classList.remove('is-invalid');
        tokens(campo, 'remove', id);

        // Tira o item correspondente do resumo; se esvaziar, remove o resumo.
        var item = document.querySelector('[data-resumo] [data-campo="' + campo.id + '"]');
        if (item) {
            var resumo = item.closest('[data-resumo]');
            item.remove();
            if (!resumo.querySelector('li')) {
                resumo.remove();
            }
        }
    }

    // Mantém os ids já existentes em aria-describedby (ex.: texto de ajuda).
    function tokens(campo, acao, id) {
        var lista = (campo.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
        var indice = lista.indexOf(id);
        if (acao === 'add' && indice === -1) {
            lista.push(id);
        }
        if (acao === 'remove' && indice !== -1) {
            lista.splice(indice, 1);
        }
        if (lista.length) {
            campo.setAttribute('aria-describedby', lista.join(' '));
        } else {
            campo.removeAttribute('aria-describedby');
        }
    }

    function mostrarResumo(form, erros) {
        var caixa = document.createElement('div');
        caixa.className = 'alert alert-danger';
        caixa.tabIndex = -1;
        caixa.setAttribute('data-resumo', '');

        var titulo = document.createElement('p');
        titulo.className = 'fw-bold mb-2';
        titulo.textContent = erros.length === 1
            ? 'Há 1 campo para corrigir:'
            : 'Há ' + erros.length + ' campos para corrigir:';
        caixa.appendChild(titulo);

        var lista = document.createElement('ul');
        lista.className = 'mb-0';
        erros.forEach(function (erro) {
            var item = document.createElement('li');
            item.setAttribute('data-campo', erro.campo.id);
            var link = document.createElement('a');
            link.href = '#' + erro.campo.id;
            link.className = 'alert-link';
            link.textContent = rotuloDe(form, erro.campo) + ': ' + erro.mensagem;
            link.addEventListener('click', function (evento) {
                evento.preventDefault();
                erro.campo.focus();
            });
            item.appendChild(link);
            lista.appendChild(item);
        });
        caixa.appendChild(lista);

        form.insertAdjacentElement('afterbegin', caixa);
        caixa.focus(); // o leitor de tela lê o resumo ao receber o foco
    }

    function mostrarSucesso(form, texto) {
        var caixa = document.createElement('div');
        caixa.className = 'alert alert-success';
        caixa.tabIndex = -1;
        caixa.setAttribute('data-sucesso-aviso', '');
        caixa.textContent = texto;
        form.insertAdjacentElement('afterbegin', caixa);
        caixa.focus();
    }

    function removerAvisos(form) {
        form.querySelectorAll('[data-resumo], [data-sucesso-aviso]').forEach(function (el) {
            el.remove();
        });
    }
})();
