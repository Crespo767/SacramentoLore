export type Equip = { name: string; type: 'arma-fogo' | 'corpo-a-corpo' | 'protecao' | 'item' | 'explosivo' | 'montaria' | 'servico'; price: string; desc: string; tags: string[] };

export const equipment: Equip[] = [
  { name: 'Revólver Calibre .36', type: 'arma-fogo', price: '20 réis', desc: 'Revólver de seis tiros. O companheiro mais fiel do pistoleiro.', tags: ['comum'] },
  { name: 'Rifle de Repetição', type: 'arma-fogo', price: '60 réis', desc: 'Alcance longo, ideal para emboscadas e caçadas.', tags: ['longa'] },
  { name: 'Bacamarte', type: 'arma-fogo', price: '35 réis', desc: 'Curto alcance, dano brutal. Cospe pregos e ódio.', tags: ['curta'] },
  { name: 'Facão de Mato', type: 'corpo-a-corpo', price: '5 réis', desc: 'Corta caminho, lenha e gente.', tags: ['lâmina'] },
  { name: 'Punhal Escondido', type: 'corpo-a-corpo', price: '8 réis', desc: 'Pequeno, discreto, mortal.', tags: ['discreto'] },
  { name: 'Colete de Couro', type: 'protecao', price: '15 réis', desc: 'Proteção leve. Não impede balas, mas ajuda contra facadas.', tags: ['leve'] },
  { name: 'Cantil', type: 'item', price: '2 réis', desc: 'Indispensável no sertão. Água é vida.', tags: ['utilitário'] },
  { name: 'Baralho Marcado', type: 'item', price: '10 réis', desc: 'Discretamente marcado. Bônus em jogos — se ninguém perceber.', tags: ['jogo'] },
  { name: 'Dinamite', type: 'explosivo', price: '25 réis', desc: 'Cuidado com o pavio. Cuidado com o tempo. Cuidado.', tags: ['explosivo'] },
  { name: 'Cavalo Pampa', type: 'montaria', price: '80 réis', desc: 'Resistente, dócil. Bom para longas viagens.', tags: ['cavalo'] },
  { name: 'Mula de Carga', type: 'montaria', price: '40 réis', desc: 'Lenta, mas carrega o mundo nas costas.', tags: ['carga'] },
  { name: 'Pernoite na Pensão', type: 'servico', price: '3 réis', desc: 'Cama dura, sopa rala, mas teto.', tags: ['hospedagem'] },
  { name: 'Telegrama', type: 'servico', price: '1 real/palavra', desc: 'Mensagem rápida pelo Correspondências Oeste.', tags: ['comunicação'] },
];
