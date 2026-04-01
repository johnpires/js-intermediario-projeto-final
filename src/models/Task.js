// src/models/Task.js
export class Task {
  #id;
  #criadaEm;

  static STATUS = {
    PENDING: 'pending',
    IN_PROGRESS: 'in_progress',
    DONE: 'done',
  };

  static PRIORIDADES = ['baixa', 'media', 'alta'];

  constructor({ titulo, prioridade = 'media', tags = [] }) {
    this.#validar({ titulo, prioridade });
    this.#id = Task.#gerarId();
    this.titulo = titulo;
    this.status = Task.STATUS.PENDING;
    this.prioridade = prioridade;
    this.tags = tags;
    this.#criadaEm = new Date();
    this.concluidaEm = null;
  }

  get id() { return this.#id; }
  get criadaEm() { return this.#criadaEm; }

  concluir() {
    if (this.status === Task.STATUS.DONE) {
      throw new Error('Tarefa já está concluída');
    }
    this.status = Task.STATUS.DONE;
    this.concluidaEm = new Date();
    return this;
  }

  iniciar() {
    if (this.status !== Task.STATUS.PENDING) {
      throw new Error('Só tarefas pendentes podem ser iniciadas');
    }
    this.status = Task.STATUS.IN_PROGRESS;
    return this;
  }

  toJSON() {
    return {
      id: this.#id,
      titulo: this.titulo,
      status: this.status,
      prioridade: this.prioridade,
      tags: this.tags,
      criadaEm: this.#criadaEm.toISOString(),
      concluidaEm: this.concluidaEm?.toISOString() ?? null,
    };
  }

  static fromJSON(dados) {
    const task = Object.create(Task.prototype);
    task['#id'] = dados.id;             // acesso direto ao campo privado via chave
    task.titulo = dados.titulo;
    task.status = dados.status;
    task.prioridade = dados.prioridade;
    task.tags = dados.tags ?? [];
    task['#criadaEm'] = new Date(dados.criadaEm);
    task.concluidaEm = dados.concluidaEm ? new Date(dados.concluidaEm) : null;
    return task;
  }

  #validar({ titulo, prioridade }) {
    if (!titulo || titulo.trim().length === 0) {
      throw new Error('Título da tarefa é obrigatório');
    }
    if (!Task.PRIORIDADES.includes(prioridade)) {
      throw new Error(`Prioridade inválida. Use: ${Task.PRIORIDADES.join(', ')}`);
    }
  }

  static #gerarId() {
    return `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }
}
