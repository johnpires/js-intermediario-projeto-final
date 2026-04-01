// index.js
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { criarRepositorio } from './src/repositories/taskRepository.js';
import { criarServico } from './src/services/taskService.js';
import { criarCLI } from './src/cli.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const caminhoArquivo = join(__dirname, 'data', 'tasks.json');

// Composição de dependências
const repositorio = criarRepositorio(caminhoArquivo);
const servico = criarServico(repositorio);
const cli = criarCLI(servico);

// Executar
const args = process.argv.slice(2);
cli.processarComando(args.length ? args : ['help']);
