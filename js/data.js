// Base de conteúdo do Manual de Conteúdo — Renata Co.
// Formato: dados puros em JS, sem build step. Edite aqui pra atualizar o site.
// Renata Co. atende três frentes — perfumaria, joias e moda infantil — então os
// exemplos abaixo circulam entre as três. Na aba "Criar" dá pra direcionar o
// nicho específico na hora de gerar o roteiro.

const NICHOS = [
  { id: "geral", nome: "Geral / vitrine" },
  { id: "perfumaria", nome: "Perfumaria" },
  { id: "joias", nome: "Joias" },
  { id: "infantil", nome: "Roupa infantil" }
];

const FORMATOS = [
  {
    slug: "tela-dividida",
    nome: "Tela Dividida",
    resumo: "Vídeo validado pela audiência em cima, você reagindo ou comentando embaixo.",
    aplicavelEm: ["organico", "anuncio"],
    oQueE: "A tela é dividida entre um vídeo de referência que já performou bem e a sua participação comentando ou reagindo a ele. A parte de cima recebe o vídeo escolhido; a de baixo, você.",
    porQueFunciona: "Você aproveita um conteúdo que já demonstrou capacidade de prender atenção da audiência, em vez de depender só de um gancho criado do zero.",
    estrutura: {
      inicio: "O vídeo de referência começa a rodar. Você aparece embaixo reagindo — não precisa falar de imediato.",
      desenvolvimento: "O vídeo continua e você entra com sua opinião, comentário ou análise, conectando com um produto ou situação da Renata Co.",
      final: "Sem estrutura obrigatória definida — feche quando a reação/comentário fizer sentido."
    },
    comoEscolher: "O critério é desempenho, não gosto pessoal: visualizações, curtidas, comentários e compartilhamentos. A pergunta certa não é 'eu gostei?', é 'a audiência gostou?'.",
    comoGravar: "Posicione-se na metade inferior da tela. Nos primeiros segundos, não fale — observe o vídeo, reaja, demonstre curiosidade ou desconfiança. Só depois entre com sua opinião.",
    comoEditar: "CapCut: baixe o vídeo → importe → insira sua participação como camada → posicione o título.",
    exemplos: [
      { texto: "Referência de Tela Dividida", url: "https://www.instagram.com/p/DbQ1Uaxzppq/" },
      { texto: "Referência de Tela Dividida (Reel)", url: "https://www.instagram.com/reel/Db7IWemtsHv/" },
      "Título: “Isso é real ou é edição?” — reagindo a um vídeo viral e puxando pra uma peça/fragrância da loja",
      "Título: “Vocês não vão acreditar no que achei” — reação puxando pra uma novidade da vitrine"
    ],
    errosAEvitar: [
      "Escolher o vídeo só porque você gostou",
      "Ignorar o desempenho do vídeo original",
      "Começar falando de imediato",
      "Ignorar a expressão facial nos primeiros segundos",
      "Esquecer o título que contextualiza o vídeo",
      "Reagir sem nenhuma ponte com um produto ou momento da Renata Co."
    ],
    exercicio: "Produza um vídeo em Tela Dividida usando exclusivamente esta estrutura, com um vídeo já validado pela audiência do nicho (perfumaria, joias ou moda infantil) e conecte com algo da Renata Co."
  },
  {
    slug: "plano-de-fundo-react",
    nome: "Plano de Fundo / React",
    resumo: "Mesma lógica da Tela Dividida, mas você aparece num canto — não dividindo a tela ao meio.",
    aplicavelEm: ["organico", "anuncio"],
    oQueE: "Variação do React em Tela Dividida. Em vez de dividir a tela ao meio, você aparece em um dos cantos enquanto o vídeo de referência ocupa a maior parte da tela.",
    porQueFunciona: "A mesma ideia pode performar diferente dependendo do posicionamento visual — por isso vale testar os dois formatos para o mesmo conteúdo.",
    estrutura: {
      inicio: "Variação 1: vídeo começa → você reage → vídeo continua → você comenta. Variação 2: vídeo começa → você já comenta/narra em paralelo, intercalando fala e vídeo.",
      desenvolvimento: "Na variação 2, alterne entre trecho do vídeo e sua fala, imaginando a cena acontecendo em tempo real.",
      final: "Sem estrutura obrigatória — encerre junto com o vídeo de referência."
    },
    comoGravar: "Grave pensando nos momentos em que o vídeo estará sendo exibido, como se a cena estivesse acontecendo ao vivo.",
    comoEditar: "Sincronizar vídeo original + sua fala + áudio (o volume do original abaixa quando você fala). CapCut, uso de camadas.",
    exemplos: [
      { texto: "Referência de Plano de Fundo / React", url: "https://www.instagram.com/p/DaAdHt5vb3k/" },
      { texto: "Referência de Plano de Fundo / React", url: "https://www.instagram.com/p/DWEVuDsDX13/" },
      { texto: "Referência de Plano de Fundo / React", url: "https://www.instagram.com/p/DbEzBqmBZJ5/" },
      "Mesma ideia testada primeiro em Tela Dividida, depois em Plano de Fundo, pra comparar performance"
    ],
    errosAEvitar: [
      "Achar que o posicionamento é irrelevante",
      "Não testar as duas apresentações",
      "Deixar a alternância entre vídeo e fala confusa",
      "Ignorar a edição de áudio quando há alternância"
    ],
    exercicio: "Regrave uma ideia já usada em Tela Dividida, agora em Plano de Fundo/React, e compare o resultado."
  },
  {
    slug: "novelinha",
    nome: "Novelinha",
    resumo: "Você não fala com a câmera — encena uma situação conversando com outra pessoa.",
    aplicavelEm: ["organico"],
    oQueE: "Formato baseado em encenação de situações. Em vez de falar diretamente com a câmera, você interpreta uma cena conversando com outro personagem.",
    porQueFunciona: "Reduz a pressão de 'estou gravando um vídeo pra internet' — a pessoa só está conversando. Ajuda muito quem trava na frente da câmera, e serve pra ensinar, fazer humor ou mostrar o dia a dia da loja.",
    estrutura: {
      inicio: "Apresente rapidamente a situação — pode ter um título contextualizando o assunto.",
      desenvolvimento: "Os personagens conversam entre si; o conteúdo é entregue dentro da própria situação.",
      final: "Sem estrutura obrigatória definida — encerre junto com a cena."
    },
    comoGravar: "Não olhe direto pra câmera. Grave como se estivesse realmente conversando com a outra pessoa, aproveitando a naturalidade do dia a dia da loja.",
    exemplos: [
      { texto: "Referência de Novelinha", url: "https://www.instagram.com/p/Da6IiaCuoIN/" },
      "Cliente perguntando se determinada fragrância combina com o perfil dela, vendedora respondendo dentro da própria cena",
      "Mãe indecisa entre dois tamanhos de roupa infantil, atendente ajudando na escolha em tom de conversa"
    ],
    errosAEvitar: [
      "Falar direto pra câmera como se fosse aula convencional",
      "Deixar a encenação artificial",
      "Esquecer que existem personagens",
      "Separar totalmente o ensinamento da situação"
    ],
    exercicio: "Escolha uma situação real de atendimento ou venda na Renata Co. (perfumaria, joias ou infantil) e transforme em uma cena de Novelinha com dois personagens."
  },
  {
    slug: "comparativo",
    nome: "Comparativo",
    resumo: "Duas ou mais opções lado a lado, com imagem + texto explicando a diferença.",
    aplicavelEm: ["organico", "anuncio"],
    oQueE: "Apresenta duas ou mais possibilidades e mostra as diferenças entre elas, usando principalmente imagem e texto trabalhando juntos.",
    porQueFunciona: "Organização visual clara e comparação direta ajudam a audiência a entender rápido — sem precisar reinventar a estrutura, só reproduzir com personalidade própria.",
    estrutura: {
      inicio: "Título deixando claro o assunto da comparação.",
      desenvolvimento: "Elementos comparados, com texto e imagem explicando cada lado.",
      final: "Conclusão dos pontos comparados — sem modelo fixo de encerramento."
    },
    comoGravar: "Opção 1: outra pessoa pergunta e você responde. Opção 2: você mesmo pauta as perguntas (pode narrar na edição).",
    comoEditar: "Textos, imagens, posicionamento, camadas, cortes e elementos gráficos.",
    exemplos: [
      { texto: "Referência de Comparativo", url: "https://www.instagram.com/p/DZDr8LjhHeH/" },
      "“Tira o chapéu / Não tira o chapéu” pra categorizar combinações de joias ou fragrâncias",
      "Peça infantil de dia a dia x peça de ocasião especial, explicando quando usar cada uma",
      "“Usaria / Não usaria”, com a imagem se movendo pro lado da decisão"
    ],
    errosAEvitar: [
      "Comparar sem deixar claro o que está sendo comparado",
      "Não usar imagem de apoio",
      "Esquecer o título",
      "Deixar os elementos visuais mal posicionados",
      "Tentar reinventar uma estrutura que já funciona"
    ],
    exercicio: "Compare duas opções de um mesmo produto (dois perfumes, duas peças de joia ou duas roupas infantis) no formato “Tira o chapéu / Não tira o chapéu”."
  },
  {
    slug: "video-narrado",
    nome: "Vídeo Narrado",
    resumo: "Grava as cenas primeiro, adiciona a narração depois. Câmera nunca parada.",
    aplicavelEm: ["organico", "anuncio"],
    oQueE: "Você grava diferentes cenas e, depois, adiciona sua fala em narração — em vez de falar diretamente durante a gravação. Útil pra quem tem vergonha de falar de frente.",
    porQueFunciona: "Regra principal: a câmera precisa estar em movimento, com takes mudando rápido (até ~5 segundos cada). Isso mantém o ritmo visual mesmo sem você aparecer falando.",
    estrutura: {
      inicio: "Cena de impacto + título nos primeiros segundos.",
      desenvolvimento: "Cenas variadas acompanhando a narração — quando a narração fala de algo, mostre esse algo.",
      final: "Sem modelo obrigatório definido."
    },
    comoGravar: "Câmera em movimento, ângulos variados, capturando detalhes relevantes ao que será narrado depois — o brilho de uma peça, o vidro de um frasco, o caimento de um tecido.",
    comoNarrar: "Comunicar, não descrever. Errado: 'a peça tem 2 gramas de ouro'. Certo: 'quando vi essa peça de perto fiquei encantada' — narre como se contasse uma novidade pra uma amiga.",
    exemplos: [
      { texto: "Referência de Vídeo Narrado", url: "https://www.instagram.com/p/DbrfwKcNu9u/" },
      "Chegada de uma nova coleção: caixa → embalagem → peça → detalhe, contado como história",
      "Bastidor de like separar um perfume pra presente, contado como experiência"
    ],
    errosAEvitar: [
      "Câmera parada",
      "Um único take muito longo",
      "Cena sem relação com a narração",
      "Narração formal ou descritiva demais",
      "Esquecer o título inicial",
      "Deixar a imagem completamente estática (considere keyframe/zoom leve)"
    ],
    exercicio: "Grave 5 takes curtos sobre um produto da loja (fragrância, joia ou peça infantil) e narre como se estivesse contando a experiência pra uma amiga."
  },
  {
    slug: "trend-com-texto",
    nome: "Trend com Texto",
    resumo: "Um take simples + uma frase em texto por cima. Não depende de você falando.",
    aplicavelEm: ["organico"],
    oQueE: "Um vídeo ou take simples (já gravado ou do cotidiano da loja) com um conteúdo escrito sobreposto.",
    porQueFunciona: "É a alternativa mais rápida pra dias sem tempo ou sem ideia — muito usada pra repost em Stories.",
    estrutura: {
      inicio: "Escolha um take que já existe ou grave algo simples.",
      desenvolvimento: "Escolha a frase/texto e sobreponha ao vídeo, ajustando pra garantir legibilidade.",
      final: "Sem estrutura obrigatória — formato é deliberadamente simples."
    },
    exemplos: [
      { texto: "Referência de Trend com Texto", url: "https://www.instagram.com/p/DYzst2jRxya/" },
      "Take do dia a dia da loja com uma frase que já performou bem em outro formato"
    ],
    errosAEvitar: [
      "Escolher um take que não tem nada a ver com a frase",
      "Texto ilegível por causa do fundo do vídeo",
      "Exagerar na quantidade de texto na tela"
    ],
    exercicio: "Pegue um take do dia a dia da loja e adicione uma frase que já performou bem em outro formato."
  },
  {
    slug: "conversa",
    nome: "Conversa",
    resumo: "Simula uma conversa real: alguém pergunta com o celular na altura do rosto, você responde.",
    aplicavelEm: ["organico", "anuncio"],
    oQueE: "Simula uma conversa real entre duas pessoas. Uma segura o celular na altura do rosto e pergunta; você responde naturalmente.",
    porQueFunciona: "Cria a sensação de que quem assiste está participando da conversa — naturalidade é a palavra-chave, incluindo sotaque e jeito de falar.",
    estrutura: {
      inicio: "Título resumindo o assunto, nos primeiros segundos.",
      desenvolvimento: "Pergunta → resposta → nova pergunta → nova resposta, podendo intercalar textos/imagens/vídeos de apoio.",
      final: "Sem estrutura obrigatória — a conversa se encerra naturalmente com o tema."
    },
    ambiente: "Recomendado sair do comum: no meio da loja entre as vitrines, na rua em frente, ou em algum momento cotidiano do trabalho.",
    comoGravar: "Câmera na altura do rosto; você responde olhando pra quem pergunta, mantendo naturalidade.",
    exemplos: [
      { texto: "Referência de Conversa", url: "https://www.instagram.com/p/DZDGJGXBRJ3/" },
      "Vendedora respondendo, em tom de conversa, qual fragrância dura mais no calor",
      "Atendente explicando, num bate-papo natural, como saber o tamanho certo de roupa infantil"
    ],
    errosAEvitar: [
      "Fala artificial",
      "Virar aula engessada",
      "Ignorar a naturalidade",
      "Conversa longa sem estímulo visual de apoio",
      "Esquecer o título",
      "Não ilustrar quando ajudaria a explicar"
    ],
    exercicio: "Grave uma conversa de 60s com alguém da equipe respondendo uma pergunta comum de cliente sobre um produto da Renata Co."
  },
  {
    slug: "lista",
    nome: "Lista",
    resumo: "Organiza o conteúdo em ranking — Top 3, Top 5, Top 10.",
    aplicavelEm: ["organico", "anuncio"],
    oQueE: "Organiza o conteúdo em uma sequência ou ranking (Top 3, Top 5, Top 10...), cada item com uma posição.",
    porQueFunciona: "Conteúdo 'cru' engaja menos. Em formato de ranking, gera curiosidade ('qual será o primeiro?') e opinião sobre a posição de cada item.",
    estrutura: {
      inicio: "Contagem regressiva (10 → 1) ou classificação individual item a item ('esse fica em quinto').",
      desenvolvimento: "Grava item por item, com cortes — não precisa decorar a lista inteira, ajusta tudo na edição.",
      final: "Fecha ao chegar na posição 1 ou último item classificado."
    },
    comoGravar: "Deixe espaço na parte superior (título) e lateral (números) da tela pra não cobrir a pessoa na edição. Prefira fundo neutro — excesso de informação atrás disputa atenção.",
    comoEditar: "CapCut: importar vídeo → título → números → imagens dos itens → cortes entre itens.",
    exemplos: [
      { texto: "Referência de Lista", url: "https://www.instagram.com/p/DYngPO7Km4u/" },
      "Top 5 presentes pra quem ama perfume",
      "Ranking de peças de joia que nunca saem de moda",
      "Top 3 erros na hora de comprar roupa infantil"
    ],
    errosAEvitar: [
      "Não deixar espaço pra título/números",
      "Fundo poluído",
      "Achar que precisa decorar tudo",
      "Faltar cortes entre itens",
      "Elementos visuais desorganizados"
    ],
    exercicio: "Grave um “Top 5” de motivos pra experimentar um produto específico da Renata Co."
  }
];

const ESTRATEGIA_CONCEITOS = [
  { slug: "gancho", nome: "Gancho", status: "pendente",
    resumo: "Camada estratégica que atua principalmente na capacidade de atrair visualizações — diferente do restante do conteúdo, mais ligado ao engajamento." },
  { slug: "emocao", nome: "Emoção", status: "pendente",
    resumo: "Recurso citado como parte dos estímulos que conduzem a atenção do espectador." },
  { slug: "quebra-de-padrao", nome: "Quebra de padrão", status: "pendente",
    resumo: "Recurso citado como parte do arsenal de atenção inicial." },
  { slug: "questionamento-polemica-promessa", nome: "Questionamento / Polêmica / Promessa", status: "pendente",
    resumo: "Recursos citados como parte do arsenal de gancho." },
  { slug: "estimulo-visual", nome: "Estímulo visual", status: "pendente",
    resumo: "Recurso de atenção que se conecta com os elementos visuais já descritos em cada Formato." },
  { slug: "estimulo-auditivo", nome: "Estímulo auditivo", status: "pendente",
    resumo: "Recurso de atenção ligado ao áudio do conteúdo." }
];

const ANGULOS = [
  { slug: "contrario", nome: "Contrário",
    objetivo: "Quebrar o senso comum que o prospect já tem, gerando curiosidade.",
    exemplo: "Afirma que “a maioria nunca fala” algo, e revela a informação que contraria o senso comum." },
  { slug: "ideia-paradoxal", nome: "Ideia Paradoxal",
    objetivo: "Pegar uma ideia que o prospect já tem e trazê-la para o hook, comparando com a realidade dele.",
    exemplo: "“Como [grupo admirado] consegue [resultado desejado]... (e você não)”." },
  { slug: "pop-quiz", nome: "Pop Quiz",
    objetivo: "Formato de quiz que usa o ângulo Contrário na resposta, quebrando uma crença comum.",
    exemplo: "Pergunta de múltipla escolha cuja resposta certa contraria o senso comum." },
  { slug: "curiosidade", nome: "Curiosidade",
    objetivo: "Pegar algo do cotidiano da pessoa e apontar como “novidade” — nova função ou novo risco.",
    exemplo: "“Essa coisa que você [ação cotidiana] está [efeito inesperado]”." },
  { slug: "conspiracao", nome: "Conspiração",
    objetivo: "Reivindicar uma narrativa de “nós contra eles”, gerando indignação/engajamento.",
    exemplo: "Alega que alguém foi prejudicado por descobrir algo que ameaça um interesse estabelecido.",
    atencao: "Ângulo sensível — usar com cautela e dentro dos limites éticos/legais de publicidade; nunca de forma enganosa." },
  { slug: "teaser-do-mecanismo", nome: "Teaser do Mecanismo",
    objetivo: "Revelar parcialmente o “mecanismo único” do produto/solução, junto de um benefício forte.",
    exemplo: "“[Nome do mecanismo] pode [benefício forte] se [condição de uso]”." },
  { slug: "truque", nome: "Truque",
    objetivo: "Usar a palavra “truque” (facilidade + mistério) como solução pra uma dor comum ou desejo.",
    exemplo: "“O truque de [elemento simples] resolve [dor], sem precisar [sacrifício que a pessoa evita]”." },
  { slug: "receita-estranha", nome: "Receita Estranha",
    objetivo: "Gerar curiosidade através de uma combinação/“receita” pouco usual.",
    exemplo: "“Essa combinação estranha de [elemento] faz [benefício]”." },
  { slug: "nova-descoberta", nome: "Nova Descoberta",
    objetivo: "Usar autoridade/credibilidade de uma fonte maior pra anunciar uma “nova descoberta”, gerando atenção e esperança.",
    exemplo: "“Mensagem urgente para quem [situação do público]. Essa descoberta pode [benefício de alto impacto]”." },
  { slug: "historia", nome: "História",
    objetivo: "Storytelling com um “punch emocional” logo no início.",
    exemplo: "“Riram de mim quando eu disse que [resultado alcançado]...”." },
  { slug: "problema-solucao", nome: "Problema/Solução",
    objetivo: "Nomear um problema comum e emendar direto na solução.",
    exemplo: "“[Problema comum]... [Nome da solução] resolve [como]”." }
];

// ---------------------------------------------------------------------------
// ÁREA CRIAR — dados de apoio (gerador de prompt, kanban, métricas)
// ---------------------------------------------------------------------------

const TIPOS_SAIDA = [
  { id: "roteiro", nome: "Roteiro completo", emoji: "🎬",
    desc: "Roteiro cena a cena, pronto pra gravar." },
  { id: "gancho", nome: "Só o gancho/abertura", emoji: "⚡",
    desc: "Só os primeiros segundos — a parte que decide se a pessoa continua assistindo." },
  { id: "legenda", nome: "Legenda para o post", emoji: "📝",
    desc: "Texto de apoio pra publicar junto do vídeo/imagem." }
];

const METRICAS_INFO = {
  hook: {
    nome: "Hook Rate",
    formula: "views nos 3s / impressões",
    descricao: "Mede se os primeiros segundos estão prendendo atenção. Vale pra orgânico e anúncio.",
    meta: "acima de 50%",
    contexto: ["organico", "anuncio"]
  },
  retencao: {
    nome: "Retenção média",
    formula: "tempo assistido / duração total",
    descricao: "Mede se o vídeo inteiro está entregando, não só o gancho.",
    meta: "acima de 40%",
    contexto: ["organico", "anuncio"]
  },
  roas: {
    nome: "ROAS",
    formula: "receita gerada / valor investido",
    descricao: "Só faz sentido em anúncio — mede retorno direto do investimento.",
    meta: "acima de 2x",
    contexto: ["anuncio"]
  }
};

const TIPOS_TESTE = {
  horizontal: {
    nome: "Teste horizontal",
    uso: "Escala",
    descricao: "Vários criativos diferentes testando o mesmo formato/ângulo, pra achar qual combinação performa melhor.",
    elementos: ["Mesmo formato, ângulos diferentes", "Mesmo ângulo, formatos diferentes", "Públicos diferentes"]
  },
  vertical: {
    nome: "Teste vertical",
    uso: "Vida útil",
    descricao: "Pega um criativo que já validou e testa variações pequenas (só o gancho, só a chamada) pra estender a vida útil dele.",
    elementos: ["Trocar só o gancho", "Trocar só a chamada final", "Trocar só o título/texto na tela"]
  }
};

const KANBAN_COLUNAS = [
  { id: "ideia", label: "Ideia", cor: "#ac9d82" },
  { id: "produzindo", label: "Produzindo", cor: "#cdb15f" },
  { id: "publicado", label: "Publicado", cor: "#3b82f6" },
  { id: "validado", label: "Validado", cor: "#22c55e" }
];

function gerarPrompt({ formato, angulo, tipo, contexto, tema, nicho }) {
  const linhas = [];
  linhas.push(`Você é redator(a) de conteúdo da Renata Co. Gere ${tipo ? tipo.nome.toLowerCase() : "o conteúdo"} abaixo, seguindo à risca a estrutura do formato indicado.`);
  linhas.push("");
  linhas.push(`NICHO: ${nicho ? nicho.nome : "Geral / vitrine"}`);
  linhas.push(`TEMA: ${tema || "[descreva o produto/tema aqui]"}`);
  linhas.push(`CONTEXTO: ${contexto === "anuncio" ? "Anúncio pago" : "Conteúdo orgânico"}`);
  linhas.push("");
  linhas.push(`FORMATO: ${formato.nome}`);
  linhas.push(`O que é: ${formato.oQueE}`);
  linhas.push(`Por que funciona: ${formato.porQueFunciona}`);
  linhas.push(`Estrutura — início: ${formato.estrutura.inicio}`);
  linhas.push(`Estrutura — desenvolvimento: ${formato.estrutura.desenvolvimento}`);
  if (formato.errosAEvitar?.length) {
    linhas.push(`Erros a evitar: ${formato.errosAEvitar.join("; ")}`);
  }

  if (contexto === "anuncio" && angulo) {
    linhas.push("");
    linhas.push(`ÂNGULO DE COPY: ${angulo.nome}`);
    linhas.push(`Objetivo do ângulo: ${angulo.objetivo}`);
    linhas.push(`Exemplo de referência: ${angulo.exemplo}`);
  }

  linhas.push("");
  linhas.push(`SAÍDA ESPERADA: ${tipo ? tipo.desc : "conteúdo completo, pronto pra gravar/publicar"}`);
  linhas.push("Escreva no tom de voz da Renata Co. — elegante, próximo, sem parecer script engessado.");

  return linhas.join("\n");
}

// ---------------------------------------------------------------------------
// Kanban de criativos — persistência local (localStorage)
// ---------------------------------------------------------------------------

function kanbanListar() {
  try { return JSON.parse(localStorage.getItem("renata_kanban_cards") || "[]"); }
  catch { return []; }
}

function kanbanSalvar(cards) {
  localStorage.setItem("renata_kanban_cards", JSON.stringify(cards));
}

function kanbanAdicionar({ nome, formatoSlug, contexto }) {
  const cards = kanbanListar();
  cards.push({
    id: Date.now(),
    nome,
    formatoSlug,
    contexto,
    coluna: "ideia",
    criadoEm: new Date().toISOString()
  });
  kanbanSalvar(cards);
  return cards;
}

function kanbanMover(id, novaColuna) {
  const cards = kanbanListar().map(c => c.id === id ? { ...c, coluna: novaColuna } : c);
  kanbanSalvar(cards);
  return cards;
}

function kanbanExcluir(id) {
  const cards = kanbanListar().filter(c => c.id !== id);
  kanbanSalvar(cards);
  return cards;
}

// ---------------------------------------------------------------------------
// Exemplos extras por formato — adicionados pela equipe, persistência local
// ---------------------------------------------------------------------------

function exemplosExtrasListar(formatoSlug) {
  try { return JSON.parse(localStorage.getItem("renata_exemplos_" + formatoSlug) || "[]"); }
  catch { return []; }
}

function exemplosExtrasAdicionar(formatoSlug, { texto, url }) {
  const lista = exemplosExtrasListar(formatoSlug);
  lista.push({ id: Date.now(), texto: texto || "", url: url || "" });
  localStorage.setItem("renata_exemplos_" + formatoSlug, JSON.stringify(lista));
  return lista;
}

function exemplosExtrasExcluir(formatoSlug, id) {
  const lista = exemplosExtrasListar(formatoSlug).filter(e => e.id !== id);
  localStorage.setItem("renata_exemplos_" + formatoSlug, JSON.stringify(lista));
  return lista;
}
