# Gerenciador de Tarefas Assíncrono - Projeto Final JavaScript Intermediário

Uma aplicação CLI (Command Line Interface) completa de gerenciamento de tarefas desenvolvida com Node.js, aplicando closures, classes ES6, async/await, módulos ESM e manipulação de dados avançada como projeto final do curso JavaScript Intermediário.

## O que você vai aprender

Este projeto consolida os conceitos intermediários de JavaScript:

- **Closures**: fábricas de repositório com estado encapsulado
- **Classes ES6**: campos privados (#), getters, métodos estáticos
- **Async/Await**: operações de I/O não-bloqueantes com fs/promises
- **Módulos ESM**: import/export e estrutura modular
- **Funções de alta ordem**: filter, map, sort, reduce para transformação de dados
- **Desestruturação**: em parâmetros e importações
- **Tratamento de erros**: try/catch robusto
- **Persistência**: leitura/escrita de dados em JSON

## Funcionalidades

### Comandos disponíveis

```bash
add "título"                              # Adicionar nova tarefa
add "título" --prioridade alta            # Com prioridade (alta, media, baixa)
add "título" --tags tag1,tag2             # Com tags
list                                      # Listar todas as tarefas
list --status pending                     # Filtrar por status
list --prioridade alta                    # Filtrar por prioridade
complete <id>                             # Marcar tarefa como concluída
delete <id>                               # Remover tarefa
stats                                     # Exibir estatísticas
help                                      # Mostrar ajuda
```

### Status de tarefas

- **pending**: Tarefa criada, ainda não iniciada
- **in_progress**: Tarefa em desenvolvimento
- **done**: Tarefa concluída

### Prioridades

- **alta**: Urgente
- **media**: Normal (padrão)
- **baixa**: Pode esperar

## Arquitetura

```
task-manager/
  src/
    models/
      Task.js                   # Classe Task com validação
    repositories/
      taskRepository.js         # Persistência assíncrona
    services/
      taskService.js            # Lógica de negócio
    utils/
      formatters.js             # Formatação de saída com cores
    cli.js                       # Interface de linha de comando
  data/
    tasks.json                  # Arquivo de dados
  index.js                       # Entry point
  package.json
```

### Padrões de Design

1. **Repository Pattern**: `taskRepository.js` encapsula acesso aos dados
2. **Service Pattern**: `taskService.js` contém lógica de negócio
3. **Factory Pattern**: Closures criam instâncias do repositório e serviço
4. **MVC Pattern**: Separação clara entre modelos, serviço e apresentação

## Como usar

### Pré-requisitos

- Node.js 14+ com suporte a ES modules
- Terminal/Console

### Instalação

```bash
# Clonar ou baixar o projeto
cd task-manager

# Não há dependências externas!
# O projeto usa apenas módulos natos do Node.js
```

### Exemplos de uso

```bash
# Ver ajuda
npm start

# Adicionar tarefas
npm start add "Estudar closures" --prioridade alta --tags javascript,estudo
npm start add "Praticar async/await" --prioridade media --tags javascript
npm start add "Ler sobre módulos ES" --prioridade baixa

# Listar tarefas
npm start list

# Filtrar por status
npm start list --status pending

# Filtrar por prioridade
npm start list --prioridade alta

# Concluir tarefa (use o ID da listagem)
npm start complete task-1234567-abc12

# Ver estatísticas
npm start stats

# Deletar tarefa
npm start delete task-1234567-abc12
```

## Estrutura de dados

### Task (em memória)

```javascript
{
  id: "task-1704123456789-abc12",
  titulo: "Estudar closures",
  status: "pending",
  prioridade: "alta",
  tags: ["javascript", "estudo"],
  criadaEm: Date,
  concluidaEm: null
}
```

### Persistência (JSON)

```json
{
  "tasks": [
    {
      "id": "task-1704123456789-abc12",
      "titulo": "Estudar closures",
      "status": "pending",
      "prioridade": "alta",
      "tags": ["javascript", "estudo"],
      "criadaEm": "2024-01-02T10:00:00.000Z",
      "concluidaEm": null
    }
  ]
}
```

## Conceitos do curso aplicados

| Conceito | Aplicação |
|----------|-----------|
| Closures | `criarRepositorio` e `criarServico` encapsulam estado privado |
| Classes | `Task` com campos privados (`#id`, `#criadaEm`) |
| Campos privados | Proteção de dados internos com `#` |
| Métodos estáticos | `Task.STATUS`, `Task.PRIORIDADES`, `Task.fromJSON` |
| Getters | `task.id`, `task.criadaEm` para acesso controlado |
| Async/Await | `readFile`, `writeFile` em `taskRepository.js` |
| Promises | Operações de I/O não-bloqueantes |
| Try/Catch | Tratamento robusto de erros |
| Módulos ESM | `import/export` em todos os arquivos |
| Desestruturação | Parâmetros em funções e imports |
| Spread/Rest | `{ ...opcoes }` para merge de objetos |
| Array methods | `filter`, `map`, `sort`, `find`, `findIndex` |
| `Object.fromEntries` | Transformação de arrays para objetos em estatísticas |
| Template literals | Strings com interpolação |
| Métodos de Date | ISO strings e formatação local |

## Fluxo de dados

```
CLI (input do usuário)
  ↓
CLI.processarComando()
  ↓
Service (lógica de negócio)
  ↓
Repository (persistência)
  ↓
File System (data/tasks.json)
  ↑
Repository (carrega dados)
  ↑
Service (processa dados)
  ↑
CLI (exibe resultado)
```

## Validações

- Títulos não podem ser vazios
- Prioridades devem ser: 'alta', 'media' ou 'baixa'
- Tarefas concluídas não podem ser concluídas novamente
- IDs devem ser únicos
- Dados são persistidos automaticamente em JSON

## Extensões possíveis

- Sincronização com servidor remoto
- Autenticação de usuários
- Múltiplas listas de tarefas
- Busca full-text
- Ordenação customizável
- Suporte a deadlines
- Histórico de mudanças
- Backup automático
- Integração com calendários
- Notificações de tarefas vencidas

## Boas práticas demonstradas

- Separação de responsabilidades (MVC)
- Código assíncrono limpo (async/await)
- Validação de entrada
- Tratamento de erros
- Encapsulamento (closures e classes)
- Imutabilidade funcional
- Composição sobre herança
- Documentação de código

## Requisitos do sistema

- Node.js 14+ (para ES modules)
- Espaço em disco para arquivo `data/tasks.json`

## Autor

Projeto desenvolvido como parte do curso JavaScript Intermediário da DestinoDev.

## Licença

Este projeto é fornecido como material educacional.
