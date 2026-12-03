export type Photo = { file: string; alt: string; position?: string }

export const photos = {
  dolomites: { file: 'dolomitas', alt: 'Representação dos picos de Seceda ao amanhecer', position: '63% center' },
  coast: { file: 'italia', alt: 'Casas de Positano sobre as falésias da Costa Amalfitana', position: '54% center' },
  kyoto: { file: 'japao', alt: 'Pagode tradicional entre as ruas de Kyoto', position: '52% center' },
  maldives: { file: 'maldivas', alt: 'Vilas sobre o mar turquesa nas Maldivas' },
  iceland: { file: 'islandia', alt: 'Cascata islandesa entre encostas cobertas de vegetação', position: '56% center' },
  swiss: { file: 'suica', alt: 'Vilarejo suíço abaixo dos paredões de Lauterbrunnen' },
  greece: { file: 'grecia', alt: 'Vila branca de Oia sobre o mar Egeu' },
  lake: { file: 'braies', alt: 'Barcos de madeira no lago de Braies, cercado por montanhas' },
  tuscany: { file: 'toscana', alt: 'Ciprestes e colinas no interior da Toscana' },
  zermatt: { file: 'zermatt', alt: 'Lago de montanha refletindo o Matterhorn' },
  japanGarden: { file: 'jardim-japao', alt: 'Jardim e arquitetura tradicional em Kyoto' },
  island: { file: 'atol', alt: 'Vista aérea de uma ilha cercada pela lagoa das Maldivas' },
  icelandCoast: { file: 'costa-islandia', alt: 'Praia de areia preta na costa da Islândia' },
  greeceSea: { file: 'mar-grecia', alt: 'Mar Egeu visto de Santorini' },
  dolomitesTrail: { file: 'trilha-dolomitas', alt: 'Trilha nas encostas douradas de Seceda' },
  icelandGlacier: { file: 'geleira-islandia', alt: 'Geleira Svínafellsjökull entre encostas vulcânicas' },
  maldivesRetreat: { file: 'retiro-maldivas', alt: 'Praia tranquila e bangalôs à beira-mar nas Maldivas' },
  italianVillage: { file: 'vila-toscana', alt: 'Rua de pedra entre casas de um vilarejo italiano' },
  icelandHighlands: { file: 'diario-islandia', alt: 'Cachoeira entre rochas cobertas de musgo no interior da Islândia' },
} satisfies Record<string, Photo>

export const slides = [
  { name: 'Dolomitas', country: 'Itália', coordinates: '46°36′ N   11°43′ E', photo: photos.dolomites },
  { name: 'Skógafoss', country: 'Islândia', coordinates: '63°31′ N   19°30′ O', photo: photos.iceland },
  { name: 'Maldivas', country: 'Oceano Índico', coordinates: '03°12′ N   73°13′ E', photo: photos.island },
]

export type Destination = {
  id: string
  name: string
  region: string
  category: string
  description: string
  details: string
  gallery: Photo[]
  ideas: string[]
}

export const destinations: Destination[] = [
  {
    id: 'italia', name: 'Itália', region: 'Europa', category: 'Cultura & Gastronomia',
    description: 'Entre paisagens mediterrâneas, cidades históricas e sabores inesquecíveis.',
    details: 'Combine dias à beira do Tirreno com mercados, vinícolas e estradas rurais. Na Costa Amalfitana, reserve tempo para caminhar entre as vilas. Na Toscana, escolha uma base e explore os arredores sem trocar de hospedagem a cada noite.',
    gallery: [photos.coast, photos.tuscany, photos.lake],
    ideas: ['Caminhar entre vilas da Costa Amalfitana', 'Visitar um produtor de azeite na Toscana', 'Explorar trilhas junto aos lagos dos Dolomitas'],
  },
  {
    id: 'japao', name: 'Japão', region: 'Ásia', category: 'Cultura & Descobertas',
    description: 'Uma jornada entre tradições milenares e o futuro.',
    details: 'Viaje de trem entre bairros movimentados, jardins e pequenas cidades. Uma boa forma de descobrir o Japão é alternar dias de museus e mercados com manhãs dedicadas a um único bairro.',
    gallery: [photos.kyoto, photos.japanGarden],
    ideas: ['Caminhar pelo distrito de Higashiyama em Kyoto', 'Descobrir pequenos restaurantes em Osaka', 'Reservar uma noite em um ryokan'],
  },
  {
    id: 'maldivas', name: 'Maldivas', region: 'Oceano Índico', category: 'Relaxamento & Exclusividade',
    description: 'Águas cristalinas, tranquilidade e experiências paradisíacas.',
    details: 'A escolha do atol muda o ritmo da viagem. Uma ilha com recife próximo permite entrar na água direto da praia. Uma base com deslocamentos mais curtos pode deixar mais tempo livre para descansar.',
    gallery: [photos.maldives, photos.island],
    ideas: ['Fazer snorkel com um guia local', 'Navegar em um dhoni ao entardecer', 'Conhecer a cozinha de uma ilha habitada'],
  },
  {
    id: 'islandia', name: 'Islândia', region: 'Europa', category: 'Natureza & Aventura',
    description: 'Paisagens surreais, cachoeiras e natureza em sua forma mais impressionante.',
    details: 'As paisagens da costa sul mudam entre cachoeiras, planícies vulcânicas e praias escuras. Monte um roteiro com margem para o clima e escolha passeios guiados para áreas glaciais.',
    gallery: [photos.icelandHighlands, photos.iceland, photos.icelandCoast],
    ideas: ['Explorar as cachoeiras da costa sul', 'Caminhar sobre uma geleira com guia', 'Reservar uma tarde para banhos geotérmicos'],
  },
  {
    id: 'suica', name: 'Suíça', region: 'Europa', category: 'Montanhas & Sofisticação',
    description: 'Vilarejos encantadores e cenários alpinos inesquecíveis.',
    details: 'Planeje uma travessia alpina de trem, com tempo para descer em vilarejos e percorrer os vales a pé. Em Zermatt, programe os mirantes de acordo com a visibilidade e deixe um dia flexível.',
    gallery: [photos.swiss, photos.zermatt],
    ideas: ['Percorrer o vale de Lauterbrunnen a pé', 'Subir aos mirantes de Zermatt', 'Fazer uma viagem panorâmica de trem'],
  },
  {
    id: 'grecia', name: 'Grécia', region: 'Europa', category: 'História & Mar',
    description: 'Casas brancas, águas azuis e paisagens mediterrâneas.',
    details: 'Divida a viagem entre a história de Atenas e o ritmo das ilhas. Reserve dias livres para descobrir praias, visitar uma vinícola e sentar à mesa em uma taverna depois de caminhar pelas vilas.',
    gallery: [photos.greece, photos.greeceSea],
    ideas: ['Caminhar entre Fira e Oia', 'Visitar o sítio arqueológico de Akrotiri', 'Navegar pela caldeira de Santorini'],
  },
]

export const experiences = [
  { title: 'Natureza & Aventura', description: 'Trilhas alpinas, paisagens vulcânicas e tempo ao ar livre. Explore com guias locais e escolha percursos no seu ritmo.', photo: photos.zermatt },
  { title: 'Luxo & Bem-estar', description: 'Ilhas tranquilas, hospedagens com privacidade e dias com tempo para descansar. Escolha o que faz você se sentir à vontade.', photo: photos.maldivesRetreat },
  { title: 'Cultura & Gastronomia', description: 'Mercados, mesas de produtores e bairros que merecem ser percorridos a pé. Conheça os lugares pelas pessoas que vivem ali.', photo: photos.tuscany },
  { title: 'Viagens Românticas', description: 'Uma ilha no seu ritmo, um jantar com vista ou uma jornada de trem a dois. Encontre o cenário para um tempo compartilhado.', photo: photos.greeceSea },
]

export const articles = [
  {
    title: 'Itália além dos cartões-postais', category: 'Cultura & Gastronomia', readingTime: '2 min de leitura',
    description: 'Mercados de bairro, estradas secundárias e o prazer de ficar um pouco mais.',
    photo: photos.italianVillage,
    body: [
      { heading: 'Uma manhã no mercado', text: 'Antes de decidir o que visitar, descubra onde o bairro faz compras. Chegue cedo, observe o que ocupa as bancas e pergunte como se prepara o que você não conhece. Uma resposta pode render mais do que uma lista de restaurantes. Se estiver em uma hospedagem com cozinha, escolha dois ou três ingredientes e faça o almoço voltar da feira junto com você.' },
      { heading: 'A melhor estrada pode ser a mais lenta', text: 'Na Toscana, escolha uma base e desenhe pequenos trajetos pelo mapa. Uma estrada entre Pienza e as vilas vizinhas já permite ver como as colinas mudam com a luz. Reserve uma visita a um produtor e deixe o resto da tarde livre. Assim, uma conversa longa ou uma parada para fotografar cabem naturalmente no dia.' },
      { heading: 'Volte ao mesmo lugar', text: 'Tome café na mesma rua em duas manhãs diferentes. Na segunda visita, fica mais fácil reparar em quem abre a loja primeiro, em onde bate o sol ou no que muda no balcão. São detalhes pequenos, mas ajudam a lembrar de um lugar como ele era quando você esteve lá.' },
    ],
  },
  {
    title: 'Japão: entre tradição e modernidade', category: 'Cultura & Descobertas', readingTime: '2 min de leitura',
    description: 'Entre estações movimentadas e jardins silenciosos, uma viagem que muda de ritmo a cada bairro.',
    photo: photos.japanGarden,
    body: [
      { heading: 'Um bairro antes de toda a cidade', text: 'Comece por Higashiyama, em Kyoto, e reserve a manhã para andar entre ruas estreitas, lojas de cerâmica e caminhos que sobem em direção aos templos. Evite atravessar a cidade para encaixar mais um endereço. Quando o roteiro deixa espaço, é mais fácil notar os materiais das fachadas e a maneira como uma rua movimentada vira, de repente, uma passagem silenciosa.' },
      { heading: 'O tempo dentro de um jardim', text: 'Entre em um jardim com disposição para parar. Escolha um banco, mude de lugar e repare como pedras, água e árvores orientam o olhar. Se chover, aproveite a mudança de luz. Os jardins oferecem um ritmo que cabe bem entre dias de trem, museus e mercados.' },
      { heading: 'Passeie também sem mapa', text: 'Em uma cidade grande, escolha uma estação de referência e caminhe algumas quadras em cada direção. Termine em um pequeno restaurante ou em uma livraria. Ter um caminho simples de volta ajuda a deixar as descobertas decidirem o resto da tarde.' },
    ],
  },
  {
    title: 'Islândia: uma jornada pela natureza', category: 'Natureza & Aventura', readingTime: '2 min de leitura',
    description: 'O vento, a água e as paisagens que pedem tempo para serem vistas.',
    photo: photos.icelandGlacier,
    body: [
      { heading: 'A costa sul em dias curtos', text: 'Divida o caminho em trechos e faça de cada parada um destino. Um dia pode girar em torno de Skógafoss e dos arredores. Em outro, reserve tempo para observar o encontro da areia escura com o mar. De um trecho a outro, as cores e o som do vento mudam quase tanto quanto a paisagem.' },
      { heading: 'O clima entra no roteiro', text: 'Consulte a previsão local e deixe espaço para mudar a ordem das visitas. Em praias, siga a sinalização e observe o mar a partir das áreas indicadas. Se a ideia for caminhar em uma geleira, combine com um guia local e confira as condições antes da saída.' },
      { heading: 'O que cabe entre duas paradas', text: 'Programe uma tarde para água quente, um café ou uma caminhada curta. Em viagens com grandes paisagens, os intervalos ajudam a perceber o quanto já mudou desde a manhã. Deixar alguns dias em aberto também permite voltar a um lugar quando o tempo melhora.' },
    ],
  },
]

export type Article = (typeof articles)[number]
