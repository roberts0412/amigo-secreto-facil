import type { Guide } from "./guides";

/**
 * Guias novos (nov/2026). Ficam num arquivo à parte só para facilitar a leitura;
 * entram no começo da lista de GUIDES (os mais recentes aparecem primeiro).
 * Mesmas regras: título ≤ 60 caracteres, descrição 110–160, slug em kebab-case.
 */
export const EXTRA_GUIDES: readonly Guide[] = [
  {
    slug: "amigo-secreto-pelo-whatsapp",
    title: "Como fazer amigo secreto pelo WhatsApp, passo a passo",
    description:
      "Como organizar o amigo secreto pelo grupo do WhatsApp: convite por link, sorteio sem papelzinho, lista de desejos e lembretes sem bagunçar a conversa.",
    h1: "Como fazer amigo secreto pelo WhatsApp sem bagunça no grupo",
    summary: "Convite por link, sorteio sem papelzinho e lembretes sem encher o grupo de mensagens.",
    intro:
      "Hoje quase todo amigo secreto nasce num grupo de WhatsApp: da família, da firma, da turma da faculdade. O problema é que o grupo vira uma confusão de mensagens, ninguém acha a data combinada e o sorteio acaba sendo feito no papelzinho, com alguém tirando o próprio nome. Dá para usar o WhatsApp só para o que ele faz bem, que é avisar todo mundo, e deixar o resto organizado num lugar só.",
    updated: "2026-11-25",
    emoji: "💬",
    sections: [
      {
        heading: "1. Use o grupo para combinar, não para sortear",
        paragraphs: [
          "Antes de qualquer sorteio, mande uma mensagem curta no grupo com três perguntas: quem participa, qual data funciona e qual valor cabe no bolso de todo mundo. Peça para cada pessoa responder com uma reação ou um número, assim a conversa não se estica por dias.",
          "Feche essas três informações e fixe a mensagem no topo do grupo. Quem entrar depois ou chegar atrasado na conversa encontra tudo ali, sem precisar rolar centenas de mensagens.",
        ],
      },
      {
        heading: "2. Mande um link de convite em vez de pedir nomes",
        paragraphs: [
          "Em vez de o organizador anotar o nome de cada um, crie o grupo do amigo secreto num site de sorteio e mande o link de convite no WhatsApp. Cada pessoa entra pelo próprio celular, digita o nome e, se quiser, já monta a lista de desejos.",
          "Isso evita os erros mais comuns: nome escrito errado, alguém esquecido na lista e a pergunta eterna de quem já confirmou. O organizador acompanha quem entrou sem precisar cobrar no grupo.",
        ],
        image: { src: "/guias/convite.webp", width: 780, height: 1597, alt: "Tela do grupo recém-criado, com os botões para compartilhar no WhatsApp e copiar o link", caption: "Depois de criar o grupo, é só tocar em “Compartilhar no WhatsApp”." },
      },
      {
        heading: "3. Sorteie só depois que todo mundo entrar",
        paragraphs: [
          "Combine um prazo para todos entrarem pelo link, por exemplo até domingo à noite. Passado o prazo, o organizador faz o sorteio com um toque. Cada participante vê apenas quem tirou, no próprio celular, e ninguém tira o próprio nome.",
          "Um detalhe importante: num sorteio online bem feito nem o organizador vê os pares. Assim ele também participa de verdade, sem saber o segredo de todo mundo.",
        ],
      },
      {
        heading: "4. Lista de desejos e perguntas sem estragar o segredo",
        paragraphs: [
          "A dúvida sobre o que dar não precisa virar mensagem no grupo, que entregaria quem tirou quem. Com a lista de desejos, cada um deixa duas ou três ideias de presente, com tamanho e cor quando fizer sentido. Quem tirou a pessoa consulta a lista discretamente.",
          "Se ainda faltar informação, use mensagens anônimas: quem tirou pergunta, a pessoa responde e ninguém descobre quem perguntou.",
        ],
        bullets: [
          "Peça listas curtas, com duas ou três opções",
          "Inclua tamanho de roupa e numeração de calçado quando for o caso",
          "Combine que ninguém comenta no grupo quem tirou quem",
        ],
        image: { src: "/guias/lista.webp", width: 780, height: 751, alt: "Lista de desejos com livro de receitas e pantufa tamanho 38, com preços aproximados", caption: "Uma lista curta, com tamanho e preço, já resolve." },
      },
      {
        heading: "5. Lembretes que não enchem o grupo",
        paragraphs: [
          "Uma semana antes da troca, mande uma única mensagem no grupo lembrando a data, o local, o horário e o valor combinado. No dia anterior, outro lembrete rápido basta. Mais do que isso faz as pessoas silenciarem o grupo e perderem o aviso que importa.",
          "Se o grupo for grande, como o da firma, vale combinar também o que acontece se alguém faltar no dia: a pessoa entrega o presente depois ou deixa com um colega.",
        ],
      },
      {
        heading: "6. Mensagens prontas para copiar",
        paragraphs: [
          "Para a primeira mensagem no grupo: “Bora fazer amigo secreto este ano? Respondam com 👍 quem topa. Sugestão de valor: até R$ 50. Data: sábado, dia 20. Quem não puder nesse dia, avisa até sexta.”",
          "Para o convite: “Pronto, o grupo está criado! Entra por este link, coloca o seu nome e confirma. O sorteio vai ser na quarta, então quem não entrar até lá fica de fora.”",
          "Para o lembrete: “Faltam cinco dias! Quem ainda não fez a lista de desejos, dá tempo. Lembrando: até R$ 50 e a troca é no sábado, às 15h.”",
        ],
      },
      {
        heading: "7. E quem não está no grupo do WhatsApp?",
        paragraphs: [
          "Sempre tem um tio que não usa o WhatsApp direito ou uma prima que saiu do grupo. O link de convite funciona em qualquer lugar: dá para mandar por SMS, por e-mail ou abrir no celular de outra pessoa e cadastrar o nome com ela.",
          "Para quem não usa celular, o organizador pode combinar com alguém próximo que receba o resultado e conte só para essa pessoa, de preferência pessoalmente.",
        ],
      },
      {
        heading: "8. Erros que bagunçam o grupo",
        paragraphs: [
          "Alguns deslizes aparecem em quase todo grupo e são fáceis de evitar:",
        ],
        bullets: [
          "Mandar o resultado do sorteio no grupo por engano (por isso cada um deve ver só o seu)",
          "Discutir o valor por dias em vez de propor um número e pedir objeções",
          "Mudar a data depois do sorteio sem avisar todo mundo",
          "Usar o grupo da família inteira quando só parte dela participa: às vezes vale criar um grupo só para a brincadeira",
        ],
      },
    ],
  },
  {
    slug: "amigo-secreto-oculto-chocolate-e-da-onca",
    title: "Amigo secreto, oculto, chocolate e da onça: diferenças",
    description:
      "Amigo secreto, amigo oculto, amigo chocolate e amigo da onça são a mesma brincadeira? Veja as diferenças, as regras de cada uma e qual combina com seu grupo.",
    h1: "Amigo secreto, amigo oculto, amigo chocolate e amigo da onça: qual a diferença?",
    summary: "Os nomes mudam de região para região, e algumas versões têm regras próprias.",
    intro:
      "Quem cresceu em Minas Gerais ou no Rio chama de amigo oculto; em São Paulo e em boa parte do Brasil, é amigo secreto. Além do nome, existem variações com regras próprias, como o amigo chocolate e o amigo da onça. Saber a diferença ajuda o grupo a escolher a versão que combina mais com o momento e com o bolso de todo mundo.",
    updated: "2026-11-15",
    emoji: "🎭",
    sections: [
      {
        heading: "Amigo secreto e amigo oculto: a mesma brincadeira",
        paragraphs: [
          "Amigo secreto e amigo oculto são dois nomes para a mesma coisa: cada pessoa sorteia outra do grupo, compra um presente para ela e só revela quem tirou no dia da troca. A diferença é regional. Amigo oculto é mais comum em Minas Gerais, no Rio de Janeiro e no Espírito Santo; amigo secreto domina no restante do país.",
          "As regras básicas são as mesmas nos dois casos: valor combinado, sorteio em que ninguém tira o próprio nome e uma revelação com dicas sobre a pessoa sorteada.",
        ],
      },
      {
        heading: "Amigo chocolate: semanas de mimos antes da troca",
        paragraphs: [
          "No amigo chocolate, a brincadeira dura mais tempo. Depois do sorteio, cada pessoa deixa chocolates para quem tirou ao longo de algumas semanas, sem se identificar, e a revelação acontece no fim. É muito comum na firma e na escola, porque cabe em qualquer orçamento.",
          "Uma variação popular aumenta o tamanho do chocolate a cada semana: começa com um bombom e termina com uma caixa ou um ovo. Vale combinar antes o valor total para ninguém gastar mais do que o grupo espera.",
        ],
      },
      {
        heading: "Amigo da onça: o presente engraçado de propósito",
        paragraphs: [
          "No amigo da onça, o objetivo é dar um presente inusitado, engraçado ou propositalmente ruim, sempre dentro do valor combinado. A graça está na reação de quem abre o pacote. Funciona muito bem entre amigos próximos e em turmas que já têm intimidade.",
          "O cuidado é não passar do ponto: nada que constranja, ofenda ou exponha alguém. Uma boa regra é imaginar se a pessoa vai rir junto ou ficar sem graça na frente de todo mundo.",
        ],
      },
      {
        heading: "Como escolher a versão certa para o seu grupo",
        paragraphs: [
          "A escolha depende de quem participa e de quanto o grupo quer gastar. Use a lista abaixo como ponto de partida e decida junto com o grupo antes do sorteio:",
        ],
        bullets: [
          "Família com várias idades: amigo secreto tradicional, com lista de desejos",
          "Firma ou escola, com orçamento curto: amigo chocolate",
          "Turma de amigos próximos que gosta de zoeira: amigo da onça",
          "Grupo espalhado por cidades diferentes: amigo secreto online, com presente enviado pelo correio",
        ],
      },
      {
        heading: "O que vale para todas as versões",
        paragraphs: [
          "Qualquer que seja o nome, três combinados evitam a maior parte dos problemas: definir a data com antecedência, combinar um valor que caiba para todos e fazer um sorteio em que ninguém tire a si mesmo nem descubra os pares dos outros. Com isso resolvido, sobra só a parte divertida.",
        ],
      },
    ],
  },
  {
    slug: "temas-para-amigo-secreto",
    title: "12 temas para amigo secreto diferente este ano",
    description:
      "Ideias de temas para deixar o amigo secreto diferente: presente feito à mão, livro, R$ 10, cheiroso, comida típica e mais, com regras simples para cada um.",
    h1: "12 temas para fazer um amigo secreto diferente este ano",
    summary: "Doze temas com a regra de cada um, valor sugerido e o cuidado para não dar errado.",
    intro:
      "Quando o grupo faz amigo secreto todo ano, os presentes começam a se repetir: caneca, meia, chocolate. Um tema resolve isso de um jeito simples, porque dá uma direção para todo mundo. Abaixo estão doze ideias, com a regra principal, um valor sugerido e o cuidado que cada uma pede.",
    updated: "2026-12-27",
    emoji: "🎨",
    sections: [
      {
        heading: "Escolha pelo que o seu grupo precisa",
        paragraphs: [
          "Antes de olhar a lista, pense no que incomodou no ano passado. Se foi o gasto, vá para os temas que economizam. Se foram presentes sem graça, escolha um tema que ajude a acertar. Se a festa ficou morna, vá para os que fazem rir.",
        ],
        image: { src: "/guias/temas.webp", width: 840, height: 1504, alt: "Quadro com os 12 temas divididos em três grupos: para economizar, para acertar e para rir", caption: "Os 12 temas em um quadro só. Dá para salvar e mandar no grupo." },
      },
      {
        heading: "Temas para economizar",
        paragraphs: ["Bons para grupos grandes, firma ou fim de ano apertado:"],
        bullets: [
          "Até R$ 10. Vale tudo que couber no valor, com nota ou etiqueta para provar. Cuidado: combine se o embrulho conta no preço",
          "Feito à mão. Comida caseira, desenho, crochê, playlist com capa. Cuidado: avise com um mês, porque quem deixa para a véspera sofre",
          "Presente de segunda mão. Um livro lido, um disco, um objeto seu em bom estado, com um bilhete contando a história. Cuidado: limpo, funcionando e sem cara de descarte",
          "Coisas da casa. Pano de prato bonito, tempero, pote de vidro. Até R$ 30. Cuidado: evite produto de limpeza, que parece recado",
        ],
      },
      {
        heading: "Temas para acertar no presente",
        paragraphs: ["Funcionam bem quando as pessoas não se conhecem tanto:"],
        bullets: [
          "Livro. Um livro de que você gostou, com dedicatória explicando o motivo. Até R$ 60. Cuidado: inclua a nota de troca",
          "Cheiroso. Vela, sabonete, difusor. Até R$ 50. Cuidado: pergunte antes se alguém tem alergia ou enxaqueca com cheiro forte",
          "Comida da minha terra. Um doce, tempero ou café de onde você nasceu. Até R$ 40. Cuidado: confira validade e restrições",
          "Planta. Suculenta, erva para tempero ou muda pequena. Até R$ 40. Cuidado: se a pessoa tem gato ou cachorro, pesquise se a planta é tóxica para eles",
        ],
      },
      {
        heading: "Temas para rir na revelação",
        paragraphs: ["Para turmas com intimidade:"],
        bullets: [
          "Mesma letra. O presente começa com a inicial de quem vai receber: para a Paula, pantufa, pipoca ou planta. Cuidado: libere o sobrenome para quem se chama Xavier",
          "Uma cor só. Todo grupo recebe uma cor e o presente inteiro, com embrulho, segue essa cor. Rende uma foto ótima no final",
          "Embrulho impossível. O presente é simples, mas abrir precisa dar trabalho: caixa dentro de caixa, muita fita, nós. Cuidado: nada de vidro nem de objeto cortante",
          "Infância. Algo que lembre o tempo de escola da pessoa: um doce antigo, um jogo, um brinquedo da época. Cuidado: descubra a idade antes de escolher a década",
        ],
      },
      {
        heading: "Como fazer o grupo aceitar o tema",
        paragraphs: [
          "Não pergunte “alguém tem ideia de tema?”, porque a conversa morre ali. Leve três opções prontas e abra uma enquete no WhatsApp com prazo de um dia. Se empatar, quem organiza decide.",
          "Uma mensagem para copiar: “Este ano o amigo secreto vai ter tema! Votem até amanhã: 1) Livro, 2) Comida da minha terra, 3) Mesma letra. O valor é até R$ 50 em qualquer um deles.”",
        ],
      },
      {
        heading: "Escreva a regra em uma frase",
        paragraphs: [
          "Tema confuso gera presente fora do tema. Se você não consegue explicar em uma frase, simplifique. “Presente sustentável” deixa dúvida; “presente usado ou feito por você” todo mundo entende.",
          "Coloque a frase no recado do grupo e repita no lembrete da semana da troca. Defina também o que acontece se alguém fugir do tema. A melhor punição é leve: a pessoa lava a louça ou canta uma música.",
        ],
      },
      {
        heading: "Combine a revelação com o tema",
        paragraphs: ["Pequenos ajustes deixam a hora da troca mais especial:"],
        bullets: [
          "Livro: quem dá lê a dedicatória em voz alta antes de entregar",
          "Comida da minha terra: todo mundo abre na mesa e prova junto",
          "Feito à mão: a pessoa que recebeu tenta adivinhar quem fez",
          "Embrulho impossível: marque no cronômetro quem demora mais para abrir",
          "Infância: cada um leva uma foto de criança e o grupo adivinha de quem é",
        ],
      },
      {
        heading: "Quando é melhor não ter tema",
        paragraphs: [
          "Se é a primeira vez do grupo, se muita gente vai entrar em cima da hora ou se há crianças pequenas, faça o amigo secreto simples, com lista de desejos. Tema é um tempero: funciona melhor quando todo mundo já conhece a brincadeira.",
        ],
      },
    ],
  },
];
