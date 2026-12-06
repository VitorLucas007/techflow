# TechFlow — Plataforma de Cursos Acessível (MVP)

Projeto integrado da disciplina **Acessibilidade em Sistemas Computacionais**  
**Curso:** Tecnologia em Sistemas para Internet (TSI)  
**Professor:** José Bringel Filho  
**Repositório:** [github.com/VitorLucas007/techflow](https://github.com/VitorLucas007/techflow)  
**Modalidade:** Implementação Funcional (MVP em HTML5, CSS3 e JavaScript)

---

## 1. Definição do Problema e do Contexto

### Serviço ou sistema escolhido: TechFlow — MVP de uma plataforma web de cursos livres e capacitação profissional.

- Problema investigado: Plataformas educacionais frequentemente apresentam barreiras que impedem usuários com diferentes necessidades e dispositivos de pesquisar cursos e concluir matrículas de forma autônoma. Entre os problemas recorrentes estão menus e filtros dependentes de mouse, falta de hierarquia semântica, baixo contraste, vídeos sem alternativas textuais e formulários que apagam os dados ou exibem erros genéricos quando há falha no preenchimento.

- Tarefa principal demonstrável: Acessar a plataforma pela página inicial (`index.html`), realizar cadastro ou login (`cadastro.html` / `login.html`), localizar um curso no catálogo (`cursos.html`), acompanhar uma aula com seus módulos e recursos acessíveis (`aula.html`) e chegar à confirmação de conclusão (`conclusao.html`). As páginas ficam em `prototipo-ou-sistema/`.

- Usuários envolvidos: Estudantes, profissionais em transição de carreira e trabalhadores em busca de atualização, com diferentes níveis de familiaridade digital, formas de acesso (teclado, leitor de tela, ampliação, mouse, toque) e condições visuais, motoras ou cognitivas.

- Dispositivos e contextos de uso: Acesso via computador/notebook (uso de teclado, leitor de tela ou navegador com zoom ampliado) e via smartphone em ambientes variados, como transporte público com iluminação intensa ou em casa à noite.

- Limitações existentes (escopo do MVP): O sistema simula o fluxo completo no front-end (HTML, CSS e JavaScript), sem integração com banco de dados real ou gateway de pagamento; os cursos e a confirmação de matrícula utilizam dados fictícios para demonstração e validação de acessibilidade.

- Justificativa da escolha: A educação digital é um serviço essencial de inclusão social e profissional. O fluxo escolhido reúne desafios reais e variados de acessibilidade web — navegação estruturada, filtros dinâmicos, multimídia, acordeão e validação de formulários — permitindo aplicar e testar requisitos concretos dentro do prazo da disciplina.

---

## 2. Personas

| Persona 1 | Mariana Souza (34 anos) — Baixa visão |
| ------ | ------- |
| Perfil e contexto | Analista administrativa em uma empresa de logística, estuda à noite em casa para migrar para a área de Análise de Dados. |
| Objetivos | Encontrar um curso introdutório de dados com carga horária compatível com sua rotina, ler os tópicos da ementa com conforto visual e concluir a matrícula de forma independente. |
| Tarefas no sistema | Filtrar cursos por categoria, consultar a página de detalhes (incluindo vídeo introdutório e módulos da ementa) e preencher o formulário de inscrição. |
| Habilidades e preferências | Boa fluência digital. Prefere interfaces limpas, com alto contraste, tipografia legível, informações que não dependam apenas de cor e páginas que se reorganizem bem quando ampliadas, evitando fadiga visual. |
| Formas de acesso | Por ter baixa visão, acessa o computador com zoom do navegador entre 200% e 300% e utiliza o smartphone com fonte do sistema no tamanho máximo e alto contraste ativado. Quando está com cansaço visual, recorre à leitura em voz alta do sistema/leitor de tela para textos longos. |

| Persona 2 | Roberto Lima (58 anos) — Tremores nas mãos |
| ------ | ------ |
| Perfil e contexto | Técnico em manutenção industrial em fase de transição para consultoria autônoma. Costuma pesquisar cursos no computador de casa à noite ou pelo celular em momentos de pausa. |
| Objetivos | Localizar um curso prático de planilhas e gestão, verificar os pré-requisitos e finalizar a inscrição sem cometer erros acidentais ou perder o que já digitou. |
| Tarefas no sistema | Pesquisar no catálogo, abrir os módulos da ementa para avaliar o conteúdo e preencher os dados cadastrais na tela de matrícula. |
| Habilidades e preferências | Familiaridade intermediária com a web. Prefere linguagem direta, formulários curtos que preservem os dados preenchidos, botões amplos e espaçados e zero pressão de tempo (sem contadores regressivos). |
| Formas de acesso | Apresenta tremores nas mãos que dificultam movimentos de precisão fina com o mouse e toques em ícones pequenos no celular. No computador, navega prioritariamente pelo teclado (Tab, Shift+Tab, Enter, Espaço e setas), dependendo de um indicador de foco altamente visível e de uma ordem lógica de tabulação. |
---

## 3. Integrantes e Divisão de Responsabilidades

| Integrante | Frente Principal | Entregas |
| :--- | :--- | :--- |
| **Lucas** | Criação das personas, criação do esqueleto das paginas |  Entrega das personas e esqueleto HTML das paginas |
| **João** | JavaScript e componentes dinâmicos (arquivos em `prototipo-ou-sistema/js/`) | `formulario.js`: validação acessível de login, cadastro e avaliação da aula (erro por campo, resumo com foco, `aria-invalid`/`aria-describedby`, dados preservados). `filtro-cursos.js`: filtro de cursos sem acento/maiúscula, com resultado anunciado em região `aria-live` e botão "Limpar busca". `acessibilidade.js` + `styles.css`: painel de acessibilidade (tamanho do texto, alto contraste, tema escuro, botões maiores, menos movimento), link "Pular para o conteúdo", foco visível e alvos de 44px. Também: reorganização das pastas conforme a seção 11 da proposta |
| **Vitor** | Estilização funcional dos componentes | Formulação e definição dos estilos das páginas, garantindo os parâmetros de acessibilidade. |
| **Luis** | Análise inicial dos componentes inconsistentes | Varredura em todos os templates do sistema, procurando por inconsistências e possíveis melhorias  |
| **Márcio** | Testagem integral | Testagem integral de todos os fluxos e telas da aplicação, tendo em vista o contexto de uso das personas |

---

## 4. Metodologia SCRUM

| Sprint | Oque foi feito | Data |
| :---- | :------ | :----- |
| Sprint 1 | Primeira reunião presencial para definir qual o sistema a ser feito | 23/11/2026 |
| Sprint 2 | Segunda Reunião online analise e reconhecimento dos erros de acessibilidade, organização e distribuição das tarefas | 27/11/2026 |
| Sprint 3 | Validação das implementações feitas por cada membro do grupo | 30/11/2026 |
| Sprint 4 | testes finais no projeto e revisão do documento final | 02/12/2026 |

---

## 5. Estrutura de Pastas

Segue a seção 11 da proposta. O sistema fica em `prototipo-ou-sistema/` (HTML na raiz, `css/`, `js/` e `assets/`). As demais pastas recebem os entregáveis do grupo: `personas/`, `jornada-e-fluxo/`, `requisitos/`, `diagnostico/`, `evidencias/` (teclado, zoom, contraste, ferramenta, outras), `diario-individual/` e `ficha-individual/`. A proposta original fica em `docs/`. As pastas vazias têm um `.gitkeep` apenas para o Git versioná-las.


```text
techflow/
├── README.md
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
│   │   ├── formulario.js
│   │   └── filtro-cursos.js
│   └── assets/
│       └── (banners dos cursos, logo e imagens/vídeos de evidência dos erros)
├── personas/
├── jornada-e-fluxo/
├── requisitos/
├── diagnostico/
├── evidencias/
│   ├── teclado/
│   ├── zoom/
│   ├── contraste/
│   ├── ferramenta/
│   └── outras/
├── diario-individual/
└── ficha-individual/
    ├── relatorio_individual_joao_victor.pdf
    └── relatorio_individual_luis_felipe.pdf
```

## Erros

| Numero | Problema | Forma que foi resolvido | Integrante |
| :------ | ------ | ------ | ----- |
| 1 | Títulos e regiões sem organizações semântica | Tcorrigida a hierarquia semântica dos títulos da página inicial | Lucas |
| 2 | Ícones do painel de acessibilidade sem nome | O botão agora tem o nome acessível anunciado por leitores de tela | Lucas |
| 3 | Imagens sem texto altenativo | sasasasa | Luís |
| 4 | Foco do teclado invisivel | sasasasa | Luís |
| 5 | Campos sem rotulos | sasasasa | Marcio |
| 6 | Perda de dados | asasasa | Vitor |
| 7 | Mensagens de erro genéricas | Variação das mensagens dependendo da ação | Lucas |
| 8 | Texto sem opção de aumento | Botões A−, A e A+ no painel de acessibilidade | João |
| 9 | Sem alto contraste nem modo escuro | Opções de alto contraste e tema escuro no painel | João |
| 10 | Animação do card de curso sem opção de desligar | Opção "Reduzir movimento" no painel | João |
| 11 | Links inacessíveis | dsdsds | Marcio |
| 12 | Rolagem horizontal | sdsdsds | Vitor |

### Erro 01 - Títulos e regiões sem organizações semântica

O título principal da página aparece como H4. Em seguida, as seções voltam ao nível H2. Essa sequência pode dificultar a navegação de pessoas que usam leitores de tela para percorrer a página pelos títulos.

<img width="1083" height="697" alt="image" src="https://github.com/user-attachments/assets/c9b63266-b079-40f7-99c7-71eef47c0339" />

#### Correção 

Foi corrigida a hierarquia semântica dos títulos da página inicial. O título principal agora é H1, seguido pelos títulos das seções em H2 e pelos títulos dos cards em H3

### Erro 03 - Ícones do painel de acessibilidade sem nome
O nome do menu de acessibilidade não era descrito por leitores de tela

<img width="344" height="247" alt="image" src="https://github.com/user-attachments/assets/fafbd4eb-b552-40e6-b31a-358aed4fe3dc" />

#### Correção
O botão agora tem o nome acessível “Opções de acessibilidade”, anunciado por leitores de tela.

### Erro 03 - Imagem sem texto alternativo:

#### - Evidência
Abaixo segue a imagem que evidencía que determinada imagem no catálogo de cursos não possuía um texto alternativo descritivo, tornando a imagem totalmente ilegível para usuários com problemas de visão e que dependem de leitores de tela

![Demonstração do erro 03](./prototipo-ou-sistema/assets/demonstracao_erro_03.jpg)

O texto alternativo foi adicionado em todas as renderizações de imagem do projeto, segue abaixo a evidência de conserto do erro 03:

#### - Correção

![Resolução do erro 03](./prototipo-ou-sistema/assets/resolucao_erro_03.jpg)

### Erro 04 - Foco do teclado invisível:

Abaixo segue a demonstração de um botão que ao receber foco via teclado não recebia destaque visual, dificultando a navegabilidade do usuário, que perde o fluxo de navegação se perdendo... O vídeo mostra uma simulação do botão recebendo foco, evidênciando que o mesmo não recebe a borda e o destaque da cor, que são obrigatórios, principalmente para botões.

#### - Evidência
[Clique para acessar o vídeo](./prototipo-ou-sistema/assets/demonstracao_erro_04.mp4)

#### Correção

Abaixo segue a simulação do evento novamente, só que agora com a correção no estilo:

[Clique para acessar o vídeo](./prototipo-ou-sistema/assets/resolucao_erro_04.mp4)

### Erro 07 - Mensagens de erros repetidas

Na tela principal de login e cadastro aparecem mensagens de erros repetidas e no campo de receber novidades acontece o mesmo

### Pagina de login
<img width="456" height="561" alt="image" src="https://github.com/user-attachments/assets/8bfcd342-81d9-4f96-82c0-73e18308c071" />

### Pagina de cadastro
<img width="423" height="593" alt="image" src="https://github.com/user-attachments/assets/1a088235-159c-460e-9f17-92ac7d834cd6" />

### Receba novidades
<img width="985" height="303" alt="image" src="https://github.com/user-attachments/assets/77b7759f-f8a4-4d90-b264-c6ab7dd887fa" />

#### Correção
Os avisos variam conforme a ação: entrar, criar conta ou receber novidades.

### Erro 08 - Texto sem opção de aumento:

#### - Evidência
A página não oferece nenhum controle para aumentar o texto.

![Demonstração do erro 08](./prototipo-ou-sistema/assets/demonstracao_erro_08.jpg)

#### - Correção
O painel de acessibilidade ganhou os botões A−, A e A+ (5 níveis, até 200%). Abaixo, o texto em 150%:

![Resolução do erro 08](./prototipo-ou-sistema/assets/resolucao_erro_08.jpg)

### Erro 09 - Sem alto contraste nem modo escuro:

#### - Evidência
A página só existe no tema claro padrão.

![Demonstração do erro 09](./prototipo-ou-sistema/assets/demonstracao_erro_09.jpg)

#### - Correção
O painel ganhou as opções de alto contraste e de tema escuro:

![Resolução do erro 09 - alto contraste](./prototipo-ou-sistema/assets/resolucao_erro_09_contraste.jpg)

![Resolução do erro 09 - tema escuro](./prototipo-ou-sistema/assets/resolucao_erro_09_escuro.jpg)

### Erro 10 - Animações sem opção de desligar:

#### - Evidência
O vídeo mostra a página de cursos: ao passar o mouse (ou focar com o teclado) o card cresce para a frente, como nos cards da Netflix, e mostra carga horária, nível e o que se aprende. A animação não podia ser desligada.

[Clique para acessar o vídeo](./prototipo-ou-sistema/assets/demonstracao_erro_10.mp4)

#### - Correção
O painel ganhou a opção "Reduzir movimento": o card não cresce nem anima, mas continua mostrando as informações.

[Clique para acessar o vídeo](./prototipo-ou-sistema/assets/resolucao_erro_10.mp4)
