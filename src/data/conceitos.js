/*
 * ============================================================
 * conceitos.js — Base de Dados dos Conceitos
 * ============================================================
 * Este arquivo é o "banco de dados" do app.
 * Como não temos backend ainda, os dados ficam aqui,
 * em um array JavaScript simples.
 *
 * Cada conceito é um OBJETO com as seguintes propriedades:
 *   id        → identificador único (importante para o localStorage)
 *   titulo    → nome do conceito
 *   descricao → explicação curta (1-2 frases)
 *   exemplo   → caso prático do mundo real
 *   aplicacao → como usar no dia a dia
 *   categoria → grupo ao qual pertence (usado nos filtros)
 *   emoji     → ícone visual do conceito
 *
 * Para ADICIONAR um novo conceito:
 *   1. Copie um objeto existente
 *   2. Mude o id para o próximo número disponível
 *   3. Preencha todos os campos
 *   4. Escolha a categoria correta
 * ============================================================
 */

export const conceitos = [
  {
    id: 1,
    titulo: "Efeito Dunning-Kruger",
    descricao: "Pessoas com pouco conhecimento tendem a superestimar sua própria competência, enquanto os verdadeiros especialistas subestimam a si mesmos.",
    exemplo: "Um iniciante em programação que leu um tutorial acredita estar pronto para construir qualquer sistema. Um engenheiro sênior com 20 anos de experiência ainda sente que há muito a aprender.",
    aplicacao: "Antes de opinar com certeza sobre algo, pergunte-se: quanto eu realmente sei sobre isso? A humildade intelectual é o antídoto. Busque mentores e feedback constante.",
    categoria: "Vieses Cognitivos",
    emoji: "🧠",
  },
  {
    id: 2,
    titulo: "Viés de Confirmação",
    descricao: "Tendemos a buscar, interpretar e lembrar informações que confirmam nossas crenças preexistentes, ignorando evidências contrárias.",
    exemplo: "Uma pessoa que acredita que vacinas são perigosas só presta atenção em notícias negativas sobre elas, ignorando décadas de estudos científicos que provam sua segurança.",
    aplicacao: "Procure ativamente opiniões contrárias às suas. Pergunte: 'O que poderia me provar que estou errado?' Essa prática chama-se pensamento adversarial.",
    categoria: "Vieses Cognitivos",
    emoji: "🔍",
  },
  {
    id: 3,
    titulo: "Efeito Halo",
    descricao: "A impressão positiva (ou negativa) de uma pessoa em um aspecto influencia nossa percepção dela em outros aspectos completamente não relacionados.",
    exemplo: "Um candidato atraente fisicamente é inconscientemente avaliado como mais competente, confiável e inteligente em uma entrevista de emprego.",
    aplicacao: "Em avaliações importantes, tente separar cada critério conscientemente. Avalie competências de forma independente para não contaminar um julgamento com outro.",
    categoria: "Vieses Cognitivos",
    emoji: "✨",
  },
  {
    id: 4,
    titulo: "Lei de Parkinson",
    descricao: "O trabalho se expande para preencher o tempo disponível para sua realização. Mais tempo não significa melhor resultado.",
    exemplo: "Uma tarefa que levaria 2 horas se torna um projeto de 8 horas quando você tem o dia inteiro disponível. O prazo cria o foco necessário.",
    aplicacao: "Use prazos artificiais mais curtos do que o necessário. Aplique a técnica Pomodoro (25 min de foco) para criar urgência artificial e aumentar produtividade.",
    categoria: "Produtividade",
    emoji: "⏱️",
  },
  {
    id: 5,
    titulo: "Efeito Zeigarnik",
    descricao: "Lembramos muito melhor de tarefas incompletas ou interrompidas do que de tarefas já concluídas. A mente fica 'presa' no que está inacabado.",
    exemplo: "Você consegue lembrar perfeitamente da série que parou no meio, mas mal recorda os detalhes da que já terminou há meses.",
    aplicacao: "Para superar a procrastinação, comece uma tarefa por apenas 2 minutos. O efeito Zeigarnik vai criar uma tensão psicológica que te puxa de volta para terminá-la.",
    categoria: "Produtividade",
    emoji: "⭕",
  },
  {
    id: 6,
    titulo: "Efeito de Ancoragem",
    descricao: "A primeira informação recebida sobre algo (a âncora) influencia desproporcionalmente todas as nossas decisões e julgamentos subsequentes.",
    exemplo: "Um produto que custa R$200 parece caro, mas se ao lado existe um similar por R$800, o de R$200 parece um ótimo negócio — a âncora mudou sua percepção.",
    aplicacao: "Em negociações, sempre faça a primeira oferta para estabelecer a âncora. Em compras, pesquise preços de referência antes de entrar em uma loja.",
    categoria: "Comportamento",
    emoji: "⚓",
  },
  {
    id: 7,
    titulo: "Fadiga de Decisão",
    descricao: "A qualidade das nossas decisões deteriora à medida que tomamos mais decisões ao longo do dia. A força de vontade é um recurso finito.",
    exemplo: "Steve Jobs usava sempre a mesma roupa para não gastar energia mental com decisões triviais. Juízes dão sentenças mais severas no final do dia por fadiga.",
    aplicacao: "Tome suas decisões mais importantes pela manhã. Automatize escolhas rotineiras (refeições, roupas, rotinas) para preservar energia mental para o que realmente importa.",
    categoria: "Produtividade",
    emoji: "🔋",
  },
  {
    id: 8,
    titulo: "Efeito Spotlight",
    descricao: "Superestimamos o quanto os outros nos observam e nos julgam. Acreditamos estar no centro de um holofote que, na maioria das vezes, simplesmente não existe.",
    exemplo: "Você derrama café na camisa e passa o dia acreditando que todos ao redor estão reparando — mas cada um está absorto em seus próprios problemas.",
    aplicacao: "Quando sentir ansiedade social, lembre-se: as pessoas estão muito mais preocupadas consigo mesmas do que com você. Isso liberta para agir com mais autenticidade.",
    categoria: "Comportamento",
    emoji: "💡",
  },
  {
    id: 9,
    titulo: "Heurística da Disponibilidade",
    descricao: "Avaliamos a probabilidade de um evento com base em como facilmente exemplos vêm à nossa mente, não em dados reais e estatísticos.",
    exemplo: "Após ver notícias sobre acidentes de avião, as pessoas superestimam esse risco e preferem dirigir — que é estatisticamente muito mais perigoso.",
    aplicacao: "Antes de tomar decisões baseadas em medo ou entusiasmo, busque dados concretos. Pergunte: 'Estou baseando isso em fatos ou em exemplos vívidos que me lembro facilmente?'",
    categoria: "Vieses Cognitivos",
    emoji: "📊",
  },
  {
    id: 10,
    titulo: "Paradoxo da Escolha",
    descricao: "Ter mais opções não nos torna mais felizes — pelo contrário, paralisa a decisão, aumenta o arrependimento e reduz a satisfação com a escolha feita.",
    exemplo: "Em um supermercado com 24 tipos de geleia, as pessoas compram menos do que quando há apenas 6 opções. A abundância paralisa.",
    aplicacao: "Reduza intencionalmente suas opções. Defina critérios claros antes de escolher e limite alternativas. Em decisões repetitivas, crie regras fixas para si mesmo.",
    categoria: "Comportamento",
    emoji: "🎯",
  },
  {
    id: 11,
    titulo: "Loop de Hábitos",
    descricao: "Todo hábito funciona em um ciclo de três etapas: gatilho, rotina e recompensa. Entender esse loop é o caminho para mudar qualquer comportamento.",
    exemplo: "Gatilho: sentir estresse. Rotina: comer algo doce. Recompensa: alívio temporário. Para quebrar o ciclo, mantenha o gatilho e a recompensa, mas substitua a rotina.",
    aplicacao: "Para criar um novo hábito, identifique um gatilho existente e uma recompensa desejada. Insira o novo comportamento no meio. A consistência supera a intensidade.",
    categoria: "Hábitos",
    emoji: "🔄",
  },
  {
    id: 12,
    titulo: "Regra dos Dois Minutos",
    descricao: "Se uma tarefa leva menos de dois minutos para ser feita, faça-a agora. Adiar pequenas tarefas cria uma acumulação mental que consome mais energia do que a própria tarefa.",
    exemplo: "Responder um email rápido, lavar um copo, anotar uma ideia. Essas micro-tarefas postergadas formam um ruído mental constante que drena sua energia.",
    aplicacao: "Implemente imediatamente tudo que couber em 2 minutos. Para o resto, agende ou delegue. Sua mente ficará mais limpa para o trabalho profundo.",
    categoria: "Hábitos",
    emoji: "⚡",
  },
  {
    id: 13,
    titulo: "Reciprocidade",
    descricao: "Sentimos uma obrigação profunda de retribuir favores, presentes e concessões. É um dos princípios mais poderosos da influência humana.",
    exemplo: "Restaurantes que oferecem um petit-four junto com a conta recebem gorjetas maiores. Amostras grátis em supermercados aumentam significativamente as vendas.",
    aplicacao: "Seja generoso proativamente sem expectativa imediata de retorno. Em negociações, faça uma concessão primeiro — a outra parte sentirá necessidade de reciprocar.",
    categoria: "Comportamento",
    emoji: "🤝",
  },
  {
    id: 14,
    titulo: "Identidade vs. Metas",
    descricao: "Mudanças duradouras começam pela identidade, não pelos objetivos. 'Quero correr' fracassa onde 'Sou uma pessoa que corre' prospera.",
    exemplo: "Em vez de 'Quero largar o cigarro', a mentalidade 'Não sou fumante' é dramaticamente mais eficaz porque reconstrói como você se vê.",
    aplicacao: "Pergunte-se: 'Que tipo de pessoa alcançaria o que eu quero?' Então comece a agir como essa pessoa. Cada pequena ação reforça sua nova identidade.",
    categoria: "Hábitos",
    emoji: "🦋",
  },
  {
    id: 15,
    titulo: "Princípio de Pareto",
    descricao: "80% dos resultados vêm de 20% das causas. Esta distribuição desigual aparece em praticamente todos os sistemas complexos da natureza e dos negócios.",
    exemplo: "20% dos clientes geram 80% da receita. 20% dos exercícios geram 80% dos resultados físicos. 20% das funcionalidades de um app são usadas 80% do tempo.",
    aplicacao: "Identifique os 20% de esforços que geram 80% dos seus resultados e concentre-se neles. Elimine ou delegue o restante. Menos, porém melhor.",
    categoria: "Produtividade",
    emoji: "📐",
  },
];

/*
 * Categorias disponíveis para o filtro da Biblioteca.
 * "todos" é especial — não filtra nenhuma categoria.
 * As demais devem ser idênticas ao campo "categoria" dos conceitos.
 */
export const categorias = [
  { id: "todos",            label: "Todos",            color: "var(--accent-primary)"    },
  { id: "Vieses Cognitivos", label: "Vieses Cognitivos", color: "var(--cat-vieses)"        },
  { id: "Hábitos",           label: "Hábitos",           color: "var(--cat-habitos)"       },
  { id: "Produtividade",     label: "Produtividade",     color: "var(--cat-produtividade)" },
  { id: "Comportamento",     label: "Comportamento",     color: "var(--cat-comportamento)" },
];

/*
 * Retorna a cor CSS correspondente a uma categoria.
 * Usado para colorir badges, bordas e destaques dinamicamente.
 *
 * Exemplo de uso:
 *   const cor = getCategoriaColor("Hábitos");
 *   // → "var(--cat-habitos)"
 */
export function getCategoriaColor(categoria) {
  const mapa = {
    "Vieses Cognitivos": "var(--cat-vieses)",
    "Hábitos":           "var(--cat-habitos)",
    "Produtividade":     "var(--cat-produtividade)",
    "Comportamento":     "var(--cat-comportamento)",
  };
  return mapa[categoria] || "var(--accent-primary)";
}

/*
 * Calcula qual conceito deve ser exibido como "Conceito do Dia".
 *
 * Como funciona:
 * 1. Pega a data atual (ano, mês e dia)
 * 2. Cria um número único para hoje (ex: 20240615)
 * 3. Divide pelo total de conceitos e usa o RESTO (operador %)
 * 4. Isso garante um conceito diferente a cada dia,
 *    mas sempre o mesmo para todos no mesmo dia.
 *
 * Exemplo:
 *   Data: 15/06/2024 → seed: 20240615
 *   20240615 % 15 conceitos = índice 0 → Dunning-Kruger
 */
export function getConceitoDoDia(lista) {
  const hoje = new Date();
  const seed =
    hoje.getFullYear() * 10000 +
    (hoje.getMonth() + 1) * 100 +
    hoje.getDate();
  const index = seed % lista.length;
  return lista[index];
}
