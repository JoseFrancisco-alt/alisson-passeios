/* Alisson Passeios · Alagoas — conteúdo editável
   WHATS: só números, com DDI e DDD (ex.: "5582999999999"). Vazio = o WhatsApp abre pra escolher o contato.
   preco: número (ex.: 160) mostra "R$ 160 por pessoa"; null mostra "Valor de temporada no WhatsApp". */
window.SITE = {
  WHATS: "5582994324315",
  INSTAGRAM: "_alissonjr76",
  nome: "Alisson",
  marca: "Alisson Passeios",
  cidade: "Maceió · Alagoas"
};

/* km: distância aproximada de Maceió pela orla (negativo = litoral sul). */
window.PASSEIOS = [
  {
    id: "pajucara", tags: ["piscinas","barco"], nome: "Piscinas naturais de Pajuçara", curto: "Pajuçara", km: 0, regiao: "Maceió",
    destaque: true, preco: null,
    fotos: ["pajucara-1", "pajucara-2", "pajucara-3", "pajucara-4"],
    resumo: "A jangada parte da orla de Pajuçara e percorre aproximadamente 2 km mar adentro até os arrecifes de corais. Peixinhos, corais e águas cristalinas nas piscinas naturais.",
    horario: "Saída conforme a maré baixa",
    inclui: ["jangadeiro"],
    destaques: ["Travessia de jangada a motor", "Bancos de areia", "Peixes de perto"],
    roteiro: [
      ["Maré baixa", "Encontro na orla de Pajuçara"],
      ["Travessia", "Jangada a motor até as piscinas naturais"],
      ["No mar", "Banho, fotos e os peixinhos em volta"],
      ["Volta", "Retorno de jangada pra orla"]
    ],
    obs: "O horário muda todo dia: a jangada só sai quando a maré está baixa."
  },
  {
    id: "gunga", tags: ["praia"], embarque: "07:00", nome: "Praia do Gunga", curto: "Gunga", km: -45, regiao: "Roteiro · litoral sul",
    preco: null,
    fotos: ["gunga-1", "gunga-2"],
    resumo: "O mirante do coqueiral, as falésias coloridas e o mar de duas cores do litoral sul, com paradas no Francês e na Barra de São Miguel.",
    horario: "Embarque 7h00–7h30 · retorno 15h00",
    inclui: ["transporte", "guia", "apoio"],
    apoio: "Restaurante Kokal: cadeiras, guarda-sóis, banheiros e duchas.",
    roteiro: [
      ["7h00", "Buscamos você no hotel"],
      ["Parada", "15 min na Praia do Francês pras fotos"],
      ["Gunga", "Dia na praia com apoio no Restaurante Kokal"],
      ["Volta", "Parada na Barra de São Miguel"],
      ["15h00", "Retorno aos hotéis"]
    ],
    obs: "A ordem das paradas pode mudar conforme o tempo."
  },
  {
    id: "maragogi", tags: ["piscinas","barco"], nome: "Maragogi", curto: "Maragogi", km: 130, regiao: "Litoral norte",
    preco: null,
    fotos: ["maragogi-1", "maragogi-2"],
    resumo: "Catamarã de cerca de 3 horas até as piscinas naturais e o Caminho de Moisés, saindo do beach club na Praia de Barra Grande.",
    horario: "Horário a verificar: muda conforme a maré. Confirme no WhatsApp.",
    inclui: ["transporte", "guia", "catamara"],
    apoio: "Beach Club Sonhos de Maragogi: restaurante, banheiros e chuveiros.",
    taxa: "Day use do beach club: R$ 30 por pessoa, pago no local.",
    roteiro: [
      ["A verificar", "Embarque no hotel (horário conforme a maré)"],
      ["Barra Grande", "Chegada ao Beach Club Sonhos de Maragogi"],
      ["Catamarã", "≈3 h: piscinas naturais e Caminho de Moisés"],
      ["15h00", "Retorno aos hotéis"]
    ],
    obs: "O Caminho de Moisés só aparece se a maré deixar."
  },
  {
    id: "milagres", tags: ["beachclub"], embarque: "06:30", nome: "São Miguel dos Milagres", curto: "Milagres", km: 100, regiao: "Litoral norte",
    preco: null,
    fotos: ["milagres-1", "milagres-2"],
    resumo: "Um dia na Praia de Porto da Rua, no beach club Sonhos de Milagres: piscina, espreguiçadeiras e mar verde-claro na frente.",
    horario: "Embarque 6h30–7h00 · retorno 15h00",
    inclui: ["transporte", "guia"],
    apoio: "Sonhos de Milagres: piscina, cadeiras e guarda-sóis, banheiros e duchas.",
    taxa: "Entrada do beach club: R$ 50 por pessoa, paga no local.",
    roteiro: [
      ["6h30", "Embarque no hotel"],
      ["Porto da Rua", "Beach club Sonhos de Milagres, de frente pro mar"],
      ["15h00", "Retorno aos hotéis"]
    ]
  },
  {
    id: "frances", tags: ["praia"], nome: "Praia do Francês", curto: "Francês", km: -22, regiao: "Marechal Deodoro",
    preco: null,
    fotos: ["frances-1", "frances-4", "frances-2", "frances-3"],
    resumo: "Mar calmo protegido pelos arrecifes de um lado, ondas do outro, barracas coloridas na areia e o letreiro Eu ❤ Francês.",
    inclui: ["transporte", "guia"],
    destaques: ["Arrecifes", "Barracas na areia", "Letreiro pra foto"]
  },
  {
    id: "paripueira", tags: ["piscinas","beachclub"], nome: "Paripueira", curto: "Paripueira", km: 30, regiao: "Litoral norte",
    preco: null,
    fotos: ["paripueira-1", "paripueira-2"],
    resumo: "Piscinas naturais de água calma e o Mar & Cia Beach Bar como base: praia, lojas, banheiros, duchas e saída dos barcos.",
    inclui: ["transporte", "guia", "apoio"],
    apoio: "Mar & Cia Beach Bar: praia, lojas, banheiros, duchas e barcos."
  },
  {
    id: "hibiscus", tags: ["beachclub","criancas"], nome: "Hibiscus Beach Club", curto: "Hibiscus", km: 23, regiao: "Ipioca · Maceió",
    preco: null,
    fotos: ["hibiscus-1", "hibiscus-2", "hibiscus-3"],
    resumo: "Beach club no litoral norte de Maceió, com mesas na areia debaixo dos coqueiros e parque aquático pra criançada.",
    inclui: ["transporte", "guia"],
    destaques: ["Mesas na areia", "Parque aquático kids"]
  },
  {
    id: "marape", tags: ["dunas","praia"], nome: "Dunas de Marapé", curto: "Marapé", km: -75, regiao: "Jequiá da Praia",
    preco: null,
    fotos: ["marape-1", "marape-2"],
    resumo: "Onde o rio encontra o mar: dunas, coqueiral e duas praias separadas pela foz. Na placa da entrada: “o paraíso existe e ele é aqui”.",
    inclui: ["transporte", "guia"]
  },
  {
    id: "ilhas", tags: ["barco"], nome: "Passeio das 9 Ilhas", curto: "9 Ilhas", km: -20, regiao: "Lagoas de Marechal",
    preco: null,
    fotos: ["ilhas-1", "ilhas-2"],
    resumo: "Barco pelas lagoas, passando entre as ilhas, com o pôr do sol na volta.",
    inclui: ["guia"],
    destaques: ["Barco nas lagoas", "Pôr do sol"]
  },
  {
    id: "foz", tags: ["barco","dunas"], nome: "Foz do Rio São Francisco", curto: "Foz", km: -140, regiao: "Piaçabuçu",
    preco: null,
    fotos: ["foz-1", "foz-2"],
    resumo: "Barco pelo Velho Chico até onde ele encontra o mar, com caminhada pelas dunas de areia dourada.",
    inclui: ["transporte", "guia"],
    destaques: ["Barco no rio", "Dunas"]
  }
];

window.CATEGORIAS = {
  piscinas: "Piscinas naturais", beachclub: "Beach club", barco: "Barco e jangada",
  praia: "Praias", dunas: "Dunas", criancas: "Com crianças"
};

window.INCLUI = {
  transporte: ["Transporte", "Busca e volta no hotel"],
  guia: ["Acompanhamento", "Da agência, do começo ao fim"],
  jangadeiro: ["Jangadeiro junto", "Do embarque até a volta pra orla"],
  apoio: ["Ponto de apoio", "Banheiro, ducha e sombra"],
  catamara: ["Catamarã", "Passeio de ≈3 horas"]
};
