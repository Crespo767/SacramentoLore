export type Faction = {
  slug: string;
  name: string;
  type: 'gangue' | 'instituição' | 'ameaça' | 'autoridade' | 'religião' | 'criminosos';
  summary: string;
  tags: string[];
};

export const factions: Faction[] = [
  { slug: 'pavio-curto', name: 'Pavio Curto', type: 'gangue', summary: 'Bando explosivo de bandoleiros conhecidos por sequestros e assaltos a trens.', tags: ['bandoleiros', 'trem'] },
  { slug: 'bandoleira-escarlate', name: 'Bandoleira Escarlate', type: 'gangue', summary: 'Gangue formada por mulheres pistoleiras. Marcam alvos com um lenço vermelho.', tags: ['gangue', 'pistoleiras'] },
  { slug: 'seis-balas', name: 'Comando das Seis Balas', type: 'autoridade', summary: 'Força paramilitar baseada em BH. Lei à bala, sem perguntas.', tags: ['paramilitar', 'lei'] },
  { slug: 'curupira', name: 'Curupira', type: 'ameaça', summary: 'Grupo guerrilheiro que opera nas matas. Defendem terras indígenas e camponeses.', tags: ['guerrilha', 'mata'] },
  { slug: 'sagrados', name: 'Os Sagrados', type: 'religião', summary: 'Ordem religiosa militante. Pregam fé, mas carregam pólvora consagrada.', tags: ['religião', 'fé'] },
  { slug: 'celestes', name: 'Os Celestes', type: 'religião', summary: 'Seita mística que vê sinais nas estrelas e nas cartas.', tags: ['mística', 'cartas'] },
  { slug: 'lei', name: 'A "Lei"', type: 'autoridade', summary: 'Xerifes, delegados e juízes. Justiça por aqui depende de quem paga melhor.', tags: ['xerife'] },
  { slug: 'canalhas', name: 'Canalhas e Patifes', type: 'criminosos', summary: 'Coletivo solto de pequenos malfeitores, vigaristas e ladrões de galinha.', tags: ['vigaristas'] },
];
