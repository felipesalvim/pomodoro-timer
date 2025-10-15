# Pomodoro Timer 2.0

![Status do Projeto](https://img.shields.io/badge/status-concluído-green)
![Licença](https://img.shields.io/badge/licença-MIT-blue)
![Tecnologia](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tecnologia](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Tecnologia](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Um temporizador Pomodoro minimalista e funcional, criado com HTML, CSS e JavaScript puros, com foco em usabilidade e design limpo. A aplicação ajuda a gerenciar o tempo de estudo ou trabalho alternando entre períodos de foco e pausas, com notificações sonoras e um contador de ciclos.

---

## Tabela de Conteúdos

- [Sobre o Projeto](#sobre-o-projeto)
- [Resumo Técnico](#resumo-técnico)
- [Principais Funcionalidades](#principais-funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Como Começar](#como-começar)
  - [Pré-requisitos](#pré-requisitos)
  - [Instalação e Execução](#instalação-e-execução)
- [Configurações de Ambiente](#configurações-de-ambiente)
- [Backend e API](#backend-e-api)
- [Possíveis Melhorias Futuras](#possíveis-melhorias-futuras)
- [Autor](#autor)
- [Licença](#licença)

---

## Sobre o Projeto

O **Pomodoro Timer 2.0** é uma ferramenta de produtividade baseada na Técnica Pomodoro. O objetivo é fornecer uma interface simples e intuitiva para que o usuário possa focar em suas tarefas sem distrações. A aplicação alterna automaticamente entre os modos de "Pomodoro" (foco), "Pausa Curta" e "Pausa Longa", ajudando a manter um ritmo de trabalho sustentável e a prevenir o esgotamento.

O design é limpo e responsivo, adaptando-se a diferentes tamanhos de tela, de desktops a dispositivos móveis. A cor de fundo muda dinamicamente para indicar o modo atual, proporcionando um feedback visual imediato.

## Resumo Técnico

Esta é uma aplicação puramente **client-side (front-end)**, desenvolvida sem o uso de frameworks, utilizando apenas HTML, CSS e JavaScript (Vanilla JS).

A arquitetura do JavaScript é centralizada em um único objeto de estado chamado `timer`, que gerencia todas as configurações (duração dos modos, intervalo de pausa longa) e o estado atual da aplicação (modo ativo, tempo restante, contagem de ciclos, status de execução). As funções são bem modularizadas, separando a lógica do timer, a manipulação do DOM para atualização da interface e os manipuladores de eventos. A interface é atualizada diretamente via manipulação do DOM, garantindo leveza e performance.

## Principais Funcionalidades

- **Três Modos de Operação:**
  - **Pomodoro:** Período de foco total (padrão de 25 minutos).
  - **Pausa Curta:** Pequeno intervalo para descanso (padrão de 5 minutos).
  - **Pausa Longa:** Intervalo maior após um número configurável de ciclos (padrão de 15 minutos após 4 Pomodoros).
- **Controles Intuitivos:** Botões para Iniciar, Pausar e Resetar o timer.
- **Contador de Ciclos:** Exibe o número de Pomodoros concluídos antes da próxima pausa longa.
- **Notificação Sonora:** Um som é emitido ao final de cada ciclo para alertar o usuário.
- **Design Responsivo:** A interface se adapta a telas de desktops, tablets e celulares.
- **Feedback Visual:** A cor de fundo da página muda conforme o modo ativo.
- **Atualização do Título da Página:** O tempo restante é exibido na aba do navegador.

## Tecnologias Utilizadas

- **Linguagens:** HTML5, CSS3, JavaScript (ES6+)
- **Estilização:**
  - CSS com Variáveis para fácil manutenção de temas.
  - Flexbox para layout.
  - Media Queries para responsividade.
- **Fontes:** [Google Fonts](https://fonts.google.com/) (Roboto Mono).
- **Ícones:** [Icongram](https://icongr.am/) (para o ícone de reset).

**Observação:** Não há dependências de pacotes (npm, yarn) ou frameworks. O projeto é autocontido.

## Estrutura de Pastas

A estrutura do projeto é simples e direta, ideal para uma aplicação front-end leve.

```

/
├── index.html       \# Arquivo principal da estrutura da página
├── style.css        \# Arquivo de estilização e responsividade
├── script.js        \# Arquivo com toda a lógica da aplicação
└── favicon.png      \# (Opcional) Ícone da aba do navegador

````

## Como Começar

Siga as instruções abaixo para executar o projeto em sua máquina local.

### Pré-requisitos

O único requisito é ter um navegador web moderno instalado.
- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari

### Instalação e Execução

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/seu-usuario/nome-do-repositorio.git](https://github.com/seu-usuario/nome-do-repositorio.git)
    ```

2.  **Navegue até o diretório do projeto:**
    ```bash
    cd nome-do-repositorio
    ```

3.  **Abra o arquivo `index.html`:**
    Não há necessidade de um servidor local. Basta abrir o arquivo `index.html` diretamente no seu navegador.

    - No Windows: `start index.html`
    - No macOS: `open index.html`
    - No Linux: `xdg-open index.html`

A aplicação estará funcionando em seu navegador.

## Configurações de Ambiente

Este projeto não requer nenhuma configuração de variáveis de ambiente (`.env`). Todos os parâmetros de configuração do timer (como a duração dos ciclos) estão definidos diretamente no objeto `timer` dentro do arquivo `script.js`.

## Backend e API

Este é um projeto **100% front-end**. Não há um servidor back-end associado, nem consumo de APIs externas. Toda a lógica e estado são gerenciados no lado do cliente (no navegador). Não há persistência de dados; ao recarregar a página, o estado do timer é resetado para o padrão.

## Possíveis Melhorias Futuras

- [ ] **Persistência de Dados:** Utilizar `localStorage` para salvar o estado atual do timer e a contagem de ciclos, permitindo que o usuário feche e reabra o navegador sem perder o progresso.
- [ ] **Configurações Personalizáveis:** Criar uma interface de configurações onde o usuário possa definir a duração dos períodos de Pomodoro, pausas e o intervalo da pausa longa.
- [ ] **Lista de Tarefas (To-Do List):** Integrar uma pequena lista de tarefas para que o usuário possa associar cada ciclo de Pomodoro a uma atividade específica.
- [ ] **Seleção de Sons:** Permitir que o usuário escolha entre diferentes sons de notificação ou desative o som.
- [ ] **Progressive Web App (PWA):** Transformar a aplicação em um PWA para que possa ser "instalada" no dispositivo e funcionar offline.
- [ ] **Relatórios de Produtividade:** Adicionar uma seção que mostre estatísticas de uso, como o número de Pomodoros concluídos por dia.

## Autor

Desenvolvido por **Felipe Silva Alvim**.

- **GitHub:** [@felipesalvim](https://github.com/felipesalvim/)

## Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

````