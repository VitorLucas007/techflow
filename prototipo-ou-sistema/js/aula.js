/*
 * Controle acessível da página de aula (aula.html).
 * - Carrega os dados do curso selecionado via parâmetro ?curso=...
 * - Torna os links da playlist funcionais (atualiza aula ativa, título,
 *   transcrição, aria-current e anuncia a troca em região role="status").
 */
(function () {
    'use strict';

    var CURSOS = {
        'php-mysql': {
            categoria: 'Back-end · PHP & MySQL',
            titulo: 'Desenvolvimento Web PHP & MySQL Avançado',
            intro: 'Domine programação back-end e banco de dados para criar aplicações robustas, seguras e de alta performance com o instrutor João Victor.',
            aulas: [
                { id: 'aula1', titulo: '01 - Introdução ao PHP Moderno e Arquitetura Web', duracao: '15:20', transcricao: 'Nesta primeira aula apresentamos o ciclo requisição-resposta HTTP, configuração do ambiente PHP 8, separação entre camadas de apresentação e lógica de negócio, além das boas práticas de segurança desde o início do projeto.' },
                { id: 'aula2', titulo: '02 - Modelagem Relacional e Consultas no MySQL', duracao: '18:45', transcricao: 'Aqui revisamos chaves primárias e estrangeiras, normalização de tabelas de usuários e cursos, criação de índices para consultas rápidas e uso de PDO com prepared statements para evitar injeção de SQL.' },
                { id: 'aula3', titulo: '03 - Autenticação, Sessões Seguras e Validação', duracao: '21:10', transcricao: 'Implementamos cadastro e login com hash seguro de senhas (password_hash), proteção de sessão contra sequestro, regeneração de identificador e mensagens de erro acessíveis no servidor.' },
                { id: 'aula4', titulo: '04 - Construção de APIs REST em PHP', duracao: '19:30', transcricao: 'Estruturamos rotas RESTful com verbos HTTP adequados, códigos de status semânticos, respostas padronizadas em JSON e tratamento consistente de exceções.' },
                { id: 'aula5', titulo: '05 - Segurança, Testes e Publicação', duracao: '22:15', transcricao: 'Finalizamos com proteção contra XSS e CSRF, organização de variáveis de ambiente, testes de fluxo completo e checklist de deploy em servidor de produção.' }
            ]
        },
        'flutter-firebase': {
            categoria: 'Mobile · Flutter & Firebase',
            titulo: 'Desenvolvimento Mobile com Flutter & Firebase',
            intro: 'Crie aplicativos nativos para Android e iOS com alta performance e banco de dados em tempo real com o instrutor Vitor Lucas.',
            aulas: [
                { id: 'aula1', titulo: '01 - Fundamentos do Flutter e Árvore de Widgets', duracao: '16:10', transcricao: 'Exploramos a estrutura de um aplicativo Flutter, widgets Stateless e Stateful, organização responsiva de telas e semântica básica de acessibilidade para leitores de tela móveis.' },
                { id: 'aula2', titulo: '02 - Navegação, Rotas Nomeadas e Estado', duracao: '19:05', transcricao: 'Aprendemos a estruturar fluxos entre telas de catálogo, detalhes e perfil mantendo o estado preservado e garantindo retorno previsível pelo botão voltar.' },
                { id: 'aula3', titulo: '03 - Autenticação e Cloud Firestore em Tempo Real', duracao: '23:40', transcricao: 'Conectamos o app ao Firebase Authentication e ao Firestore para sincronizar matrículas e progresso do estudante em tempo real com regras de segurança.' },
                { id: 'aula4', titulo: '04 - Componentes Acessíveis e Suporte a Leitor de Tela', duracao: '17:50', transcricao: 'Aplicamos o widget Semantics, áreas de toque mínimas de 48dp e contraste adequado para uso confortável no TalkBack e VoiceOver.' },
                { id: 'aula5', titulo: '05 - Build e Publicação nas Lojas', duracao: '20:00', transcricao: 'Preparamos ícones, assinatura de pacotes Android/iOS, testes finais em dispositivos físicos e envio para revisão nas lojas.' }
            ]
        },
        'automacao-ia': {
            categoria: 'Inteligência Artificial · Automação',
            titulo: 'Automação de Processos com IA',
            intro: 'Aprenda a otimizar, integrar e escalar tarefas com inteligência artificial e desenvolvimento de automações com o instrutor Márcio Robert.',
            aulas: [
                { id: 'aula1', titulo: '01 - Mapeamento de Processos Repetitivos', duracao: '14:30', transcricao: 'Identificamos gargalos operacionais, critérios para decidir o que automatizar e desenho de fluxos com pontos claros de revisão humana.' },
                { id: 'aula2', titulo: '02 - Integração de APIs e Webhooks', duracao: '20:15', transcricao: 'Conectamos formulários, planilhas e serviços web usando webhooks, tratamento de erros e logs auditáveis.' },
                { id: 'aula3', titulo: '03 - Classificação e Resumo Automático com IA', duracao: '18:50', transcricao: 'Aplicamos modelos de linguagem para triagem de solicitações e geração de resumos estruturados com validação de formato.' },
                { id: 'aula4', titulo: '04 - Orquestração de Fluxos e Monitoramento', duracao: '21:00', transcricao: 'Configuramos alertas de falha, reprocessamento seguro e métricas de economia de tempo em fluxos automatizados.' },
                { id: 'aula5', titulo: '05 - Projeto Prático de Automação Segura', duracao: '24:10', transcricao: 'Construímos um fluxo completo respeitando privacidade de dados e transparência sobre conteúdo gerado com apoio de IA.' }
            ]
        },
        'prompts-chatgpt': {
            categoria: 'Inteligência Artificial · ChatGPT',
            titulo: 'Engenharia de Prompts com ChatGPT',
            intro: 'Domine a criação de comandos para automatizar tarefas e extrair o máximo da inteligência artificial com o instrutor Vitor Emanuel.',
            aulas: [
                { id: 'aula1', titulo: '01 - Anatomia de um Bom Prompt', duracao: '12:40', transcricao: 'Vemos como papel, contexto, restrições claras e formato de saída reduzem ambiguidades e melhoram a qualidade das respostas.' },
                { id: 'aula2', titulo: '02 - Técnicas de Contexto e Exemplos (Few-Shot)', duracao: '16:25', transcricao: 'Demonstramos como fornecer exemplos de entrada e saída padroniza relatórios, checklists e classificações.' },
                { id: 'aula3', titulo: '03 - Decomposição de Tarefas Complexas', duracao: '18:00', transcricao: 'Dividimos problemas grandes em etapas verificáveis, evitando alucinações e facilitando revisão humana.' },
                { id: 'aula4', titulo: '04 - Revisão Crítica e Verificação de Fatos', duracao: '15:45', transcricao: 'Estabelecemos critérios para conferir dados, referências e acessibilidade de textos gerados com apoio de IA.' },
                { id: 'aula5', titulo: '05 - Biblioteca de Prompts para o Trabalho', duracao: '19:15', transcricao: 'Organizamos modelos reutilizáveis para estudo, documentação técnica e apoio a rotinas profissionais.' }
            ]
        },
        'django-fullstack': {
            categoria: 'Full Stack · Python & Django',
            titulo: 'Desenvolvimento Web Full Stack com Django',
            intro: 'Domine front-end e back-end criando aplicações web completas e robustas com Python e Django com o instrutor Luis Felipe.',
            aulas: [
                { id: 'aula1', titulo: '01 - Estrutura de Projetos Django e Padrão MTV', duracao: '17:00', transcricao: 'Configuramos o ambiente virtual Python, criamos aplicações modulares e entendemos o fluxo entre URLs, Views e Templates.' },
                { id: 'aula2', titulo: '02 - Models, Migrações e ORM', duracao: '21:20', transcricao: 'Modelamos cursos, módulos e matrículas com o ORM do Django e aplicamos migrações versionadas.' },
                { id: 'aula3', titulo: '03 - Templates Semânticos e Formulários Acessíveis', duracao: '20:40', transcricao: 'Personalizamos widgets e mensagens de validação no Django para garantir rótulos associados, foco em erros e clareza.' },
                { id: 'aula4', titulo: '04 - Autenticação e Permissões de Usuários', duracao: '18:55', transcricao: 'Configuramos login, cadastro, controle de acesso por perfil e proteção de rotas administrativas.' },
                { id: 'aula5', titulo: '05 - Testes Automatizados e Deploy', duracao: '23:10', transcricao: 'Escrevemos testes de integração para o fluxo de matrícula e preparamos arquivos estáticos para publicação.' }
            ]
        }
    };

    var params = new URLSearchParams(window.location.search);
    var chave = params.get('curso') || 'php-mysql';
    var curso = CURSOS[chave] || CURSOS['php-mysql'];

    var elBreadcrumb = document.getElementById('curso-breadcrumb');
    var elTitulo = document.getElementById('curso-titulo');
    var elIntro = document.getElementById('curso-intro');
    var elPlaylist = document.getElementById('playlist-aulas');
    var elAulaTitulo = document.getElementById('aula-titulo');
    var elIframe = document.getElementById('aula-video');
    var elTranscricao = document.getElementById('aula-transcricao');
    var elStatus = document.getElementById('aula-status');
    var elConclusao = document.getElementById('btn-concluir-curso');

    if (!elPlaylist || !elAulaTitulo) {
        return;
    }

    if (elBreadcrumb) { elBreadcrumb.textContent = curso.categoria; }
    if (elTitulo) { elTitulo.textContent = curso.titulo; }
    if (elIntro) {
        elIntro.innerHTML = '<strong class="text-body">Introdução:</strong> ' + curso.intro;
    }
    if (elConclusao) {
        elConclusao.href = 'conclusao.html?curso=' + encodeURIComponent(chave);
    }
    document.title = curso.titulo + ' - TechFlow';

    function renderPlaylist(indiceAtivo) {
        elPlaylist.innerHTML = '';
        curso.aulas.forEach(function (aula, idx) {
            var li = document.createElement('li');
            li.id = aula.id;
            li.className = 'list-group-item list-group-item-action d-flex align-items-start gap-2' +
                (idx === indiceAtivo ? ' active' : '');
            if (idx === indiceAtivo) {
                li.setAttribute('aria-current', 'true');
            }

            var link = document.createElement('a');
            link.href = '#' + aula.id;
            link.className = 'ms-2 me-auto text-reset text-decoration-underline';
            link.textContent = aula.titulo;
            link.addEventListener('click', function (ev) {
                ev.preventDefault();
                selecionarAula(idx, true);
            });

            var duracao = document.createElement('span');
            duracao.className = 'badge text-bg-light text-dark ms-2 flex-shrink-0';
            duracao.textContent = aula.duracao;

            li.appendChild(link);
            li.appendChild(duracao);
            elPlaylist.appendChild(li);
        });
    }

    function selecionarAula(idx, anunciar) {
        var aula = curso.aulas[idx] || curso.aulas[0];
        elAulaTitulo.textContent = aula.titulo;
        if (elIframe) {
            elIframe.title = 'Player de vídeo: ' + aula.titulo + ' (' + curso.titulo + ')';
        }
        if (elTranscricao) {
            elTranscricao.textContent = aula.transcricao;
        }
        renderPlaylist(idx);
        if (anunciar && elStatus) {
            elStatus.textContent = 'Aula selecionada: ' + aula.titulo + ', duração ' + aula.duracao + '.';
        }
    }

    selecionarAula(0, false);
})();
