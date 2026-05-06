import fuga from '@/assets/trilha-fuga.jpg';
import vinganca from '@/assets/trilha-vinganca.jpg';
import divida from '@/assets/trilha-divida.jpg';
import remorso from '@/assets/trilha-remorso.jpg';
import ambicao from '@/assets/trilha-ambicao.jpg';
import recomeco from '@/assets/trilha-recomeco.jpg';

export type Trail = { slug: string; name: string; image: string; premise: string; steps: string[] };

export const trails: Trail[] = [
  { slug: 'fuga', name: 'Fuga', image: fuga, premise: 'Acabei de escapar da cadeia, dos Sagrados ou de outra gangue. Há uma boa recompensa pela minha cabeça.', steps: [
    'Usar minha condição de procurado para ajudar a gangue.',
    'Causar problemas para minha gangue ao menos três vezes por ser procurado.',
    'Sacrificar algo ou alguém importante em nome da minha liberdade.',
    'Livrar-me do pior caçador de recompensas atrás da minha cabeça.',
    'Juntar o dinheiro necessário para pagar o preço pela minha cabeça.',
    'Eliminar minha situação de procurado pagando a dívida ou lidando com as autoridades.',
  ]},
  { slug: 'vinganca', name: 'Vingança', image: vinganca, premise: 'Preciso me vingar de alguém que assassinou ou sequestrou meu povo, família ou terras.', steps: [
    'Causar problemas para minha gangue ao menos três vezes por causa da vingança.',
    'Encontrar e ajudar a última vítima do alvo.',
    'Ir até o último local onde o alvo foi avistado.',
    'Resolver outro problema causado pelo alvo.',
    'Encontrar o paradeiro do alvo e desafiá-lo para um duelo.',
    'Vencer o duelo e completar a vingança.',
  ]},
  { slug: 'divida', name: 'Dívida', image: divida, premise: 'Tenho uma dívida com uma gangue, político ou bandido poderoso. Devo quitá-la ou pagarei com a vida.', steps: [
    'Esconder dinheiro da minha gangue para pagar a dívida.',
    'Causar problemas para minha gangue ao menos três vezes por causa da dívida.',
    'Encontrar um trabalho que dê muito dinheiro, mas seja mais arriscado que o normal.',
    'Juntar metade do valor da dívida ou conseguir um desconto.',
    'Roubar ou enganar alguém que amo para conseguir mais dinheiro.',
    'Pagar minha dívida.',
  ]},
  { slug: 'remorso', name: 'Remorso', image: remorso, premise: 'Cometi um crime impensável contra minha gangue, família ou povo.', steps: [
    'Adotar uma conduta punitiva como não matar, não roubar ou não andar a cavalo.',
    'Reencontrar aqueles que sofreram por minha causa e fazer um serviço importante para eles.',
    'Causar problemas para minha gangue ao menos três vezes por causa do remorso.',
    'Encontrar uma forma de compensar os afetados.',
    'Sacrificar posses, vida atual ou alguém importante para conseguir perdão.',
    'Expiar o remorso e viver com o coração mais leve.',
  ]},
  { slug: 'ambicao', name: 'Ambição', image: ambicao, premise: 'Vou me tornar o maior, melhor ou mais rápido duelista, jogador ou bandido do Oeste Selvagem.', steps: [
    'Encontrar três rivais para duelar, jogar ou enfrentar.',
    'Causar problemas para minha gangue ao menos três vezes por causa da ambição.',
    'Fazer ao menos três grandes nomes conhecerem minha reputação.',
    'Perder alguém importante por causa da ambição (não pode ser o primeiro passo).',
    'Fazer amizade com um rival, xerife ou bandido com a mesma ambição.',
    'Vencer o duelo, jogo ou combate e tornar-me uma lenda.',
  ]},
  { slug: 'recomeco', name: 'Recomeço', image: recomeco, premise: 'Já fui um grande bandido, xerife ou caçador no passado, mas me aposentei e perdi minha honra.', steps: [
    'Realizar uma façanha que prove para minha gangue que ainda posso ser útil.',
    'Encontrar alguém do passado que ainda se lembre da minha reputação.',
    'Aprender ao menos duas novas habilidades.',
    'Causar problemas para minha gangue ao menos três vezes pela busca por recomeço.',
    'Repetir duas façanhas tão épicas quanto as do passado.',
    'Recuperar minha honra, glória e fama.',
  ]},
];
