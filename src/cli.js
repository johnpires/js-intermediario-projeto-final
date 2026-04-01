// src/cli.js
import { colorir, formatarTarefa, formatarEstatisticas } from './utils/formatters.js';

export function criarCLI(servico) {
  const AJUDA = `
${colorir('📋 Gerenciador de Tarefas', 'negrito')}

Uso: node index.js <comando> [opções]

Comandos:
  add "título" [--prioridade alta|media|baixa] [--tags tag1,tag2]
  list [--status pending|in_progress|done] [--prioridade alta|media|baixa]
  complete <id>
  delete <id>
  stats
  help
`;

  async function processarComando(args) {
    const [comando, ...resto] = args;

    const obterOpcao = (flag, padrao = null) => {
      const idx = resto.indexOf(flag);
      return idx !== -1 ? resto[idx + 1] : padrao;
    };

    try {
      switch (comando) {
        case 'add': {
          const titulo = resto.find(a => !a.startsWith('--'));
          if (!titulo) throw new Error('Título é obrigatório. Use: add "Minha tarefa"');

          const prioridade = obterOpcao('--prioridade') ?? 'media';
          const tagsStr = obterOpcao('--tags') ?? '';
          const tags = tagsStr ? tagsStr.split(',').map(t => t.trim()) : [];

          const task = await servico.adicionarTarefa(titulo, { prioridade, tags });
          console.log(colorir('✅ Tarefa adicionada!', 'verde'));
          console.log(formatarTarefa(task, 0));
          break;
        }

        case 'list': {
          const filtros = {};
          const status = obterOpcao('--status');
          const prioridade = obterOpcao('--prioridade');
          if (status) filtros.status = status;
          if (prioridade) filtros.prioridade = prioridade;

          const tasks = await servico.listarTarefas(filtros);

          if (tasks.length === 0) {
            console.log(colorir('Nenhuma tarefa encontrada.', 'cinza'));
          } else {
            console.log(colorir(`\n${tasks.length} tarefa(s) encontrada(s):\n`, 'negrito'));
            tasks.forEach((t, i) => console.log(formatarTarefa(t, i) + '\n'));
          }
          break;
        }

        case 'complete': {
          const id = resto[0];
          if (!id) throw new Error('ID da tarefa é obrigatório. Use: complete <id>');
          const task = await servico.concluirTarefa(id);
          console.log(colorir(`✅ "${task.titulo}" concluída!`, 'verde'));
          break;
        }

        case 'delete': {
          const id = resto[0];
          if (!id) throw new Error('ID da tarefa é obrigatório. Use: delete <id>');
          await servico.deletarTarefa(id);
          console.log(colorir('🗑️  Tarefa removida.', 'amarelo'));
          break;
        }

        case 'stats': {
          const stats = await servico.obterEstatisticas();
          console.log(formatarEstatisticas(stats));
          break;
        }

        case 'help':
        default:
          console.log(AJUDA);
      }
    } catch (erro) {
      console.error(colorir(`\n❌ Erro: ${erro.message}`, 'vermelho'));
      process.exit(1);
    }
  }

  return { processarComando };
}
