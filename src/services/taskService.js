// src/services/taskService.js
import { Task } from '../models/Task.js';

export function criarServico(repositorio) {
  return {
    async adicionarTarefa(titulo, opcoes = {}) {
      const task = new Task({ titulo, ...opcoes });
      return repositorio.salvar(task);
    },

    async listarTarefas(filtros = {}) {
      let tasks = await repositorio.buscarTodas();

      if (filtros.status) {
        tasks = tasks.filter(t => t.status === filtros.status);
      }
      if (filtros.prioridade) {
        tasks = tasks.filter(t => t.prioridade === filtros.prioridade);
      }
      if (filtros.tag) {
        tasks = tasks.filter(t => t.tags.includes(filtros.tag));
      }

      // Ordenar: pendentes primeiro, depois por prioridade
      const ordemPrioridade = { alta: 0, media: 1, baixa: 2 };
      const ordemStatus = { pending: 0, in_progress: 1, done: 2 };

      return tasks.sort((a, b) => {
        const difStatus = ordemStatus[a.status] - ordemStatus[b.status];
        if (difStatus !== 0) return difStatus;
        return ordemPrioridade[a.prioridade] - ordemPrioridade[b.prioridade];
      });
    },

    async concluirTarefa(id) {
      const task = await repositorio.buscarPorId(id);
      if (!task) throw new Error(`Tarefa ${id} não encontrada`);
      task.concluir();
      return repositorio.atualizar(task);
    },

    async deletarTarefa(id) {
      return repositorio.deletar(id);
    },

    async obterEstatisticas() {
      const tasks = await repositorio.buscarTodas();

      return {
        total: tasks.length,
        porStatus: Object.fromEntries(
          Object.values(Task.STATUS).map(status => [
            status,
            tasks.filter(t => t.status === status).length,
          ])
        ),
        porPrioridade: Object.fromEntries(
          Task.PRIORIDADES.map(p => [
            p,
            tasks.filter(t => t.prioridade === p).length,
          ])
        ),
        taxaConclusao: tasks.length
          ? Math.round(tasks.filter(t => t.status === Task.STATUS.DONE).length / tasks.length * 100)
          : 0,
      };
    },
  };
}
