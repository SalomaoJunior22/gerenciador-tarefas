
# Gerenciador de Tarefas

Projeto da disciplina Desenvolvimento de Interfaces Dinâmicas e Reativas (Entregável 4: Lifting State Up e useEffect).

## O que o projeto faz

O projeto é uma aplicação web de gerenciamento de tarefas desenvolvida em React. Ele permite ao usuário adicionar novas tarefas a uma lista dinâmica e acompanhar em tempo real a quantidade total de itens cadastrados. Além disso, a interface conta com um contador automático que exibe o tempo de permanência do usuário na página em segundos


## Como executar

### Pré-requisito

Ter o [Node.js](https://nodejs.org) instalado no computador.

### Passo a passo

1. Baixe o projeto (clone o repositório):

```bash
git clone https://github.com/SalomaoJunior22/gerenciador-tarefas.git
```

2. Entre na pasta do projeto:

```bash
cd gerenciador-tarefas
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o projeto:

```bash
npm run dev
```

5. Abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173/`).

## Reflexão

### 1. O que acontece se omitirmos o array de dependências do useEffect?

 o `useEffect` é executado depois de **todas** as renderizações do componente (tanto na montagem inicial quanto a cada atualização de estado ou prop). No caso desse projeto, se tiver um `setInterval` ou atualização de estado dentro do efeito sem controle, pode gerar varios temporizadores simultâneos, problemas de desempenho ou até loops infinitos de renderização

### 2. Como funciona o fluxo de dados no lifting state up?

No *lifting state up* (elevação de estado), o estado que precisa ser compartilhado entre dois ou mais componentes é movido pro componente pai mais próximo em comum. O fluxo de dados acontece dessa forma: o componente pai envia os dados para os componentes filhos através de `props` (de cima para baixo) e recebe notificações de mudança por meio de funções de callback passadas também via `props` (de baixo para cima)