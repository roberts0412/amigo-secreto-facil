/**
 * Páginas de ideias de presente por faixa de preço (SEO + links de afiliado).
 * As ideias apontam para BUSCAS na Amazon (com limite de preço), não para
 * produtos específicos: buscas não saem de linha nem mudam de preço.
 * Mesmas regras das páginas de SEO: título ≤ 60, descrição 110–160.
 */

export interface GiftIdea {
  name: string;
  /** Por que é um bom presente (uma frase). */
  note: string;
  /** Termo buscado na Amazon. */
  query: string;
}

export interface GiftGroup {
  heading: string;
  ideas: GiftIdea[];
}

export interface GiftSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GiftPage {
  slug: string;
  maxReais: number;
  keyword: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  groups: GiftGroup[];
  /** Texto próprio de cada faixa: como escolher e o que evitar nesse valor. */
  sections: GiftSection[];
  faq: { q: string; a: string }[];
}

const funny: GiftGroup = {
  heading: "Para o amigo da onça 🐆",
  ideas: [
    { name: "Meias com estampa engraçada", note: "Garantia de risada na hora de abrir.", query: "meias divertidas estampa engraçada" },
    { name: "Caneca com frase divertida", note: "Engraçada e ainda útil no dia a dia.", query: "caneca frase engraçada" },
    { name: "Almofada de pum", note: "Clássico do presente de brincadeira.", query: "almofada pum" },
  ],
};

export const GIFT_PAGES: readonly GiftPage[] = [
  {
    slug: "ate-30-reais",
    maxReais: 30,
    keyword: "presente de amigo secreto até 30 reais",
    title: "Presente de amigo secreto até 30 reais: 14 ideias",
    description:
      "Ideias de presente de amigo secreto até 30 reais: lembrancinhas úteis, gostosas e divertidas, com links para comparar preços. Inclui opções de amigo da onça.",
    h1: "Presente de amigo secreto até 30 reais",
    intro:
      "Valor baixo não precisa virar presente sem graça. Separamos ideias que cabem em até R$ 30 e mostram que você pensou na pessoa.",
    groups: [
      {
        heading: "Úteis no dia a dia",
        ideas: [
          { name: "Garrafinha de água", note: "Todo mundo usa, no trabalho ou na academia.", query: "garrafa de água reutilizável" },
          { name: "Suporte de celular de mesa", note: "Prático para vídeo e receitas na cozinha.", query: "suporte celular mesa" },
          { name: "Caderno ou bloco de anotações", note: "Bonito e sempre bem-vindo.", query: "caderno capa dura" },
          { name: "Luminária LED pequena", note: "Decora e ilumina a mesa de cabeceira.", query: "luminária led pequena" },
        ],
      },
      {
        heading: "Para se cuidar",
        ideas: [
          { name: "Vela aromática", note: "Deixa a casa cheirosa e aconchegante.", query: "vela aromática" },
          { name: "Kit de hidratante para mãos", note: "Agrada quase todo mundo.", query: "kit hidratante mãos" },
          { name: "Máscara de dormir", note: "Para quem ama um cochilo.", query: "máscara de dormir" },
        ],
      },
      {
        heading: "Gostosos 🍫",
        ideas: [
          { name: "Chocolate gourmet", note: "Presente que nunca erra.", query: "chocolate gourmet" },
          { name: "Caixa de bombons", note: "Ótimo também para o amigo chocolate.", query: "caixa de bombons" },
        ],
      },
      {
        heading: "Divertidos",
        ideas: [
          { name: "Jogo de cartas rápido", note: "Para animar a família depois da ceia.", query: "jogo de cartas" },
          { name: "Quebra-cabeça", note: "Passatempo para todas as idades.", query: "quebra-cabeça 500 peças" },
        ],
      },
      funny,
    ],
    sections: [
      {
        heading: "O segredo dos R$ 30: um item bom, não três fracos",
        paragraphs: [
          "Com valor baixo, a tentação é encher a sacola com várias coisinhas. Quase sempre funciona melhor escolher uma só, de boa qualidade dentro da categoria. Uma barra de chocolate excelente agrada mais do que um kit de cinco itens que ninguém usa.",
          "Separe também uma parte do valor para a apresentação. Papel pardo, barbante e um cartão escrito à mão custam pouco e mudam a primeira impressão do presente.",
        ],
      },
      {
        heading: "Combinações que cabem no valor",
        paragraphs: ["Se quiser montar um kit, junte itens que façam sentido juntos. Os preços variam por loja, então confira antes de fechar:"],
        bullets: [
          "Noite de filme: pipoca para micro-ondas, um chocolate e um bilhete com três indicações de filme",
          "Pausa no trabalho: caneca simples e um pacote de café ou chá",
          "Hora de dormir: máscara de dormir e um sachê perfumado",
          "Para quem estuda: caderno e uma caneta melhor do que a de sempre",
        ],
      },
      {
        heading: "O que evitar nessa faixa",
        paragraphs: [
          "Eletrônicos muito baratos, como fones e carregadores, costumam durar pouco e deixam uma impressão ruim. Perfume e maquiagem também são arriscados, porque a versão barata pode não combinar com a pele ou com o gosto da pessoa. Prefira coisas simples que são boas mesmo custando pouco: papelaria, comida, plantas e jogos de cartas.",
        ],
      },
    ],
    faq: [
      { q: "Dá para dar um bom presente com 30 reais?", a: "Sim. Itens úteis, chocolates e lembrancinhas de cuidado pessoal cabem nesse valor e costumam agradar." },
      { q: "Como saber o que a pessoa quer?", a: "No Amigo Secreto Fácil, cada participante pode montar uma lista de desejos, que só quem a tirou consegue ver." },
      { q: "E se eu não conhecer bem a pessoa?", a: "Prefira itens úteis e neutros, como garrafinha, caderno ou chocolate. Ou pergunte em segredo pela mensagem anônima." },
    ],
  },
  {
    slug: "ate-50-reais",
    maxReais: 50,
    keyword: "presente de amigo secreto até 50 reais",
    title: "Presente de amigo secreto até 50 reais: 16 ideias",
    description:
      "Veja ideias de presente de amigo secreto até 50 reais para família, trabalho e amigos: úteis, criativas e gostosas, com links para comparar preços.",
    h1: "Presente de amigo secreto até 50 reais",
    intro:
      "R$ 50 é o valor mais comum no amigo secreto, e dá para acertar bonito. Veja ideias para todos os gostos, do prático ao divertido.",
    groups: [
      {
        heading: "Úteis e práticos",
        ideas: [
          { name: "Garrafa térmica", note: "Mantém café ou água na temperatura certa.", query: "garrafa térmica" },
          { name: "Copo térmico com tampa", note: "Queridinho de quem trabalha fora.", query: "copo térmico com tampa" },
          { name: "Organizador de mesa", note: "Para quem vive com a mesa bagunçada.", query: "organizador de mesa escritório" },
          { name: "Mousepad grande", note: "Útil para quem trabalha no computador.", query: "mousepad grande" },
        ],
      },
      {
        heading: "Para se cuidar",
        ideas: [
          { name: "Kit de skincare", note: "Um mimo de autocuidado.", query: "kit skincare" },
          { name: "Difusor de aromas", note: "Deixa a casa cheirosa por semanas.", query: "difusor de aromas varetas" },
          { name: "Pantufa", note: "Conforto garantido no fim de ano.", query: "pantufa" },
        ],
      },
      {
        heading: "Cozinha e bebidas",
        ideas: [
          { name: "Kit de churrasco", note: "Para o churrasqueiro da família.", query: "kit churrasco" },
          { name: "Conjunto de taças", note: "Bonito para receber visitas.", query: "conjunto taças" },
          { name: "Avental divertido", note: "Útil e engraçado ao mesmo tempo.", query: "avental divertido" },
        ],
      },
      {
        heading: "Diversão e leitura",
        ideas: [
          { name: "Livro mais vendido", note: "Escolha pelo gosto da pessoa.", query: "livros mais vendidos" },
          { name: "Jogo de tabuleiro rápido", note: "Garante a diversão da turma.", query: "jogo de tabuleiro" },
          { name: "Fone de ouvido com fio", note: "Sempre faz falta um reserva.", query: "fone de ouvido" },
        ],
      },
      funny,
    ],
    sections: [
      {
        heading: "Qual ideia combina com quem você tirou",
        paragraphs: ["Em vez de pensar em “presente para homem” ou “presente para mulher”, pense na rotina da pessoa:"],
        bullets: [
          "Passa o dia no computador: mousepad grande, organizador de mesa ou copo térmico",
          "Vive recebendo gente em casa: taças, avental ou kit de churrasco",
          "Chega em casa e quer sossego: pantufa, difusor de aromas ou um bom livro",
          "Tem criança pequena: jogo de tabuleiro rápido, que a família inteira aproveita",
          "Está sempre na rua: garrafa térmica ou fone reserva",
        ],
      },
      {
        heading: "Livro: como acertar sem saber o que a pessoa já leu",
        paragraphs: [
          "Fuja do lançamento mais famoso, que ela pode já ter. Escolha pelo assunto que ela comenta, como cozinha, futebol, plantas ou viagem, e prefira livros com fotos ou capítulos curtos para quem não lê todo dia. Peça a nota de troca para presente e deixe dentro do livro.",
        ],
      },
      {
        heading: "Conta o frete e o embrulho",
        paragraphs: [
          "Em compras online, o frete pode levar uma boa fatia dos R$ 50. Veja se o valor combinado inclui a entrega e compre com pelo menos dez dias de folga. Se a pessoa mora longe, confira as medidas do pacote: taças e canecas quebram com mais facilidade no transporte do que livros e pantufas.",
        ],
      },
      {
        heading: "O que evitar nessa faixa",
        paragraphs: [
          "Roupa sem saber o tamanho, produto de pele para quem você não conhece bem e decoração de gosto muito pessoal. Skincare é ótimo quando a pessoa pediu, mas de surpresa pode causar alergia ou parecer indireta. Se escolher pantufa, descubra a numeração pela lista de desejos ou por uma pergunta anônima.",
        ],
      },
    ],
    faq: [
      { q: "O que dar de amigo secreto de 50 reais para homem?", a: "Kit de churrasco, garrafa térmica, copo térmico e jogos costumam agradar. A lista de desejos tira a dúvida." },
      { q: "E para mulher?", a: "Kits de skincare, difusor de aromas, livros e pantufas são escolhas populares. Mas cada pessoa é única: consulte a lista de desejos." },
      { q: "Como combinar o valor com o grupo?", a: "Ao criar o grupo no Amigo Secreto Fácil, informe o valor do presente. Ele aparece no convite e na página do grupo." },
    ],
  },
  {
    slug: "ate-100-reais",
    maxReais: 100,
    keyword: "presente de amigo secreto até 100 reais",
    title: "Presente de amigo secreto até 100 reais: 15 ideias",
    description:
      "Ideias de presente de amigo secreto até 100 reais: tecnologia, casa, bem-estar e diversão. Compare preços e acerte no presente da família ou da firma.",
    h1: "Presente de amigo secreto até 100 reais",
    intro:
      "Com até R$ 100 dá para entrar em presentes mais especiais, como pequenos eletrônicos e kits caprichados. Veja as ideias.",
    groups: [
      {
        heading: "Tecnologia",
        ideas: [
          { name: "Fone de ouvido Bluetooth", note: "Liberdade sem fios no dia a dia.", query: "fone de ouvido bluetooth" },
          { name: "Carregador portátil (power bank)", note: "Salva o dia de quem vive sem bateria.", query: "carregador portátil power bank" },
          { name: "Caixa de som Bluetooth", note: "Música em qualquer lugar.", query: "caixa de som bluetooth" },
          { name: "Luminária de mesa LED", note: "Ótima para estudar e trabalhar.", query: "luminária de mesa led" },
        ],
      },
      {
        heading: "Casa e cozinha",
        ideas: [
          { name: "Cafeteira manual", note: "Para quem leva o café a sério.", query: "cafeteira manual" },
          { name: "Jogo de facas", note: "Útil para quem ama cozinhar.", query: "jogo de facas cozinha" },
          { name: "Manta de sofá", note: "Aconchego para os dias frios.", query: "manta sofá" },
        ],
      },
      {
        heading: "Bem-estar",
        ideas: [
          { name: "Kit de perfumaria", note: "Presente caprichado e cheiroso.", query: "kit body splash" },
          { name: "Massageador portátil", note: "Alívio depois de um dia cansativo.", query: "massageador portátil" },
        ],
      },
      {
        heading: "Diversão",
        ideas: [
          { name: "Jogo de tabuleiro para família", note: "Horas de diversão com todo mundo.", query: "jogo de tabuleiro família" },
          { name: "Kit de vinho", note: "Para quem gosta de uma taça no fim de semana.", query: "kit vinho presente" },
          { name: "Mochila", note: "Útil para trabalho, escola e viagem.", query: "mochila" },
        ],
      },
      funny,
    ],
    sections: [
      {
        heading: "Por que pesquisar mais nessa faixa",
        paragraphs: [
          "Com R$ 100, um erro pesa mais no bolso, e a diferença entre um produto bom e um ruim fica maior. Antes de comprar um eletrônico, leia as avaliações de três estrelas: elas costumam contar os defeitos reais, sem o entusiasmo das de cinco nem a raiva das de uma.",
        ],
        bullets: [
          "Fone Bluetooth: veja a duração da bateria e se o modelo tem garantia no Brasil",
          "Carregador portátil: confira a capacidade informada e o selo da Anatel, e desconfie de número muito alto por preço muito baixo",
          "Caixa de som: compare o tamanho nas medidas, porque a foto engana",
          "Luminária: veja se liga na tomada ou só por USB",
        ],
      },
      {
        heading: "Um presente ou um kit?",
        paragraphs: [
          "Se você conhece a pessoa, escolha um item só, que ela não compraria para si. Se não conhece, um kit reduz o risco, porque pelo menos uma parte vai agradar. Um exemplo para quem gosta de café: cafeteira manual, um pacote de café em grãos ou moído e um cartão com a receita.",
          "Para quem acabou de se mudar, a manta de sofá com uma vela funciona bem. Para quem viaja muito, uma mochila simples ou um organizador de mala resolve um problema de verdade.",
        ],
      },
      {
        heading: "Guarde a nota para troca",
        paragraphs: [
          "Peça a nota de troca sem o preço e coloque num envelope junto do presente. Em lojas online, veja o prazo de devolução antes de comprar: se você compra no começo de dezembro e entrega no dia 24, o prazo pode acabar antes de a pessoa abrir.",
        ],
      },
      {
        heading: "O que evitar nessa faixa",
        paragraphs: [
          "Vinho para quem você não sabe se bebe, faca para quem tem criança pequena circulando pela cozinha e perfume escolhido pelo seu gosto. E respeite o teto: num grupo que combinou R$ 100, um presente de R$ 200 deixa todos os outros sem graça.",
        ],
      },
    ],
    faq: [
      { q: "100 reais é muito para amigo secreto?", a: "Depende do grupo. Na firma, R$ 50 é mais comum; em família, R$ 100 aparece bastante. O importante é todos combinarem o mesmo valor." },
      { q: "Vale dar dinheiro ou vale-presente?", a: "Funciona, mas perde a surpresa. A lista de desejos ajuda a escolher algo que a pessoa realmente quer." },
      { q: "Como evitar presentes repetidos?", a: "Cada pessoa tira só um amigo, e a lista de desejos é vista apenas por quem a tirou, então dificilmente dois presentes se repetem." },
    ],
  },
];

export function getGiftPage(slug: string): GiftPage | undefined {
  return GIFT_PAGES.find((p) => p.slug === slug);
}

export const GIFT_HUB = {
  path: "/ideias-de-presente",
  title: "Ideias de presente de amigo secreto por valor",
  description:
    "Ideias de presente de amigo secreto até 30, 50 e 100 reais: úteis, gostosas, divertidas e para o amigo da onça. Compare preços e acerte no presente.",
  h1: "Ideias de presente de amigo secreto",
};
