import hero from '@/assets/hero.jpg';
import mapaOeste from '@/assets/mapa-oeste.jpg';
import mapaBH from '@/assets/mapa-bh.jpg';
import trilhaCover from '@/assets/trilha-cover.jpg';
import fuga from '@/assets/trilha-fuga.jpg';
import vinganca from '@/assets/trilha-vinganca.jpg';
import divida from '@/assets/trilha-divida.jpg';
import remorso from '@/assets/trilha-remorso.jpg';
import ambicao from '@/assets/trilha-ambicao.jpg';
import recomeco from '@/assets/trilha-recomeco.jpg';

export type Gallery = { src: string; category: string; title: string };

export const galleryItems: Gallery[] = [
  { src: hero, category: 'Capas', title: 'Pôr do Sol no Oeste' },
  { src: mapaOeste, category: 'Mapas', title: 'Mapa do Oeste Selvagem' },
  { src: mapaBH, category: 'Mapas', title: 'Mapa de Belo Horizonte' },
  { src: trilhaCover, category: 'Trilhas', title: 'Capa - Trilhas de Redenção' },
  { src: fuga, category: 'Trilhas', title: 'Trilha da Fuga' },
  { src: vinganca, category: 'Trilhas', title: 'Trilha da Vingança' },
  { src: divida, category: 'Trilhas', title: 'Trilha da Dívida' },
  { src: remorso, category: 'Trilhas', title: 'Trilha do Remorso' },
  { src: ambicao, category: 'Trilhas', title: 'Trilha da Ambição' },
  { src: recomeco, category: 'Trilhas', title: 'Trilha do Recomeço' },
];

export const galleryCategories = ['Todos', 'Capas', 'Mapas', 'Trilhas'];
