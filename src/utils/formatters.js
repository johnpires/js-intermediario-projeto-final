// src/utils/formatters.js
const CORES = {
  reset: '\x1b[0m',
  verde: '\x1b[32m',
  amarelo: '\x1b[33m',
  vermelho: '\x1b[31m',
  ciano: '\x1b[36m',
  cinza: '\x1b[90m',
  negrito: '\x1b[1m',
};

export function colorir(texto, cor) {
  return `${CORES[cor] ?? ''}${texto}${CORES.reset}`;
}

const STATUS_INFO = {
  pending:     { icone: '⏳', cor: 'amarelo', label: 'Pendente' },
  in_progress: { icone: '🔄', cor: 'ciano',   label: 'Em andamento' },
  done:        { icone: '✅', cor: 'verde',    label: 'Concluída' },
};

const PRIORIDADE_INFO = {
  alta:  { icone: '🔴', cor: 'vermelho' },
  media: { icone: '🟡', cor: 'amarelo' },
  baixa: { icone: '🟢', cor: 'verde' },
};

export function formatarTarefa(task, indice) {
  const { icone: statusIcone, cor, label } = STATUS_INFO[task.status];
  const { icone: prioIcone } = PRIORIDADE_INFO[task.prioridade];

  const linhas = [
    `${colorir(`${indice + 1}.`, 'negrito')} ${statusIcone} ${colorir(task.titulo, cor)}`,
    `   ID: ${colorir(task.id, 'cinza')} | Prioridade: ${prioIcone} ${task.prioridade} | Status: ${label}`,
    `   Criada: ${new Date(task.criadaEm).toLocaleString('pt-BR')}`,
  ];

  if (task.tags.length) {
    linhas.push(`   Tags: ${task.tags.map(t => colorir(`#${t}`, 'ciano')).join(' ')}`);
  }

  if (task.concluidaEm) {
    linhas.push(`   Concluída: ${new Date(task.concluidaEm).toLocaleString('pt-BR')}`);
  }

  return linhas.join('\n');
}

export function formatarEstatisticas(stats) {
  const barra = (total, valor) => {
    const pct = total ? Math.round((valor / total) * 20) : 0;
    return colorir('█'.repeat(pct), 'verde') + colorir('░'.repeat(20 - pct), 'cinza');
  };

  return [
    colorir('\n📊 Estatísticas', 'negrito'),
    `Total de tarefas: ${colorir(String(stats.total), 'negrito')}`,
    `Taxa de conclusão: ${colorir(stats.taxaConclusao + '%', stats.taxaConclusao >= 70 ? 'verde' : 'amarelo')}`,
    `${barra(stats.total, stats.porStatus.done)}`,
    '',
    'Por status:',
    ...Object.entries(stats.porStatus).map(([s, n]) => {
      const { icone, label } = { pending: {icone:'⏳',label:'Pendentes'}, in_progress: {icone:'🔄',label:'Em andamento'}, done: {icone:'✅',label:'Concluídas'} }[s];
      return `  ${icone} ${label}: ${colorir(String(n), 'negrito')}`;
    }),
    '',
    'Por prioridade:',
    ...Object.entries(stats.porPrioridade).map(([p, n]) =>
      `  ${p}: ${colorir(String(n), 'negrito')}`
    ),
  ].join('\n');
}
