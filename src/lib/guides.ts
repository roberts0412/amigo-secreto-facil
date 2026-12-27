import { EXTRA_GUIDES } from "./guides-extra";

/**
 * Guias (artigos) do site: conteúdo editorial original para quem está
 * organizando a brincadeira. Cada guia responde uma dúvida real, com texto
 * próprio — não é variação de palavra-chave das páginas de SEO.
 * Regras: título ≤ 60 caracteres, descrição 110–160, slug em kebab-case.
 */

/** Print do site ou infográfico próprio, em public/guias. */
export interface GuideImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  image?: GuideImage;
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  h1: string;
  /** Resumo curto mostrado na lista de guias. */
  summary: string;
  intro: string;
  /** Data da publicação/última revisão (AAAA-MM-DD). */
  updated: string;
  emoji: string;
  sections: GuideSection[];
}

export const GUIDES_HUB = {
  path: "/guias",
  title: "Guias de amigo secreto: dicas, regras e brincadeiras",
  description:
    "Guias práticos para organizar amigo secreto, amigo oculto e amigo da onça: regras, ideias de revelação, dicas para firma, família e grupos à distância.",
  h1: "Guias para organizar o seu amigo secreto",
};

export const GUIDES: readonly Guide[] = [
  ...EXTRA_GUIDES,
  {
    slug: "como-organizar-amigo-secreto",
    title: "Como organizar amigo secreto: passo a passo completo",
    description:
      "Do convite ao dia da troca: um passo a passo para organizar amigo secreto sem estresse, com data, valor, regras, sorteio e lembretes para o grupo.",
    h1: "Como organizar um amigo secreto, do convite à troca",
    summary: "O roteiro completo para quem ficou com a missão de organizar a brincadeira.",
    intro:
      "Todo grupo tem aquela pessoa que acaba organizando o amigo secreto. Se este ano é você, calma: dá para fazer tudo em poucos passos e sem virar o chato do grupo cobrando todo mundo. Este guia junta o que costuma dar certo (e o que costuma dar errado) em cada etapa.",
    updated: "2026-11-25",
    emoji: "🗓️",
    sections: [
      {
        heading: "1. Defina a data da troca antes de tudo",
        paragraphs: [
          "A data é o que mais muda a quantidade de gente que participa. Antes de abrir o convite, pergunte rapidamente no grupo quais dias funcionam. Em dezembro a agenda lota rápido: confraternização da firma, festa da escola, viagem de fim de ano.",
          "Uma regra simples: marque a troca com pelo menos duas semanas de antecedência e faça o sorteio logo depois de fechar a lista. Assim cada pessoa tem tempo de pensar no presente sem correria e sem comprar qualquer coisa na véspera.",
        ],
      },
      {
        heading: "2. Combine o valor do presente",
        paragraphs: [
          "Valor combinado evita a situação desconfortável de alguém dar um presente caro e receber uma lembrancinha. O ideal é escolher uma faixa que caiba no bolso de todo mundo do grupo, e não só da maioria.",
          "Alguns grupos preferem um valor exato (por exemplo, R$ 50); outros, um teto (até R$ 50). O teto costuma funcionar melhor, porque dá liberdade para quem encontrou algo legal por menos.",
        ],
        bullets: [
          "Grupos de trabalho: de R$ 30 a R$ 80 costuma agradar a todos",
          "Família: depende muito, mas vale perguntar antes em vez de supor",
          "Escola e turma de amigos mais jovens: até R$ 30 ou até R$ 50",
          "Amigo da onça: valor baixo, porque a graça está na criatividade",
        ],
      },
      {
        heading: "3. Monte a lista de participantes",
        paragraphs: [
          "Mande o convite com um prazo para confirmar (“quem topa responde até sexta”). Prazo claro evita aquela pessoa que só decide participar depois do sorteio feito.",
          "Se você usa um sorteador online, cada pessoa entra pelo link com o próprio nome, então você não precisa ficar digitando a lista nem corrigindo nome errado.",
        ],
      },
      {
        heading: "4. Pense nas exceções antes do sorteio",
        paragraphs: [
          "Casais que já vão se presentear, irmãos que moram juntos, pais e filhos pequenos: muitos grupos preferem que essas pessoas não se tirem. Decida isso antes de sortear. Mudar a regra depois que alguém já viu o resultado obriga a refazer tudo.",
        ],
      },
      {
        heading: "5. Faça o sorteio",
        paragraphs: [
          "No papelzinho, sempre aparece alguém que tirou o próprio nome, e aí é preciso juntar todo mundo de novo. Com o sorteio online, o sistema garante que ninguém tira a si mesmo e respeita as exceções que você cadastrou.",
          "O ponto mais importante é que cada pessoa veja só o próprio resultado. Se o organizador também participa, é melhor que nem ele consiga ver os pares, para que a brincadeira seja justa para todos.",
        ],
        image: { src: "/guias/painel.webp", width: 780, height: 1266, alt: "Painel do organizador com cinco participantes confirmados e o botão Realizar sorteio", caption: "O painel mostra quem confirmou e avisa se está tudo pronto para sortear." },
      },
      {
        heading: "6. Incentive a lista de desejos",
        paragraphs: [
          "A lista de desejos é o que separa um presente certeiro de um presente que vai para o fundo do armário. Não precisa ser uma lista de compras: duas ou três ideias, com tamanho ou cor quando fizer diferença, já ajudam muito.",
          "Quem prefere surpresa pode deixar em branco. Nesse caso, uma pergunta anônima (“você prefere algo útil ou algo divertido?”) costuma resolver.",
        ],
      },
      {
        heading: "7. Lembre o grupo perto da data",
        paragraphs: [
          "Uma semana antes, mande um lembrete com data, horário, local e valor. Na véspera, outro mais curto. Parece exagero, mas quase sempre tem alguém que esqueceu de comprar o presente.",
        ],
      },
      {
        heading: "8. No dia: deixe a revelação divertida",
        paragraphs: [
          "A revelação é o momento mais esperado. Em vez de simplesmente entregar o presente, cada pessoa pode descrever quem tirou sem dizer o nome, e o grupo tenta adivinhar. Temos um guia só com ideias de brincadeiras para esse momento.",
        ],
      },
      {
        heading: "Um cronograma que funciona",
        paragraphs: [
          "Se você gosta de ter tudo no papel, este é um roteiro de três semanas que costuma dar certo para grupos de qualquer tamanho. Dá para apertar em dez dias, mas menos que isso começa a gerar presente comprado na correria.",
        ],
        bullets: [
          "Três semanas antes: pergunte no grupo data, valor e quem participa",
          "Duas semanas e meia antes: mande o link de convite com prazo para confirmar",
          "Duas semanas antes: feche a lista, cadastre as exceções e faça o sorteio",
          "Uma semana antes: lembre todo mundo de preencher a lista de desejos",
          "Dois dias antes: confirme local, horário e quem vai chegar atrasado",
        ],
      },
      {
        heading: "Quando o grupo é grande",
        paragraphs: [
          "A partir de umas 20 pessoas, a revelação um por um pode passar de uma hora. Nesses casos, vale dividir: uma rodada antes do almoço e outra depois, ou separar por mesas. Outra saída é encurtar a descrição de cada pessoa para três pistas, no máximo.",
          "Em grupos grandes também é comum alguém desistir depois do sorteio. Combine desde o começo o que acontece nesse caso, por exemplo, quem desistir avisa o organizador, que refaz o sorteio se ainda houver tempo, ou alguém se oferece para cobrir o presente.",
        ],
      },
      {
        heading: "O que fazer quando alguém não confirma",
        paragraphs: [
          "Sempre tem quem visualiza o convite e some. Em vez de cobrar no grupo, mande uma mensagem individual curta, lembrando o prazo. Se a pessoa não responder até a data combinada, siga sem ela: esperar uma pessoa atrasa o grupo inteiro e aumenta a chance de outras desistirem.",
        ],
      },
    ],
  },
  {
    slug: "regras-do-amigo-secreto",
    title: "Regras do amigo secreto: o que combinar com o grupo",
    description:
      "As regras do amigo secreto que evitam confusão: valor, prazo, quem pode tirar quem, o que fazer se alguém desistir e como funciona a revelação na festa.",
    h1: "Regras do amigo secreto que todo grupo deveria combinar",
    summary: "Valor, prazos, desistências e revelação: as regras que evitam briga no fim do ano.",
    intro:
      "Amigo secreto parece simples até alguém perguntar “mas pode dar dinheiro?” ou “e se eu tirar meu marido?”. A maioria das confusões acontece porque cada pessoa imaginou uma regra diferente. Aqui estão as regras mais comuns e o que vale combinar antes do sorteio.",
    updated: "2026-11-25",
    emoji: "📋",
    sections: [
      {
        heading: "A regra básica",
        paragraphs: [
          "Cada participante tira o nome de outra pessoa do grupo e compra um presente para ela. Ninguém pode tirar a si mesmo, todo mundo tira exatamente uma pessoa e todo mundo é tirado exatamente uma vez. Até o dia da troca, ninguém conta quem tirou.",
        ],
      },
      {
        heading: "Valor do presente",
        paragraphs: [
          "Combine um teto e leve a regra a sério. Passar muito do valor deixa quem seguiu a regra sem graça; ficar muito abaixo parece descaso. Se alguém não pode gastar o valor combinado, o melhor é ajustar o valor do grupo inteiro, e não abrir exceção individual.",
        ],
      },
      {
        heading: "Pode dar dinheiro ou vale-presente?",
        paragraphs: [
          "Depende do grupo, então combine. Vale-presente é prático e evita erro de tamanho, mas tira um pouco da graça. Dinheiro em espécie costuma ser mal visto na maioria dos grupos. Uma saída que funciona é permitir vale-presente apenas quando a pessoa sorteada pedir na lista de desejos.",
        ],
      },
      {
        heading: "Quem não pode tirar quem",
        paragraphs: [
          "Casais e pessoas que moram juntas costumam ser exceção, porque já vão trocar presentes de qualquer forma. Em grupos de família, também é comum separar pais e filhos pequenos. O importante é decidir antes: as exceções precisam entrar no sorteio, não ser resolvidas trocando papelzinho escondido depois.",
        ],
        image: { src: "/guias/exclusoes.webp", width: 780, height: 1139, alt: "Tela de exclusões com a regra de que Bruno não pode tirar Carla e Carla não pode tirar Bruno", caption: "Exemplo de regra para um casal, nos dois sentidos." },
      },
      {
        heading: "E se alguém desistir depois do sorteio?",
        paragraphs: [
          "É a situação mais chata, porque quebra a corrente: a pessoa que desistiu deixa alguém sem presente. Existem duas saídas justas:",
        ],
        bullets: [
          "Refazer o sorteio inteiro sem a pessoa, se ainda houver tempo",
          "Quem desistiu continua comprando o presente que devia, mesmo sem participar da festa",
          "Em último caso, o organizador cobre o presente que ficou faltando",
        ],
      },
      {
        heading: "Segredo é segredo",
        paragraphs: [
          "Contar quem tirou estraga a brincadeira para os outros. Se alguém precisar de ajuda para escolher o presente, o caminho é perguntar de forma anônima para a pessoa sorteada ou pedir dica a alguém de fora do grupo.",
        ],
      },
      {
        heading: "Como é a revelação",
        paragraphs: [
          "O formato mais comum é em roda: a primeira pessoa descreve quem tirou, o grupo adivinha, ela entrega o presente, e quem recebeu continua descrevendo quem tirou. Combine também quem começa. Muitos grupos deixam o organizador abrir a roda.",
        ],
      },
      {
        heading: "Um modelo de mensagem com as regras",
        paragraphs: [
          "Copie e adapte para o grupo do WhatsApp: “Amigo secreto da turma! Troca dia 20/12, às 19h, na casa da Ana. Valor até R$ 50. Quem tirou o par não conta pra ninguém. Casais não se tiram. Coloquem a lista de desejos até dia 10. Quem desistir depois do sorteio compra o presente mesmo assim 😄”.",
        ],
      },
      {
        heading: "Variações de regra que deixam a troca mais divertida",
        paragraphs: [
          "Depois de alguns anos fazendo do mesmo jeito, muitos grupos começam a mudar uma ou outra regra. Algumas variações simples que funcionam bem:",
        ],
        bullets: [
          "Presente com tema: todo mundo dá algo de uma categoria, como livro, planta ou algo feito à mão",
          "Presente com letra: o presente começa com a inicial do nome de quem vai receber",
          "Dois presentes: um de verdade e um engraçado, no estilo amigo da onça",
          "Sem lista de desejos: só vale observar a pessoa e acertar pelo que você sabe dela",
        ],
      },
      {
        heading: "Quando a regra precisa ser flexível",
        paragraphs: [
          "Regra boa é a que cabe no grupo. Se alguém está apertado de dinheiro naquele ano, vale aceitar um presente feito à mão sem fazer disso um assunto. Se uma criança tirou um adulto, um desenho ou uma carta podem valer tanto quanto o presente comprado.",
          "O que não deve ser flexível é o segredo e o respeito: ninguém conta quem tirou antes da hora, e ninguém faz piada com o presente que recebeu na frente de quem deu.",
        ],
      },
    ],
  },
  {
    slug: "amigo-secreto-na-empresa",
    title: "Amigo secreto na empresa: como organizar na firma",
    description:
      "Como organizar o amigo secreto da empresa: convite pronto para copiar, valor justo, equipe remota, presentes neutros e o que fazer ao tirar o chefe.",
    h1: "Amigo secreto na empresa: como organizar sem saia justa",
    summary: "Convite pronto, valor justo, equipe remota e o que fazer quando você tira o chefe.",
    intro:
      "O amigo secreto da firma tem desafios próprios: gente de áreas diferentes que mal se conhece, salários diferentes, colegas em home office e aquela preocupação de não dar um presente constrangedor. Este guia é para quem ficou com a missão de organizar, com as mensagens prontas e as decisões que é melhor tomar antes do convite.",
    updated: "2026-12-27",
    emoji: "💼",
    sections: [
      {
        heading: "Antes do convite: três decisões",
        paragraphs: [
          "Resolver estas três coisas primeiro evita que o grupo da firma vire uma assembleia:",
        ],
        bullets: [
          "Quem participa: só a equipe, o andar ou a empresa toda? Acima de umas 25 pessoas, é melhor dividir por área, senão a revelação não cabe no horário",
          "Se vai ser no expediente: combine com a liderança antes de divulgar e reserve a sala ou a copa",
          "Quem ajuda você: uma segunda pessoa cobre suas férias, sua folga e o dia em que tudo acontece ao mesmo tempo",
        ],
      },
      {
        heading: "Participação é opcional de verdade",
        paragraphs: [
          "Tem gente com o orçamento apertado, gente que não comemora o Natal e gente que simplesmente não gosta da brincadeira. Escreva no convite que ninguém precisa participar nem explicar o motivo, e não publique a lista de quem ficou de fora.",
          "Quem não entra no sorteio continua convidado para o lanche. Esse detalhe faz diferença: a pessoa recusa a troca de presentes, não o convívio com o time.",
        ],
      },
      {
        heading: "Um convite pronto para copiar",
        paragraphs: [
          "“Oi, pessoal! Vamos fazer o amigo secreto do time. O valor é até R$ 40 e a troca vai ser no dia 17, às 15h, na copa. Quem quiser participar entra pelo link até sexta, dia 5. É opcional, e quem não entrar está convidado para o lanche do mesmo jeito. Qualquer dúvida, me chama no privado.”",
          "Repare que a mensagem já responde valor, data, horário, local e prazo. Se faltar um desses, alguém vai perguntar no grupo, e a conversa se perde no meio das mensagens de trabalho.",
        ],
        image: { src: "/guias/entrar.webp", width: 780, height: 1639, alt: "Tela de convite com data, local, valor e o campo para entrar com o nome", caption: "O que o colega vê ao abrir o link: data, local e valor já aparecem." },
      },
      {
        heading: "Como chegar a um valor justo",
        paragraphs: [
          "O valor precisa caber no bolso de quem ganha menos, não na média. Estagiários e aprendizes raramente vão reclamar em público de um valor alto; eles só deixam de participar. Se você tem dúvida entre dois valores, escolha o menor.",
          "Para equipes com muita diferença de salário, o amigo chocolate é uma boa saída: o presente é parecido para todo mundo e ninguém compara preço. Outra opção é a empresa bancar o lanche, para que o presente seja o único gasto de cada um.",
        ],
      },
      {
        heading: "Tirei o chefe. E agora?",
        paragraphs: [
          "Trate como trataria qualquer colega: mesmo valor, mesmo cuidado. Passar do teto para impressionar chama atenção do jeito errado e deixa o resto do time desconfortável. Um presente ligado a algo que a pessoa comenta no dia a dia, como café, corrida ou um time, resolve bem.",
          "Se você é a liderança e tirou alguém da equipe, evite presentes que pareçam recado: livro sobre produtividade, agenda para quem se atrasa, curso de organização. Mesmo sem intenção, a pessoa pode ler como crítica.",
        ],
      },
      {
        heading: "Colegas em home office ou em outras cidades",
        paragraphs: [
          "No sorteio online, cada um entra pelo link quando puder, sem precisar ir ao escritório. O que exige planejamento é a entrega:",
        ],
        bullets: [
          "Faça o sorteio umas quatro semanas antes, porque as entregas atrasam em dezembro",
          "Peça que cada pessoa remota coloque na lista de desejos um endereço de entrega ou diga onde prefere receber; só quem a tirou vê a lista",
          "Combine se o frete está dentro ou fora do valor",
          "Na revelação, deixe uma pessoa responsável pela câmera e chame os remotos no começo da roda, antes que a chamada fique cansativa",
        ],
      },
      {
        heading: "Presentes seguros para quem você mal conhece",
        paragraphs: [
          "Útil e neutro quase sempre funciona. Algumas ideias, separadas pelo que dá para observar no trabalho:",
        ],
        bullets: [
          "Vive com a caneca na mão: café especial, chá ou caneca térmica",
          "Mesa cheia de coisas: organizador, suporte de celular ou luminária pequena",
          "Traz marmita: bolsa térmica ou jogo de talheres com estojo",
          "Tem planta na mesa: uma suculenta ou um vaso bonito",
          "Você não sabe nada: chocolate com um cartão escrito à mão",
        ],
      },
      {
        heading: "O que deixar de fora",
        paragraphs: [
          "Bebida alcoólica, roupa íntima, perfume, remédio ou produto para emagrecer e qualquer piada com aparência, idade, religião ou política. O problema nem sempre é o presente em si, é ele ser aberto na frente de vinte colegas. Se você precisaria explicar que era brincadeira, escolha outro.",
        ],
      },
      {
        heading: "Roteiro para uma troca de uma hora",
        paragraphs: [
          "Fim de expediente esvazia rápido, porque tem gente que busca filho ou pega condução longe. Prefira o meio da tarde ou o fim do almoço. Para um grupo de até 20 pessoas, este roteiro cabe em uma hora:",
        ],
        bullets: [
          "10 minutos: todo mundo chega, se serve e deixa os presentes numa mesa",
          "40 minutos: a roda, com cerca de dois minutos por pessoa",
          "10 minutos: foto do grupo e folga para os atrasos",
        ],
      },
    ],
  },
  {
    slug: "amigo-secreto-em-familia",
    title: "Amigo secreto em família: dicas para o Natal",
    description:
      "Como organizar o amigo secreto da família no Natal: crianças, avós sem celular, parentes longe, casais que não se tiram e um valor que agrade a todos.",
    h1: "Amigo secreto em família: dicas para um Natal sem confusão",
    summary: "Crianças, avós, parentes longe e casais: como fazer a troca da família funcionar.",
    intro:
      "Em família, o amigo secreto resolve um problema real: em vez de comprar presente para todo mundo, cada pessoa compra um só, mais caprichado. Mas família junta gerações, orçamentos e casas diferentes. Aqui estão as decisões que evitam aquela conversa atravessada na véspera da ceia.",
    updated: "2026-12-27",
    emoji: "🎄",
    sections: [
      {
        heading: "Quanto a família economiza",
        paragraphs: [
          "Faça a conta e mostre no grupo, porque ela convence os indecisos. Numa família de 10 pessoas em que cada um dá uma lembrança de R$ 30 para os outros nove, cada pessoa gasta R$ 270. No amigo secreto com teto de R$ 100, cada um gasta R$ 100 e recebe um presente melhor do que nove lembrancinhas.",
          "Se alguém sente falta de presentear mais gente, combine que o amigo secreto vale entre os adultos e que as crianças continuam ganhando presente de quem quiser dar.",
        ],
      },
      {
        heading: "Defina quem entra",
        paragraphs: [
          "Namorado recente, cunhado, a amiga que sempre passa o Natal junto: a regra mais simples é que quem vai estar na ceia está convidado a participar. Assim ninguém precisa decidir quem é ou não é da família.",
          "Para quem está chegando agora, avise que é opcional e conte como a brincadeira costuma ser. Entrar num amigo secreto cheio de piada interna sem contexto pode ser desconfortável.",
        ],
      },
      {
        heading: "Crianças: junto ou separado?",
        paragraphs: [
          "Depende da idade e de quantas são. Como ponto de partida:",
        ],
        bullets: [
          "Três crianças ou mais: faça dois grupos, um só delas e outro dos adultos. Cada sorteio precisa de pelo menos três pessoas",
          "Uma ou duas crianças: elas entram no sorteio dos adultos, com a lista de desejos montada pelos pais",
          "Até uns 5 anos: a criança não guarda segredo, então conte quem ela tirou só perto do dia",
          "Adolescentes: deixe escolherem em qual grupo querem ficar",
        ],
      },
      {
        heading: "Avós e quem não usa celular",
        paragraphs: [
          "Escolha um ajudante para cada pessoa, de preferência alguém que não more com ela e saiba guardar segredo. O ajudante abre o convite, cadastra o nome, anota o PIN de acesso num papel e, depois do sorteio, mostra o resultado em particular.",
          "Aproveite para montar a lista de desejos junto. Pergunte o que está faltando ou o que está velho em casa, em vez de “o que você quer ganhar?”. A segunda pergunta quase sempre recebe a mesma resposta: “não precisa de nada”.",
        ],
      },
      {
        heading: "Casais e quem mora na mesma casa",
        paragraphs: [
          "Casal normalmente já troca presente entre si, então vale cadastrar a regra de que um não tira o outro. Faça isso antes do sorteio e nos dois sentidos.",
          "Cuidado para não exagerar nas restrições. Numa família pequena, se ninguém pode tirar quem mora junto, irmão nem cunhado, sobram poucas combinações e fica fácil adivinhar os pares, ou o sorteio nem fecha. Com menos de oito pessoas, limite as regras aos casais.",
        ],
        image: { src: "/guias/exclusoes.webp", width: 780, height: 1139, alt: "Tela de exclusões com a regra de que Bruno não pode tirar Carla e Carla não pode tirar Bruno", caption: "A opção “Nos dois sentidos” cuida do casal inteiro de uma vez." },
      },
      {
        heading: "Parentes que moram longe",
        paragraphs: [
          "Quem não vai à ceia pode participar de três jeitos: enviar o presente pelo correio, comprar numa loja que entregue direto no endereço da pessoa ou mandar por um parente que vai viajar. Combine que tudo chegue até dia 20, porque depois disso qualquer atraso cai no feriado.",
          "Na hora da troca, ligue por vídeo e deixe a pessoa de longe ser uma das primeiras. Assim ela não fica esperando a roda inteira do outro lado da tela.",
        ],
      },
      {
        heading: "Como falar de dinheiro sem constranger",
        paragraphs: [
          "Em família, a diferença de renda costuma ser maior do que entre amigos, e pouca gente admite no grupo que o valor está alto. Pergunte no privado para quem você imagina que está mais apertado e use a resposta como teto, sem dizer de onde veio o número.",
          "No grupo, apresente como proposta fechada: “Pensei em até R$ 60 este ano, alguém se opõe?”. É mais rápido que uma votação aberta, que costuma puxar o valor para cima.",
        ],
      },
      {
        heading: "Escolha o momento da troca",
        paragraphs: [
          "Depois da ceia parece natural, mas à meia-noite as crianças já dormiram e parte do pessoal quer ir embora. Trocar antes de servir a comida, por volta das 21h, costuma juntar mais gente. No almoço do dia 25, faça a roda antes da sobremesa.",
        ],
      },
      {
        heading: "Uma ideia para virar tradição",
        paragraphs: [
          "Peça que cada pessoa, ao descrever quem tirou, conte uma lembrança com ela. Alguém grava em vídeo e manda no grupo depois. Com os anos, a gravação vale mais do que os presentes, principalmente as histórias contadas pelos mais velhos.",
        ],
      },
    ],
  },
  {
    slug: "amigo-secreto-a-distancia",
    title: "Amigo secreto à distância: como fazer online",
    description:
      "Como fazer amigo secreto à distância com amigos ou família em outras cidades: sorteio online, envio do presente, prazos de entrega e revelação por vídeo.",
    h1: "Amigo secreto à distância: como fazer com o grupo longe",
    summary: "Sorteio online, cronograma de envio, embalagem e roteiro da revelação por vídeo.",
    intro:
      "Amigos espalhados pelo país, família dividida entre cidades, equipe remota: dá para manter o amigo secreto. A diferença é que o presente precisa viajar, e é aí que quase tudo dá errado. Este guia cuida do que muda à distância: endereço, prazo, frete e a chamada de vídeo.",
    updated: "2026-12-27",
    emoji: "📦",
    sections: [
      {
        heading: "O cronograma, de trás para frente",
        paragraphs: [
          "Comece pela data da chamada e volte. Para uma revelação no dia 20 de dezembro, por exemplo, o presente precisa estar na casa da pessoa uns dias antes, e o sorteio tem que sair ainda em novembro.",
        ],
        image: { src: "/guias/distancia.webp", width: 840, height: 1604, alt: "Linha do tempo do amigo secreto à distância, do convite cinco semanas antes até a chamada de vídeo", caption: "Um cronograma com folga para os atrasos de dezembro." },
      },
      {
        heading: "O sorteio, sem ninguém junto",
        paragraphs: [
          "Mande o link do grupo e dê alguns dias para todo mundo entrar. Ninguém precisa estar online na mesma hora: quem está em outro fuso confirma quando acordar. Depois do sorteio, cada um vê só quem tirou, no próprio celular.",
        ],
        image: { src: "/guias/revelado.webp", width: 780, height: 737, alt: "Tela do Amigo Secreto Fácil mostrando para um participante que ele tirou Elisa", caption: "Cada pessoa vê só o próprio resultado. Os nomes são de um grupo de exemplo." },
      },
      {
        heading: "Como descobrir o endereço sem se entregar",
        paragraphs: [
          "Pedir o endereço no privado revela quem tirou quem. Pedir no grupo expõe a casa de todo mundo. Estes caminhos evitam os dois problemas:",
        ],
        bullets: [
          "Cada pessoa anota o endereço como observação na lista de desejos, que só quem a tirou consegue ver",
          "Quem tirou pergunta pela mensagem anônima do grupo",
          "O organizador recebe os endereços de todos e passa apenas o necessário, mas aí ele fica sabendo dos pares",
          "Quem não quer informar a própria casa pode indicar o trabalho ou um ponto de retirada",
        ],
      },
      {
        heading: "Loja entrega direto ou você envia?",
        paragraphs: [
          "Comprar online com entrega no endereço da pessoa é o mais prático, e muitas vezes o frete sai mais barato. O problema é a surpresa: o pacote pode chegar com o nome de quem comprou na etiqueta ou na nota. Veja se a loja tem opção de presente e, em último caso, avise a pessoa para não ler a etiqueta.",
          "Enviar você mesmo permite caprichar no embrulho e colocar um bilhete. No remetente, use o nome do grupo ou o do organizador, com um endereço real para o caso de devolução.",
        ],
      },
      {
        heading: "Frete entra no valor?",
        paragraphs: [
          "Decida antes do sorteio, porque quem tirou um vizinho gasta bem menos do que quem tirou alguém do outro lado do país. A regra mais simples é o valor valer só para o presente. Se o frete pesar, combinem um teto total, como “até R$ 80 com a entrega”.",
          "Outra saída é o presente digital: um vale-livro, um curso curto, um mês de assinatura ou uma playlist feita com carinho. Não tem frete nem atraso.",
        ],
      },
      {
        heading: "Presentes que viajam bem",
        paragraphs: ["Pense em peso, tamanho e calor:"],
        bullets: [
          "Boas escolhas: livro, camiseta, jogo de cartas, papelaria, bolsa de pano, café em pacote",
          "Só com muita proteção: caneca, porta-retrato e vela em pote de vidro",
          "Evite: chocolate, que derrete no calor de dezembro, planta e líquido, que podem vazar ou nem ser aceitos no transporte",
        ],
      },
      {
        heading: "Roteiro da revelação por vídeo",
        paragraphs: [
          "Chamada longa cansa. Com até 12 pessoas, dá para fazer em uns 45 minutos:",
        ],
        bullets: [
          "Peça uma foto do pacote fechado dois dias antes, para confirmar que todos chegaram",
          "Nos primeiros cinco minutos, teste som e câmera de todo mundo",
          "Uma pessoa conduz e chama os nomes, porque na chamada ninguém sabe de quem é a vez",
          "Cada um dá três pistas sobre quem tirou; quando o grupo acerta, a pessoa abre o presente na câmera",
          "Tire um print com todos segurando os presentes",
        ],
      },
      {
        heading: "E se um pacote não chegar?",
        paragraphs: [
          "Faça a revelação do mesmo jeito. Quem enviou mostra uma foto do presente na tela e conta por que escolheu. Quando o pacote chegar, a pessoa grava um vídeo abrindo e manda no grupo. Adiar a chamada inteira por causa de uma entrega costuma ser pior, porque reunir todo mundo de novo é difícil.",
        ],
      },
    ],
  },
  {
    slug: "brincadeiras-para-revelar-amigo-secreto",
    title: "8 brincadeiras para revelar o amigo secreto",
    description:
      "8 brincadeiras para a revelação do amigo secreto, com passo a passo, material e tempo: mímica, desenho, sim ou não, música, bilhete anônimo e mais.",
    h1: "Brincadeiras para a hora de revelar o amigo secreto",
    summary: "Oito dinâmicas com passo a passo, material necessário e tempo por pessoa.",
    intro:
      "A revelação é o ponto alto do amigo secreto. Descrever a pessoa até o grupo adivinhar funciona bem, mas dá para variar. Aqui estão oito brincadeiras, com o que você precisa, como jogar e para qual grupo cada uma serve, além de um jeito rápido de escolher.",
    updated: "2026-12-27",
    emoji: "🎉",
    sections: [
      {
        heading: "Como escolher em um minuto",
        paragraphs: ["Pense primeiro em quem vai estar na roda, depois na brincadeira:"],
        bullets: [
          "O grupo mal se conhece: perguntas de sim ou não ou charada em três pistas",
          "Tem criança: desenho ou mímica",
          "Tem gente tímida: bilhete anônimo, em que ninguém precisa improvisar",
          "Turma íntima e barulhenta: mímica, música ou pacote misterioso",
          "Mais de 20 pessoas: charada em três pistas, que é a mais rápida",
          "Por chamada de vídeo: sim ou não, música ou bilhete",
        ],
      },
      {
        heading: "1. A descrição clássica",
        paragraphs: [
          "Material: nenhum. Tempo: dois minutos por pessoa. Quem revela fala hábitos, qualidades e lembranças de quem tirou, começando pelo menos óbvio. O grupo vai chutando até acertar.",
          "Para ficar melhor, proíba três palavras antes de começar, como “legal”, “gente boa” e “amiga”. Sem elas, todo mundo precisa dizer algo de verdade sobre a pessoa.",
        ],
      },
      {
        heading: "2. Mímica",
        paragraphs: [
          "Material: nenhum. Tempo: um a dois minutos. Sem falar, a pessoa imita um hábito de quem tirou: o jeito de atender o telefone, de chegar atrasado, de torcer. Vale combinar que ninguém imita aparência, sotaque ou jeito de andar, para a graça não virar ofensa.",
        ],
      },
      {
        heading: "3. Desenho rápido",
        paragraphs: [
          "Material: papel grande e canetão. Tempo: um minuto de desenho e um de palpites. A pessoa desenha quem tirou ou algo que lembre ela, sem escrever letras nem números. Quanto pior o desenho, melhor.",
          "Guarde os desenhos: entregar cada um junto com o presente vira uma lembrança que não custa nada.",
        ],
      },
      {
        heading: "4. Perguntas de sim ou não",
        paragraphs: [
          "Material: nenhum. Tempo: dois minutos. O grupo pergunta e quem revela só responde sim ou não. São no máximo dez perguntas; se acabarem, a pessoa entrega o nome. Se o grupo travar, sugira perguntas como estas:",
        ],
        bullets: [
          "Essa pessoa já chegou atrasada este ano?",
          "Ela prefere doce a salgado?",
          "Ela está sentada do lado direito da roda?",
          "Já viajou com alguém que está aqui?",
          "Ela ia odiar aparecer num vídeo cantando?",
        ],
      },
      {
        heading: "5. A música da pessoa",
        paragraphs: [
          "Material: celular e caixinha de som. Tempo: um a dois minutos. Cada um escolhe antes uma música que lembre quem tirou e toca uns 20 segundos. O grupo dá o palpite e só depois a pessoa explica a escolha.",
          "Peça as músicas um dia antes e monte uma playlist na ordem da roda. Procurar a faixa na hora, com internet ruim, é o que mais atrasa essa brincadeira.",
        ],
      },
      {
        heading: "6. Charada em três pistas",
        paragraphs: [
          "Material: um papel para marcar os pontos. Tempo: um minuto. São três pistas, da mais difícil à mais fácil. Quem acerta na primeira ganha três pontos; na segunda, dois; na terceira, um.",
          "Um exemplo: “Já morou em três cidades.” Depois: “Não vive sem café.” Por fim: “Foi quem trouxe o bolo hoje.” No fim da roda, quem tiver mais pontos escolhe primeiro a sobremesa.",
        ],
      },
      {
        heading: "7. Bilhete anônimo",
        paragraphs: [
          "Material: papel, caneta e uma caixa. Tempo: um minuto. Antes da festa, cada um escreve um bilhete para quem tirou, sem assinar, e coloca o nome de quem vai receber do lado de fora. Uma pessoa lê em voz alta, e quem recebeu tenta adivinhar quem escreveu.",
          "Aqui a brincadeira se inverte: em vez de descobrir quem foi tirado, o grupo descobre quem tirou. Digite os bilhetes no computador se a turma reconhece a letra de todo mundo.",
        ],
      },
      {
        heading: "8. Pacote misterioso",
        paragraphs: [
          "Material: só capricho no embrulho. Tempo: dois minutos. Quem revela mostra o pacote e o grupo pode sacudir, pesar e apalpar. Pelo formato e pelo barulho, tentam descobrir para quem é e o que tem dentro. Combina muito com o amigo da onça, em que o embrulho costuma mentir.",
        ],
      },
      {
        heading: "Quanto tempo reservar",
        paragraphs: [
          "Multiplique o número de pessoas pelos minutos da brincadeira e some mais um minuto por pessoa, para abrir o presente e agradecer. Com 15 pessoas na descrição clássica, são 15 vezes três: 45 minutos. Se passar de uma hora, troque por uma dinâmica mais curta ou divida a roda em duas partes, com um intervalo para comer.",
        ],
        image: { src: "/guias/tempo.webp", width: 840, height: 876, alt: "Gráfico com a duração da revelação para 15 pessoas: 30 minutos para charada e bilhete, 45 para as demais", caption: "Estimativa para 15 pessoas." },
      },
      {
        heading: "Se a roda travar",
        paragraphs: [
          "Às vezes duas pessoas se tiraram e a corrente fecha antes de todo mundo participar. É normal: quem ainda não foi começa uma nova rodada. E, se alguém ficar nervoso na hora de falar, deixe a pessoa só ler um cartão ou passar a vez. Brincadeira boa não força ninguém.",
        ],
      },
    ],
  },
  {
    slug: "como-descrever-seu-amigo-secreto",
    title: "Como descrever seu amigo secreto na revelação",
    description:
      "Como descrever seu amigo secreto na revelação: roteiro de quatro frases, 20 exemplos para família, trabalho e amigos, e o que fazer se você não o conhece.",
    h1: "Como descrever o seu amigo secreto (sem entregar logo de cara)",
    summary: "Um roteiro de quatro frases e 20 exemplos para família, trabalho e amigos.",
    intro:
      "Muita gente trava na hora de descrever quem tirou: ou entrega o nome na primeira frase, ou fica tão vago que ninguém acerta. Uma boa descrição começa difícil e vai ficando fácil. Aqui estão um roteiro que cabe em um minuto e exemplos prontos para adaptar.",
    updated: "2026-12-27",
    emoji: "🗣️",
    sections: [
      {
        heading: "O roteiro de quatro frases",
        paragraphs: [
          "Escreva uma frase de cada tipo, nesta ordem, e pare depois de cada uma para o grupo chutar. Se acertarem na segunda, ótimo: leia as outras mesmo assim, porque é a parte bonita.",
        ],
        image: { src: "/guias/descrever.webp", width: 840, height: 1168, alt: "Roteiro de quatro frases para descrever o amigo secreto: hábito, qualidade, lembrança e pista clara", caption: "Quatro frases, da pista mais difícil para a mais fácil." },
      },
      {
        heading: "Um exemplo completo",
        paragraphs: [
          "“A pessoa que eu tirei faz palavras cruzadas escondida no intervalo. É a mais paciente que eu conheço. Este ano, ela me ajudou quando meu computador travou antes de uma apresentação. E está usando vermelho hoje.”",
          "Repare que nenhuma frase é um elogio genérico. “É uma pessoa muito especial” serve para qualquer um da roda e não ajuda ninguém a adivinhar.",
        ],
      },
      {
        heading: "Frases para a família",
        paragraphs: ["Use manias que só quem convive conhece:"],
        bullets: [
          "“Diz que está sem fome e come do prato dos outros.”",
          "“Manda bom-dia no grupo antes das seis.”",
          "“Sabe a história da família inteira e sempre conta a mesma.”",
          "“Guarda todo pote de sorvete, e nunca tem sorvete dentro.”",
          "“É para quem todo mundo liga quando alguma coisa quebra.”",
        ],
      },
      {
        heading: "Frases para o trabalho",
        paragraphs: ["Fique em hábitos leves, que a pessoa contaria sem vergonha:"],
        bullets: [
          "“Se tem café fresco, foi essa pessoa que fez.”",
          "“Responde ‘rapidinho’ e resolve mesmo.”",
          "“Tem sempre um carregador para emprestar.”",
          "“Começa toda reunião perguntando se estão ouvindo.”",
          "“Sabe onde fica qualquer arquivo de 2019.”",
        ],
      },
      {
        heading: "Frases para os amigos",
        paragraphs: ["Aqui cabe mais zoeira, desde que a pessoa ria junto:"],
        bullets: [
          "“Fala ‘estou chegando’ ainda no banho.”",
          "“Escolhe o filme e dorme em dez minutos.”",
          "“Tem uma teoria para tudo e prova de nada.”",
          "“Decora a letra errada e canta com confiança.”",
          "“Some por três semanas e volta como se nada tivesse acontecido.”",
        ],
      },
      {
        heading: "Frases carinhosas para fechar",
        paragraphs: ["Depois que o grupo acertar, uma frase sincera antes de entregar o presente faz diferença:"],
        bullets: [
          "“Fiquei feliz quando vi que era você.”",
          "“Este ano foi mais leve porque você estava por perto.”",
          "“Aprendi com você a não desistir na primeira.”",
          "“Você talvez não saiba, mas aquela conversa me ajudou muito.”",
          "“Espero que ano que vem a gente se veja mais.”",
        ],
      },
      {
        heading: "Se você mal conhece a pessoa",
        paragraphs: [
          "Não invente intimidade. Observe nos dias anteriores: onde ela senta, o que leva para o lanche, do que ela ri. Uma pergunta para um colega próximo também ajuda, desde que ele guarde segredo.",
          "Vale ainda descrever o que vocês têm em comum ou assumir a situação com humor: “A gente se falou três vezes este ano, e nas três ela foi gentil comigo.” É honesto, simpático e já é uma pista.",
        ],
      },
      {
        heading: "O que deixar de fora",
        paragraphs: [
          "Peso, aparência, idade, dinheiro, fim de relacionamento, demissão e qualquer coisa que a pessoa contou em particular. Um teste rápido: ela contaria isso para o grupo? Se não, a frase não é sua para usar.",
        ],
      },
      {
        heading: "Para quem fica nervoso",
        paragraphs: [
          "Leia do celular ou de um papel, sem pedir desculpa por isso. Olhe para uma pessoa conhecida enquanto fala e não se preocupe em ser engraçado. Se preferir, combine antes com o organizador para ser um dos primeiros, assim você não passa a festa toda ensaiando.",
        ],
      },
    ],
  },
  {
    slug: "regras-do-amigo-da-onca",
    title: "Amigo da onça com roubo de presentes: como jogar",
    description:
      "Como jogar o amigo da onça com roubo de presentes: passo a passo da rodada, limite de roubos, exemplo com seis pessoas, variações e soluções para impasses.",
    h1: "Amigo da onça com roubo de presentes: regras e passo a passo",
    summary: "A versão em que dá para roubar o presente dos outros, explicada rodada por rodada.",
    intro:
      "Na versão com roubo, também chamada de amigo ladrão, ninguém tira um nome: os presentes ficam no centro e cada pessoa, na sua vez, abre um pacote novo ou rouba um que já foi aberto. Parece confuso até a primeira rodada. Este guia explica as regras, mostra um exemplo completo e resolve as discussões que sempre aparecem no meio do jogo.",
    updated: "2026-12-27",
    emoji: "🐆",
    sections: [
      {
        heading: "O que você precisa",
        paragraphs: ["Dá para montar em cinco minutos:"],
        bullets: [
          "Um presente embrulhado por pessoa, sem nome e dentro do valor combinado",
          "Papéis numerados de 1 até o total de participantes",
          "Uma mesa ou um tapete no centro da roda",
          "Alguém para ser o juiz e contar os roubos, que também pode jogar",
          "De 6 a 20 pessoas: com menos, quase não há o que roubar; com mais, demora demais",
        ],
      },
      {
        heading: "Passo a passo da rodada",
        paragraphs: [
          "Todos colocam os presentes no centro e tiram um número. O número 1 escolhe um pacote, abre e mostra para todo mundo. A partir do número 2, a pessoa da vez escolhe entre duas opções: abrir um pacote do centro ou roubar um presente já aberto.",
          "Quem foi roubado joga de novo na mesma hora: abre um pacote novo ou rouba de outra pessoa. Só não pode pegar de volta, naquele momento, o presente que acabou de perder. A vez passa para o próximo número quando alguém abre um pacote do centro.",
        ],
        image: { src: "/guias/roubo.webp", width: 840, height: 1410, alt: "Resumo das regras do amigo da onça com roubo em cinco passos", caption: "As regras em um quadro, para deixar à mão durante o jogo." },
      },
      {
        heading: "As três regras que evitam briga",
        paragraphs: ["Leia em voz alta antes de começar:"],
        bullets: [
          "Cada presente pode ser roubado no máximo três vezes. Depois do terceiro roubo, fica com quem está",
          "Não vale roubar de volta na mesma rodada",
          "O número 1 joga de novo no final, porque foi o único que começou sem nada para roubar",
        ],
      },
      {
        heading: "Um exemplo com seis pessoas",
        paragraphs: [
          "Ana tirou o número 1 e abriu uma caneca com frase engraçada. Bruno, o 2, preferiu abrir um pacote e achou uma caixa de bombons. Carla, a 3, roubou os bombons do Bruno. Ele jogou de novo, não podia pegar os bombons de volta e roubou a caneca da Ana. Ana então abriu um pacote e encontrou um rolo de papel higiênico com laço.",
          "Diego, o 4, roubou os bombons da Carla, no segundo roubo dessa caixa, e Carla abriu uma almofada de pum. Elisa, a 5, roubou os bombons do Diego. Foi o terceiro roubo, então a caixa ficou com ela até o fim. Diego abriu um par de meias, e Fábio, o 6, abriu o último pacote.",
          "No final, Ana usou a jogada extra para trocar o papel higiênico por um dos presentes que ainda não estavam travados. É por isso que o número 1, que parece azar, às vezes é a melhor posição.",
        ],
      },
      {
        heading: "Que tipo de presente funciona",
        paragraphs: [
          "Como ninguém sabe quem vai ficar com o quê, evite tamanho, nome e piada com uma pessoa específica. O jogo fica melhor quando há mistura: alguns presentes que todo mundo quer e outros que ninguém quer. Sem os bons, não há roubo; sem os ruins, não há risada.",
          "Uma forma de garantir a mistura é combinar que metade do grupo leva algo útil e a outra metade leva algo absurdo. Para sorteio com nome e ideias de presente engraçado por valor, veja a nossa página sobre o amigo da onça.",
        ],
      },
      {
        heading: "Variações para mudar o ritmo",
        paragraphs: ["Depois que o grupo pega o jeito, dá para apimentar:"],
        bullets: [
          "Pacotes fechados: ninguém abre nada até o fim, e os roubos são feitos no escuro, pelo tamanho e pelo barulho",
          "Dado: quem tira 1 ou 2 abre, 3 ou 4 rouba, 5 troca com o vizinho e 6 escolhe o que quiser",
          "Cronômetro: 30 segundos para decidir, senão a pessoa é obrigada a abrir um pacote",
          "Cadeado: cada jogador pode proteger o próprio presente uma única vez na partida",
        ],
      },
      {
        heading: "Dúvidas que aparecem no meio do jogo",
        paragraphs: [
          "Posso roubar o presente que eu mesmo trouxe? Pode, mas perde a graça; muitos grupos proíbem. E se eu abrir o meu? Embrulhe de novo e escolha outro.",
          "Alguém chegou sem presente: a pessoa pode assistir, ser o juiz ou usar um pacote reserva. Vale ter um ou dois presentes extras, porque o número de pacotes precisa ser igual ao de jogadores.",
          "Uma criança ficou com algo que não serve para ela: antes de começar, combine que os adultos podem trocar com crianças no final, fora das regras do jogo.",
        ],
      },
      {
        heading: "Quando não usar o roubo",
        paragraphs: [
          "Com crianças pequenas, perder um presente recém-aberto costuma terminar em choro. Em equipes novas no trabalho, tirar algo da mão de um colega também pode constranger. Nesses casos, faça o amigo da onça com sorteio de nomes: cada um recebe um presente e ninguém perde nada.",
        ],
      },
    ],
  },
  {
    slug: "amigo-secreto-na-escola",
    title: "Amigo secreto na escola: dicas para pais e professores",
    description:
      "Como organizar amigo secreto ou amigo chocolate na escola: valor acessível, lista de desejos para crianças, combinados com os pais e como fazer a troca na sala.",
    h1: "Amigo secreto na escola: um guia para professores e pais",
    summary: "Bilhete para os pais, dicas por idade e um plano para ninguém ficar sem presente.",
    intro:
      "Na escola, o amigo secreto ajuda a turma a fechar o ano com um momento de carinho. Mas, com crianças, existe uma regra acima de todas: ninguém pode voltar para casa sem presente. Este guia mostra como organizar pensando nisso, com um bilhete pronto para as famílias.",
    updated: "2026-12-27",
    emoji: "🏫",
    sections: [
      {
        heading: "Comece pela coordenação",
        paragraphs: [
          "Antes de falar com a turma, confirme se a escola permite a troca, se há regra sobre comida trazida de casa e qual dia atrapalha menos. Criança que ouve “vai ter amigo secreto” não esquece mais, então só anuncie quando estiver certo.",
        ],
      },
      {
        heading: "Bilhete para as famílias",
        paragraphs: [
          "“Queridas famílias, a turma vai fazer um amigo secreto no dia 10 de dezembro. O presente é de até R$ 20 e pode ser feito em casa. A participação é opcional: respondam sim ou não até o dia 21 de novembro. Avisem também sobre alergias. Se o valor for um problema ou se a criança for faltar no dia, falem comigo em particular, que a gente dá um jeito.”",
          "A última frase é a mais importante. Muitas famílias não dizem que não podem gastar, e a criança acaba aparecendo sem presente ou faltando à aula.",
        ],
      },
      {
        heading: "O que funciona em cada idade",
        paragraphs: ["A mesma brincadeira muda bastante conforme a turma:"],
        bullets: [
          "Até 5 anos: melhor uma troca sem segredo, em que cada criança entrega um desenho ou um livrinho para o colega indicado pela professora",
          "De 6 a 8 anos: sorteio com ajuda dos pais e revelação com desenho; o segredo dura poucos dias",
          "De 9 a 11 anos: já dá para fazer o amigo secreto completo, com pistas e bilhetes",
          "Adolescentes: eles organizam, escolhem o valor e a brincadeira; o adulto cuida para ninguém ficar de fora",
        ],
      },
      {
        heading: "O sorteio com os responsáveis",
        paragraphs: [
          "No papelzinho em sala, alguém sempre mostra para o melhor amigo. Pelo celular, o responsável entra no grupo da turma usando o primeiro nome da criança e a inicial do sobrenome, e só aquela família vê o resultado. Evite nome completo e não coloque foto nem telefone da criança.",
          "Se alguma família não usa celular, a professora ou alguém da secretaria entra no lugar dela e manda o resultado num envelope fechado.",
        ],
        image: { src: "/guias/entrar.webp", width: 780, height: 1639, alt: "Tela de convite do Amigo Secreto Fácil, com os dados do evento e o campo para entrar com o nome", caption: "O responsável abre o link, digita o nome e cria um PIN. Não precisa de e-mail." },
      },
      {
        heading: "Quando duas crianças não se dão bem",
        paragraphs: [
          "O professor conhece a turma e sabe quais pares podem terminar em choro. Cadastre a restrição antes do sorteio, sem comentar com as famílias. E combine com a classe, logo no começo, a resposta para qualquer presente: olhar para o colega e agradecer.",
        ],
      },
      {
        heading: "O presente reserva é obrigatório",
        paragraphs: [
          "Alguém vai faltar, esquecer ou trazer algo quebrado. Tenha um presente extra para cada dez crianças, mais ou menos, já embrulhado e neutro: livro, jogo de cartas ou kit de desenho. A comissão de pais pode dividir o custo.",
          "Na manhã da troca, confira discretamente quem trouxe. Entregar o reserva antes da roda evita que a criança descubra na frente de todos.",
        ],
      },
      {
        heading: "Ideias de até R$ 20",
        paragraphs: ["Prefira o que serve para qualquer criança, sem separar presente de menino e de menina:"],
        bullets: [
          "Gibi, livro de bolso ou passatempo",
          "Massinha, canetinhas, adesivos ou bloco de desenho",
          "Baralho, dominó ou quebra-cabeça pequeno",
          "Bola pequena, corda de pular ou pião",
          "Feito em casa: marcador de página, pulseira ou um vale-brincadeira no recreio",
        ],
      },
      {
        heading: "Amigo chocolate: atenção às alergias",
        paragraphs: [
          "O amigo chocolate é barato e fácil, mas só funciona se todo mundo puder comer. Pergunte por escrito sobre leite, amendoim, castanhas, glúten e diabetes. Se houver alergia grave na turma, troque o chocolate por papelaria para a classe inteira, em vez de deixar uma criança de fora.",
          "Mande os chocolates fechados para casa, para a família conferir o rótulo.",
        ],
      },
      {
        heading: "A troca em 40 minutos",
        paragraphs: [
          "Com 25 crianças, um minuto e meio para cada uma dá quase 40 minutos, que é o limite da atenção delas. Faça a roda depois do recreio, use pistas curtas e deixe todo mundo abrir o presente junto no final. Assim ninguém compara um por um.",
        ],
      },
    ],
  },
  {
    slug: "erros-comuns-no-amigo-secreto",
    title: "7 problemas no amigo secreto e como resolver",
    description:
      "Alguém desistiu, entrou depois do sorteio ou não levou presente? Veja como resolver 7 problemas do amigo secreto, com mensagens prontas para copiar.",
    h1: "Deu problema no amigo secreto? Como resolver 7 situações",
    summary: "Desistência, atraso, presente esquecido: o que fazer quando já deu errado, com mensagens prontas.",
    intro:
      "Quase todo guia ensina a evitar problemas no amigo secreto. Este é para quando o problema já aconteceu: a pessoa desistiu ontem, o presente não chegou, alguém contou o segredo no grupo. Para cada situação, você encontra o que fazer agora e, quando ajuda, uma mensagem pronta para copiar. No fim, uma lista para evitar tudo isso no ano que vem.",
    updated: "2026-12-27",
    emoji: "🛟",
    sections: [
      {
        heading: "1. Alguém desistiu depois do sorteio",
        paragraphs: [
          "Veja quanto tempo falta. Com mais de uma semana, o mais justo é refazer o sorteio sem a pessoa, desde que quase ninguém tenha comprado o presente. Pergunte isso antes de refazer, porque os pares mudam para todo mundo.",
          "Com menos de uma semana, mantenha o sorteio e resolva os dois lados: quem desistiu entrega o presente que devia, e quem tirou essa pessoa entrega o dela mesmo assim ou combina outro destino para o presente.",
          "Mensagem para quem desistiu: “Tranquilo, imprevisto acontece! Só me ajuda numa coisa: a pessoa que você tirou ficaria sem presente. Consegue comprar e deixar comigo até quinta? Não precisa me dizer agora quem é.”",
        ],
      },
      {
        heading: "2. Uma pessoa quer entrar depois do sorteio",
        paragraphs: [
          "Encaixar alguém no meio de um sorteio pronto quase sempre entrega um par. Se ninguém comprou nada, refaça com a pessoa incluída. Se já compraram, convide para a festa sem a troca ou monte uma dupla extra: um voluntário e a pessoa nova se presenteiam, sabendo quem é quem.",
          "Mensagem para o grupo: “A Júlia quer entrar! Alguém já comprou o presente? Se ninguém comprou até hoje à noite, eu refaço o sorteio e todo mundo confere o resultado de novo.”",
        ],
      },
      {
        heading: "3. Alguém tirou o próprio nome",
        paragraphs: [
          "Acontece no papelzinho, nunca num sorteio online que confere as regras. Se todos ainda estão juntos, devolvam todos os papéis e sorteiem de novo. Trocar só com o vizinho é tentador, mas os dois passam a saber demais.",
          "Se cada um já foi para casa, não tente consertar por mensagem. Refaça pelo celular e avise que o papel antigo não vale mais.",
        ],
      },
      {
        heading: "4. O segredo vazou",
        paragraphs: [
          "Se vazou um par só, não faça nada no grupo: fale com os dois envolvidos e siga em frente. Comentar em público só espalha o que pouca gente tinha visto. Se vazou a lista inteira, como numa foto dos papéis, refaça o sorteio ou assuma a situação e mude a graça para o presente, trocando a adivinhação por uma brincadeira na entrega.",
          "Mensagem para quem contou: “Ei, acho que escapou quem você tirou 😅 Apaga a mensagem, que eu não vou comentar nada no grupo.”",
        ],
        image: { src: "/guias/sorteado.webp", width: 780, height: 1060, alt: "Painel depois do sorteio, avisando que nem o organizador vê quem tirou quem", caption: "No sorteio online, nem o organizador consegue vazar a lista: ele não vê os pares." },
      },
      {
        heading: "5. O presente não chegou a tempo",
        paragraphs: [
          "Leve um cartão com a foto do presente e a data prevista de entrega, dentro de uma caixa embrulhada. A pessoa participa da roda, tem algo para abrir e sabe o que vai receber. É muito melhor do que explicar o atraso do rastreio na frente de todo mundo.",
          "Avise o organizador antes da festa. Ele pode deixar você entre os últimos da roda ou emprestar um presente reserva.",
        ],
      },
      {
        heading: "6. Alguém foi à festa sem presente",
        paragraphs: [
          "Organizador prevenido leva um presente reserva neutro, como uma caixa de bombons. Entregue discretamente para a pessoa esquecida antes de começar e acerte o valor depois. Sem reserva, um vale escrito à mão resolve: “vale um presente, entrega até sexta”.",
          "O que não funciona é deixar para descobrir na roda. Pergunte na chegada, um por um: “trouxe o presente?”.",
        ],
      },
      {
        heading: "7. Um presente muito acima ou abaixo do valor",
        paragraphs: [
          "Na hora, não comente. Quem recebeu agradece normalmente e a roda continua. Depois, se a diferença incomodou, o organizador conversa em particular com quem deu, sem supor má vontade: pode ter sido aperto de dinheiro ou um valor que a pessoa não viu.",
          "Para o ano seguinte, troque “mais ou menos R$ 50” por uma faixa, como “de R$ 40 a R$ 60”. A faixa protege os dois lados e tira a dúvida de quem achou algo mais barato.",
        ],
      },
      {
        heading: "Refazer ou não refazer o sorteio?",
        paragraphs: ["Na dúvida, use esta regra rápida:"],
        bullets: [
          "Ninguém comprou presente: refaça sem medo",
          "Uma ou duas pessoas compraram: pergunte se o presente serve para outra pessoa; se servir, refaça",
          "Metade já comprou: não refaça e resolva só o caso que deu problema",
          "Falta menos de uma semana: não refaça, a menos que o grupo inteiro concorde",
        ],
      },
      {
        heading: "A lista de prevenção do organizador",
        paragraphs: ["Cinco cuidados que evitam quase tudo o que está nesta página:"],
        bullets: [
          "Prazo para confirmar, com sorteio só depois dele",
          "Regra de desistência escrita no convite",
          "Valor em faixa, repetido no lembrete",
          "Sorteio que não deixa ninguém se tirar nem mostra os pares ao organizador",
          "Um presente reserva na sacola no dia da festa",
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

/** "2026-10-13" → "13/10/2026" */
export function formatGuideDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
