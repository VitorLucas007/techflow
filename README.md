# TechFlow — Plataforma de Cursos Acessível (MVP)

Projeto integrado da disciplina **Acessibilidade em Sistemas Computacionais**  
**Curso:** Tecnologia em Sistemas para Internet (TSI) — Universidade Estadual do Piauí (UESPI)  
**Professor:** José Bringel Filho  
**Repositório:** [github.com/VitorLucas007/techflow](https://github.com/VitorLucas007/techflow)  
**Modalidade:** Implementação Funcional (MVP em HTML5, CSS3 e JavaScript)

---

## 1. Definição do Problema e do Contexto

### Serviço ou sistema escolhido: TechFlow — MVP de uma plataforma web de cursos livres e capacitação profissional.

- **Problema investigado:** Plataformas educacionais frequentemente apresentam barreiras que impedem usuários com diferentes necessidades e dispositivos de pesquisar cursos e concluir matrículas ou aulas de forma autônoma. Entre os problemas recorrentes estão menus e filtros dependentes de mouse, falta de hierarquia semântica, baixo contraste, links genéricos sem contexto, campos sem rótulos visíveis, vídeos sem alternativas textuais e formulários que apagam os dados ou exibem erros genéricos quando há falha no preenchimento.

- **Tarefa principal demonstrável:** Acessar a plataforma pela página inicial (`index.html`), realizar cadastro ou login (`cadastro.html` / `login.html`), localizar um curso no catálogo (`cursos.html`), acompanhar uma aula com playlist funcional, transcrição textual e ementa em acordeão (`aula.html`) e chegar à confirmação de conclusão (`conclusao.html`) ou histórico no perfil (`perfil.html`). As páginas ficam em `prototipo-ou-sistema/`.

- **Usuários envolvidos:** Estudantes, profissionais em transição de carreira e trabalhadores em busca de atualização, com diferentes níveis de familiaridade digital, formas de acesso (teclado, leitor de tela, ampliação, mouse, toque) e condições visuais, motoras ou cognitivas.

- **Dispositivos e contextos de uso:** Acesso via computador/notebook (uso de teclado, leitor de tela ou navegador com zoom ampliado em 200%–300%) e via smartphone em ambientes variados, como transporte público com iluminação intensa ou em casa à noite.

- **Limitações existentes (escopo do MVP):** O sistema simula o fluxo completo no front-end (HTML, CSS e JavaScript), sem integração com banco de dados real ou gateway de pagamento; os cursos, comentários e emissão de comprovante utilizam dados fictícios para demonstração e validação de acessibilidade.

- **Justificativa da escolha:** A educação digital é um serviço essencial de inclusão social e profissional. O fluxo escolhido reúne desafios reais e variados de acessibilidade web — navegação estruturada, filtros dinâmicos, multimídia com transcrição, acordeão e validação de formulários — permitindo aplicar e testar requisitos concretos dentro do prazo da disciplina.

---

## 2. Personas

| Persona 1 | Mariana Souza (34 anos) — Baixa visão |
| ------ | ------- |
| Perfil e contexto | Analista administrativa em uma empresa de logística, estuda à noite em casa para migrar para a área de Análise de Dados. |
| Objetivos | Encontrar um curso introdutório de dados/tecnologia com carga horária compatível com sua rotina, ler os tópicos da ementa com conforto visual e concluir a matrícula de forma independente. |
| Tarefas no sistema | Filtrar cursos por categoria/termo, consultar a página de aula (incluindo transcrição textual e módulos da ementa) e preencher o formulário de inscrição. |
| Habilidades e preferências | Boa fluência digital. Prefere interfaces limpas, com alto contraste, tipografia legível, informações que não dependam apenas de cor e páginas que se reorganizem bem quando ampliadas, evitando fadiga visual. |
| Formas de acesso | Por ter baixa visão, acessa o computador com zoom do navegador entre 200% e 300% e utiliza o smartphone com fonte do sistema no tamanho máximo e alto contraste ativado. Quando está com cansaço visual, recorre à leitura em voz alta do sistema/leitor de tela para textos longos. |

| Persona 2 | Roberto Lima (58 anos) — Tremores nas mãos |
| ------ | ------ |
| Perfil e contexto | Técnico em manutenção industrial em fase de transição para consultoria autônoma. Costuma pesquisar cursos no computador de casa à noite ou pelo celular em momentos de pausa. |
| Objetivos | Localizar um curso prático, verificar os pré-requisitos e finalizar o acesso sem cometer erros acidentais ou perder o que já digitou. |
| Tarefas no sistema | Pesquisar no catálogo, abrir os módulos da ementa para avaliar o conteúdo e preencher os dados cadastrais na tela de matrícula/login. |
| Habilidades e preferências | Familiaridade intermediária com a web. Prefere linguagem direta, formulários curtos que preservem os dados preenchidos, botões amplos e espaçados e zero pressão de tempo (sem contadores regressivos). |
| Formas de acesso | Apresenta tremores nas mãos que dificultam movimentos de precisão fina com o mouse e toques em ícones pequenos no celular. No computador, navega prioritariamente pelo teclado (Tab, Shift+Tab, Enter, Espaço e setas), dependendo de um indicador de foco altamente visível e de uma ordem lógica de tabulação. |

---

## 3. Integrantes e Divisão de Responsabilidades

| Integrante | Frente Principal | Entregas |
| :--- | :--- | :--- |
| **Vitor Lucas** (`Lucas`) | Criação das personas e esqueleto das páginas | Entrega das personas e estrutura HTML inicial das páginas; documentação inicial de erros semânticos e mensagens de erro |
| **João Victor** (`João`) | JavaScript e componentes dinâmicos (`prototipo-ou-sistema/js/`) | `formulario.js`: validação acessível de login, cadastro e avaliação da aula (erro por campo, resumo com foco, `aria-invalid`/`aria-describedby`, dados preservados). `filtro-cursos.js`: filtro de cursos sem acento/maiúscula, com resultado anunciado em `aria-live` e botão "Limpar busca". `acessibilidade.js` + `styles.css`: painel de acessibilidade, link "Pular para o conteúdo", foco visível e alvos de 44px; reorganização de pastas |
| **Vitor Emanuel** (`Vitor`) | Estilização funcional e responsividade | Formulação e definição dos estilos das páginas, garantia de responsividade sem rolagem horizontal e preservação de dados |
| **Luis Felipe** (`Luis`) | Auditoria e análise inicial dos componentes | Varredura nos templates do sistema procurando inconsistências (textos alternativos, foco de teclado) e registro de evidências iniciais |
| **Márcio Robert** (`Márcio`) | Testagem integral, rótulos, links acessíveis e documentação final | Testagem integral das 7 telas (automática com `axe-core` nos 3 temas e manual por teclado/zoom), resolução e evidenciação dos Erros 5 e 11, correções gerais de conformidade no protótipo, matriz de 15 problemas, requisitos, fluxo, relatório técnico coletivo, apresentação e documentação individual |

---

## 4. Metodologia SCRUM

| Sprint | O que foi feito | Data |
| :---- | :------ | :----- |
| Sprint 1 | Primeira reunião presencial para definir qual o sistema a ser feito e divisão de frentes | 23/11/2026 |
| Sprint 2 | Segunda reunião online: análise e reconhecimento dos erros de acessibilidade, organização e distribuição das tarefas | 27/11/2026 |
| Sprint 3 | Validação das implementações feitas por cada membro do grupo e auditoria intermediária | 30/11/2026 |
| Sprint 4 | Testes finais (teclado, zoom, contraste, `axe-core`), correções de conformidade e fechamento dos entregáveis | 02/12/2026 – 06/12/2026 |

---

## 5. Estrutura de Pastas e Execução Local

Segue a seção 11 da proposta. O sistema fica em `prototipo-ou-sistema/` (HTML na raiz, `css/`, `js/` e `assets/`). Os demais entregáveis estão organizados nas pastas oficiais abaixo:

```text
techflow/
├── README.md
├── relatorio-grupo.pdf
├── apresentacao.html
├── apresentacao.pdf
├── docs/
│   └── Proposta_trabalho_final.pdf
├── prototipo-ou-sistema/
│   ├── index.html
│   ├── login.html
│   ├── cadastro.html
│   ├── cursos.html
│   ├── aula.html
│   ├── conclusao.html
│   ├── perfil.html
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── acessibilidade.js
│   │   ├── aula.js
│   │   ├── filtro-cursos.js
│   │   └── formulario.js
│   └── assets/
│       └── (logo, avatar SVG, banners dos cursos e capturas/vídeos de evidência)
├── personas/
│   └── personas.pdf
├── jornada-e-fluxo/
│   ├── fluxo.png
│   └── fluxo.pdf
├── requisitos/
│   └── requisitos.pdf
├── diagnostico/
│   └── matriz-de-problemas.pdf
├── evidencias/
│   ├── teclado/       (skip link, foco visível, painel via Tab e resumo de erros)
│   ├── zoom/          (ampliações 200%/300%, mobile 375px e resolução Erro 08 e 12)
│   ├── contraste/     (temas claro, escuro, alto contraste e resolução Erro 09)
│   ├── ferramenta/    (auditoria axe-core comparativa em PNG e PDF)
│   └── outras/        (evidências adicionais dos Erros 01, 03, 05, 06, 11 e 12)
├── diario-individual/
│   └── diario_individual_marcio_robert.pdf  (João, Luis e Vitor Lucas consolidaram Ficha + Diário no PDF abaixo)
└── ficha-individual/
    ├── Relatório_Individual_Vitor_Lucas.pdf
    ├── relatorio_individual_joao_victor.pdf
    ├── relatorio_individual_luis_felipe.pdf
    └── relatorio_individual_marcio_robert.pdf
```

- **Branches do repositório:** `main` contém a versão final corrigida da plataforma e toda a documentação consolidada; `site-erros` mantém a versão com as barreiras intencionais aplicadas no protótipo para demonstração comparativa antes e depois.
- **Como executar localmente:** na raiz do repositório, execute `python -m http.server 5502 --directory .` e acesse `http://127.0.0.1:5502/prototipo-ou-sistema/index.html` (ou `http://127.0.0.1:5502/apresentacao.html` para abrir os slides).

---

## 6. Declaração de Uso de Inteligência Artificial (Seção 13 da Proposta)

Em conformidade com as regras de integridade acadêmica da disciplina, o grupo declara que ferramentas de Inteligência Artificial (Google Gemini / Antigravity) foram utilizadas exclusivamente como apoio pontual para:
1. **Criação da identidade visual (logotipo)** do projeto TechFlow (`assets/Gemini_Generated_Image_jlvelwjlvelwjlve-removebg-preview.png`).
2. **Auxílio na estruturação e redação da documentação** e na **geração de ideias para identificar e apontar erros de acessibilidade** durante a etapa de diagnóstico e revisão.

Todas as decisões técnicas, execução dos testes no navegador, verificação de resultados e validação final foram conduzidas e conferidas pelos integrantes do grupo.

---

## Erros Diagnosticados e Resolvidos

| Número | Problema | Forma que foi resolvido | Integrante |
| :------ | ------ | ------ | ----- |
| 1 | Títulos e regiões sem organização semântica | Removido título duplicado de teste (`<h1> Teste ddddddd</h1>`), padronizado `<h1>` único por página e corrigida a hierarquia (`h1` → `h2` → `h3`) | Lucas / Márcio |
| 2 | Ícones sem nome acessível e ruído em leitor de tela | Botão do painel com `aria-label="Opções de acessibilidade"` e ícones decorativos ocultados com `aria-hidden="true"`; estrelas de avaliação com `role="img"` | Lucas / João / Márcio |
| 3 | Imagens sem texto alternativo | Adicionado `alt` descritivo em todos os banners de cursos e avatar de perfil (`avatar-perfil.svg`), mantendo logo decorativo com `alt=""` | Luís |
| 4 | Foco do teclado invisível | Configurado anel de foco visível de 3px via `:focus-visible` e link "Pular para o conteúdo principal" | Luís / João |
| 5 | Campos sem rótulos visíveis e sem `autocomplete` | Restaurados `<label for="...">` visíveis no login e na busca de cursos (removendo `visually-hidden`) e adicionados atributos `autocomplete` | Márcio |
| 6 | Perda de dados após erro de envio | Validação em `formulario.js` sem recarregamento de página, preservando todos os campos digitados e trocando envio de senha para `POST` simulado | Vitor / João |
| 7 | Mensagens de erro genéricas | Validação específica por campo com `aria-invalid`, `aria-describedby`, prefixo `"Erro:"` e resumo clicável com foco | Lucas / João |
| 8 | Texto sem opção de aumento | Botões A−, A e A+ no painel de acessibilidade (5 níveis, até 200%) | João |
| 9 | Sem alto contraste nem modo escuro | Opções de alto contraste e tema escuro no painel, com ajustes finais de contraste AA em botões secundários, links e badges em todos os temas | João / Márcio |
| 10 | Animação do card de curso sem opção de desligar | Opção "Reduzir movimento" no painel, suporte a `prefers-reduced-motion` e fechamento por tecla `Esc` | João / Márcio |
| 11 | Links inacessíveis (genéricos, mortos ou sem sublinhado) | `aria-label` único nos botões `"Acessar Curso"` e `"Ver comprovante"`, playlist da aula funcional via `aula.js` com `aria-current` e `role="status"`, e sublinhado mantido em links de texto | Márcio |
| 12 | Rolagem horizontal e quebra em zoom 200%–300% | Restringido `scale` dos cards ao desktop sem ampliação de fonte; layout responsivo verificado em 1280px, 640px (200%), 426px (300%) e 375px sem overflow | Vitor / Márcio |
| 13 | Caixa de erro "Limpar busca" sempre visível | Corrigido conflito entre classe `d-flex` do Bootstrap e atributo `hidden` em `filtro-cursos.js` | Márcio |
| 14 | Vídeo sem alternativa textual e ementa sem acordeão | Adicionada transcrição/resumo textual expansível por aula e acordeão acessível da ementa em `aula.html` | Márcio |
| 15 | Avaliação por estrelas com atributo ARIA inválido | Substituído `aria-label` em `<span>` neutro por `role="img"` com `aria-label` e ocultação do texto duplicado com `aria-hidden="true"` | Márcio |

### Erro 01 - Títulos e regiões sem organização semântica

O título principal da página aparecia quebrado (com `<h1>` duplicado de teste e título principal em `<h6>`/`H4`), dificultando a navegação por cabeçalhos em leitores de tela.

<img width="1083" height="697" alt="Evidência inicial do erro 01" src="https://github.com/user-attachments/assets/c9b63266-b079-40f7-99c7-99c7d850c039" />

#### Correção

Foi corrigida a hierarquia semântica dos títulos em todas as páginas (`<h1>` único no conteúdo principal, seguido por `<h2>` nas seções e `<h3>` nos cards), além da remoção do cabeçalho de teste em `index.html`.

![Resolução do erro 01](./evidencias/outras/resolucao_erro_01_index.png)

### Erro 02 - Ícones do painel de acessibilidade sem nome

O botão do menu de acessibilidade não possuía descrição para leitores de tela, e ícones decorativos geravam leitura redundante.

<img width="344" height="247" alt="Evidência do erro 02" src="https://github.com/user-attachments/assets/fafbd4eb-b552-40e6-b31a-358aed4fe3dc" />

#### Correção

O botão passou a ter o nome acessível `"Opções de acessibilidade"` com ícone `aria-hidden="true"`, e todos os ícones decorativos do sistema receberam `aria-hidden="true"`.

### Erro 03 - Imagem sem texto alternativo

#### Evidência
A imagem do catálogo de cursos não possuía texto alternativo descritivo, tornando-a ilegível para usuários que dependem de leitores de tela.

![Demonstração do erro 03](./prototipo-ou-sistema/assets/demonstracao_erro_03.jpg)

#### Correção
O texto alternativo foi adicionado em todas as imagens de cursos do projeto:

![Resolução do erro 03](./prototipo-ou-sistema/assets/resolucao_erro_03.jpg)

### Erro 04 - Foco do teclado invisível

Ao receber foco via teclado, botões não exibiam destaque visual suficiente, prejudicando a navegação sequencial.

#### Evidência
[Clique para acessar o vídeo](./prototipo-ou-sistema/assets/demonstracao_erro_04.mp4)

#### Correção
[Clique para acessar o vídeo](./prototipo-ou-sistema/assets/resolucao_erro_04.mp4)

### Erro 05 - Campos sem rótulos visíveis

#### Evidência
Na tela de login (`login.html`), os campos de e-mail e senha dependiam apenas de `placeholder` (sem `<label>` associado no HTML), enquanto na busca de `cursos.html` o `<label>` estava oculto com `visually-hidden`. Leitores automáticos podem até não acusar o `placeholder`, mas usuários com baixa visão ou dificuldades cognitivas ficam sem referência permanente do campo.

![Demonstração do erro 05 - Login sem rótulos](./prototipo-ou-sistema/assets/demonstracao_erro_05.png)

![Demonstração do erro 05 - Busca com rótulo oculto](./prototipo-ou-sistema/assets/demonstracao_erro_05_busca.png)

#### Correção
Foram restaurados e mantidos rótulos `<label for="...">` visíveis, associados programaticamente a todos os campos (`login.html`, `cadastro.html`, `cursos.html` e `aula.html`), além da inclusão de `autocomplete` e envio seguro sem expor senha na URL.

![Resolução do erro 05 - Login com rótulos e autocomplete](./prototipo-ou-sistema/assets/resolucao_erro_05.png)

![Resolução do erro 05 - Busca com rótulo visível](./prototipo-ou-sistema/assets/resolucao_erro_05_busca.png)

### Erro 06 - Perda de dados após erro de envio

#### Evidência
Quando havia erro no preenchimento de formulários (como deixar e-mail ou senha pendentes ao criar conta em `cadastro.html`), o envio falho limpava os campos já digitados (como o nome `"Roberto Lima"`), obrigando o usuário a redigitar tudo desde o início — barreira severa para usuários com tremores nas mãos ou cansaço.

![Demonstração do erro 06 - Dados perdidos após erro](./prototipo-ou-sistema/assets/demonstracao_erro_06.png)

#### Correção
A validação em `js/formulario.js` passou a ocorrer no cliente sem recarregamento nem `form.reset()` quando há erro, preservando integralmente os dados preenchidos (`"Roberto Lima"` permanece intacto no campo) enquanto exibe o resumo clicável de erros com foco.

![Resolução do erro 06 - Dados preservados após erro](./prototipo-ou-sistema/assets/resolucao_erro_06.png)

### Erro 07 - Mensagens de erro genéricas

Na tela de login e cadastro apareciam mensagens de erro genéricas sem indicar exatamente a ação e o campo afetado.

#### Evidência
<img width="456" height="561" alt="Evidência login erro 07" src="https://github.com/user-attachments/assets/8bfcd342-81d9-4f96-82c0-73e18308c071" />

#### Correção
Os avisos agora variam conforme a ação e identificam cada campo inválido com foco automático no resumo de erros.

### Erro 08 - Texto sem opção de aumento

#### Evidência
A página não oferecia nenhum controle para aumentar o texto.

![Demonstração do erro 08](./prototipo-ou-sistema/assets/demonstracao_erro_08.jpg)

#### Correção
O painel de acessibilidade ganhou os botões A−, A e A+ (5 níveis, até 200%). Abaixo, o texto em 150%:

![Resolução do erro 08](./prototipo-ou-sistema/assets/resolucao_erro_08.jpg)

### Erro 09 - Sem alto contraste nem modo escuro

#### Evidência
A página só existia no tema claro padrão.

![Demonstração do erro 09](./prototipo-ou-sistema/assets/demonstracao_erro_09.jpg)

#### Correção
O painel ganhou as opções de alto contraste e de tema escuro, ambos auditados com 0 violações de contraste WCAG AA:

![Resolução do erro 09 - alto contraste](./prototipo-ou-sistema/assets/resolucao_erro_09_contraste.jpg)

![Resolução do erro 09 - tema escuro](./prototipo-ou-sistema/assets/resolucao_erro_09_escuro.jpg)

### Erro 10 - Animações sem opção de desligar

#### Evidência
Ao passar o mouse ou focar o card de curso, havia expansão animada sem opção de desligamento.

[Clique para acessar o vídeo](./prototipo-ou-sistema/assets/demonstracao_erro_10.mp4)

#### Correção
O painel ganhou a opção "Reduzir movimento" e suporte a `Esc` para fechar o painel extra do card:

[Clique para acessar o vídeo](./prototipo-ou-sistema/assets/resolucao_erro_10.mp4)

### Erro 11 - Links inacessíveis (genéricos, inativos e sem sublinhado)

#### Evidência
Na página de catálogo (`cursos.html`), os 5 botões de acesso tinham texto e nome acessível idênticos (`"Acessar Curso"`, confirmado na aba **Accessibility** do DevTools) apontando para o mesmo endereço genérico (`aula.html`), impedindo usuários de leitores de tela de distinguir o destino na lista de links. Em `aula.html`, os 5 links da playlist (`#aula1` a `#aula5`) eram âncoras mortas sem sublinhado nem troca de conteúdo, além da caixa de alerta `"Limpar busca"` ficar presa na tela por conflito CSS.

![Demonstração do erro 11 - Catálogo com links idênticos](./prototipo-ou-sistema/assets/demonstracao_erro_11.png)

![Demonstração do erro 11 - Playlist da aula sem ação e sem sublinhado](./prototipo-ou-sistema/assets/demonstracao_erro_11_aula.png)

#### Correção
Cada link do catálogo recebeu `aria-label` descritivo com o nome do curso e rota parametrizada (`aula.html?curso=...`), `perfil.html` recebeu `aria-label` único nos comprovantes, `aula.js` tornou os 5 links da playlist funcionais (com `aria-current`, transcrição dinâmica e anúncio `role="status"`), links de texto mantiveram sublinhado e o alerta `"Limpar busca"` passou a aparecer apenas quando não há resultados.

![Resolução do erro 11 - Catálogo com aria-label único e rota por curso](./prototipo-ou-sistema/assets/resolucao_erro_11.png)

![Resolução do erro 11 - Playlist funcional com aria-current, transcrição e acordeão](./prototipo-ou-sistema/assets/resolucao_erro_11_aula.png)

### Erro 12 - Rolagem horizontal em telas pequenas e zoom

#### Evidência
Com largura mínima fixa aplicada ao card de curso (`min-width: 520px`), a página `cursos.html` quebrava o layout em telas estreitas e zoom elevado (`375px`), gerando `scrollWidth: 532px` (> `innerWidth: 375px`), corte lateral do texto dos cursos e barra de rolagem horizontal na parte inferior da tela.

![Demonstração do erro 12 - Rolagem horizontal em 375px](./prototipo-ou-sistema/assets/demonstracao_erro_12.png)

#### Correção
O layout fluido do Bootstrap foi mantido sem larguras mínimas fixas e a ampliação no hover/foco dos cards ficou restrita ao desktop sem aumento de fonte (`styles.css`). Na reauditoria em `375px`, `scrollWidth` caiu para `360px` (≤ `375px`), eliminando totalmente a rolagem horizontal (0 overflow também em 640px e 426px).

![Resolução do erro 12 - Refluxo sem rolagem horizontal em 375px](./prototipo-ou-sistema/assets/resolucao_erro_12.png)
