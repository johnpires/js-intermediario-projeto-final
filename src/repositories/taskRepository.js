// src/repositories/taskRepository.js
import { readFile, writeFile } from 'fs/promises';
import { Task } from '../models/Task.js';

// Fábrica de repositório usando closure para encapsular o caminho
export function criarRepositorio(caminhoArquivo) {
  async function lerDados() {
    try {
      const conteudo = await readFile(caminhoArquivo, 'utf-8');
      return JSON.parse(conteudo);
    } catch (erro) {
      if (erro.code === 'ENOENT') return { tasks: [] };
      throw new Error(`Falha ao ler dados: ${erro.message}`);
    }
  }

  async function salvarDados(dados) {
    await writeFile(caminhoArquivo, JSON.stringify(dados, null, 2), 'utf-8');
  }

  return {
    async buscarTodas() {
      const { tasks } = await lerDados();
      return tasks.map(Task.fromJSON);
    },

    async buscarPorId(id) {
      const tasks = await this.buscarTodas();
      return tasks.find(t => t.id === id) ?? null;
    },

    async salvar(task) {
      const dados = await lerDados();
      dados.tasks.push(task.toJSON());
      await salvarDados(dados);
      return task;
    },

    async atualizar(taskAtualizada) {
      const dados = await lerDados();
      const indice = dados.tasks.findIndex(t => t.id === taskAtualizada.id);
      if (indice === -1) throw new Error(`Tarefa ${taskAtualizada.id} não encontrada`);
      dados.tasks[indice] = taskAtualizada.toJSON();
      await salvarDados(dados);
      return taskAtualizada;
    },

    async deletar(id) {
      const dados = await lerDados();
      const tamanhoAntes = dados.tasks.length;
      dados.tasks = dados.tasks.filter(t => t.id !== id);
      if (dados.tasks.length === tamanhoAntes) {
        throw new Error(`Tarefa ${id} não encontrada`);
      }
      await salvarDados(dados);
    },
  };
}
