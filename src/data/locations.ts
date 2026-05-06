export type Location = {
  slug: string;
  name: string;
  type: 'cidade' | 'povoado' | 'regiao' | 'perigo' | 'lenda' | 'territorio';
  summary: string;
  tags: string[];
};

export const locations: Location[] = [
  { slug: 'belo-horizonte', name: 'Belo Horizonte', type: 'cidade', summary: 'Maior cidade do Oeste e fronteira entre civilização e caos. Coração ferroviário, comercial e político da região.', tags: ['capital', 'fronteira', 'ferrovia'] },
  { slug: 'sacramento', name: 'Sacramento', type: 'cidade', summary: 'Cidade que dá nome ao vale e ao próprio universo. Lugar de fé, sangue e contradições.', tags: ['fé', 'vale'] },
  { slug: 'bom-fim', name: 'Bom Fim', type: 'cidade', summary: 'Povoado marcado pela passagem de tropeiros e bandoleiros. Bom para começar, ruim para terminar.', tags: ['povoado'] },
  { slug: 'tupaciguara', name: 'Tupaciguara', type: 'cidade', summary: 'Cercada pela Mata, esconde mais segredos do que casas. Indígenas, caçadores e foras-da-lei.', tags: ['mata', 'fronteira'] },
  { slug: 'aracuai', name: 'Araçuaí', type: 'cidade', summary: 'Terra de garimpo e disputas. Quem chega rico costuma sair pobre — ou enterrado.', tags: ['garimpo'] },
  { slug: 'santo-ozorio', name: 'Santo Ozório', type: 'povoado', summary: 'Vilarejo religioso ao norte. Os Sagrados têm influência forte por aqui.', tags: ['religião', 'sagrados'] },
  { slug: 'varginha', name: 'Varginha', type: 'povoado', summary: 'Pequeno entreposto entre Sacramento e o litoral do norte.', tags: ['entreposto'] },
  { slug: 'maria-da-fe', name: 'Maria da Fé', type: 'povoado', summary: 'Vila erguida ao redor de uma capela. A fé é forte, o frio é mais.', tags: ['frio', 'capela'] },
  { slug: 'araguari', name: 'Araguari', type: 'cidade', summary: 'Porta de entrada para o Leste. Comércio aquecido e olhares desconfiados.', tags: ['comércio'] },
  { slug: 'serra-saudade', name: 'Serra da Saudade', type: 'regiao', summary: 'Montanhas onde se enterra mais lembrança que gente.', tags: ['serra'] },
  { slug: 'desemboque', name: 'Vila de Desemboque', type: 'povoado', summary: 'Onde os rios se encontram e os destinos se separam.', tags: ['rio'] },
  { slug: 'floresta-cipo', name: 'Floresta do Cipó', type: 'regiao', summary: 'Mata densa, antiga e malassombrada. Pouca gente sai por onde entrou.', tags: ['floresta', 'perigo'] },
  { slug: 'floresta-ceu', name: 'Floresta do Céu', type: 'regiao', summary: 'Árvores tão altas que parecem segurar o firmamento.', tags: ['floresta'] },
  { slug: 'chapada-morto', name: 'Chapada do Morto', type: 'perigo', summary: 'Planalto árido onde o vento traz nomes esquecidos.', tags: ['árido', 'lenda'] },
  { slug: 'zoi-deus', name: 'Zoí de Deus', type: 'lenda', summary: 'Formação rochosa que parece um olho. Dizem que ele te observa de volta.', tags: ['lenda', 'rocha'] },
  { slug: 'vale-sacramento', name: 'Vale do Sacramento', type: 'regiao', summary: 'Vale fértil e disputado, dominado pelas guerras do carvão e do ferro.', tags: ['vale', 'guerra'] },
  { slug: 'aguas-polvora', name: 'Águas de Pólvora', type: 'regiao', summary: 'Rio com gosto metálico. Beber pouco é remédio, beber muito é veneno.', tags: ['rio'] },
  { slug: 'mata-tupaciguara', name: 'Mata de Tupaciguara', type: 'regiao', summary: 'Mata fechada que protege e devora a vila vizinha.', tags: ['mata'] },
  { slug: 'sertao-fungos', name: 'Sertão de Fungos', type: 'perigo', summary: 'Solo úmido onde brotam cogumelos do tamanho de homens. Algumas dessas coisas se mexem.', tags: ['fungo', 'estranho'] },
  { slug: 'ravina-vermelha', name: 'Ravina Vermelha', type: 'regiao', summary: 'Cânion de terra vermelha onde gangues marcam território com sangue.', tags: ['gangue'] },
  { slug: 'reta-ventos', name: 'Reta dos Ventos', type: 'regiao', summary: 'Estrada longa e plana, perfeita para emboscadas e perseguições a cavalo.', tags: ['estrada'] },
  { slug: 'baixada-sao-jose', name: 'Baixada de São José', type: 'regiao', summary: 'Terras baixas, alagadiças, onde a febre é mais comum que a justiça.', tags: ['pântano'] },
  { slug: 'rio-sucuri', name: 'Rio Sucuri', type: 'regiao', summary: 'Rio sinuoso e profundo. Tem coisa lá embaixo que ninguém quer ver.', tags: ['rio', 'perigo'] },
  { slug: 'baia-bh', name: 'Baía de BH', type: 'regiao', summary: 'Porto natural movimentado, cheio de mercadorias e contrabandos.', tags: ['porto'] },
  { slug: 'costa-sepulcro', name: 'Costa do Sepulcro', type: 'perigo', summary: 'Costa rochosa onde mais navios afundaram que zarparam.', tags: ['costa'] },
  { slug: 'ilha-sepulcro', name: 'Ilha do Sepulcro', type: 'lenda', summary: 'Ilha proibida ao largo da costa. Quem volta, volta diferente.', tags: ['ilha', 'lenda'] },
  { slug: 'montanha-gelo', name: 'Montanha de Gelo', type: 'regiao', summary: 'Pico isolado e congelado mesmo no verão. Refúgio de eremitas e fugitivos.', tags: ['frio', 'montanha'] },
  { slug: 'alto-friaca', name: 'Alto da Friaca', type: 'regiao', summary: 'Planalto gelado. O ar corta como faca cega.', tags: ['frio'] },
  { slug: 'deserto-mucuri', name: 'Deserto de Mucuri', type: 'perigo', summary: 'Areia, sede e silêncio. Só os mais teimosos atravessam.', tags: ['deserto'] },
  { slug: 'trincheira-carvao', name: 'Trincheira do Carvão', type: 'territorio', summary: 'Cicatriz da Guerra do Carvão. Minas exauridas viraram esconderijos.', tags: ['guerra', 'mina'] },
  { slug: 'selvageria', name: 'A Selvageria', type: 'territorio', summary: 'O nome que se dá a tudo que ainda não foi domado pelo trem ou pela bala.', tags: ['fronteira'] },
];
