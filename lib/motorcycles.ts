export interface Motorcycle {
  id: string;
  name: string;
  brand: string;
  category: string;
  categoryLabel: string;
  price: string;
  year: number;
  image: string;
  specs: {
    engine: string;
    power: string;
    torque: string;
    weight: string;
    topSpeed: string;
  };
  description: string;
  badge?: string;
}

export const motorcycles: Motorcycle[] = [
  {
    id: "bmw-s1000rr",
    name: "S1000RR",
    brand: "BMW",
    category: "supersport",
    categoryLabel: "Superesportiva",
    price: "R$ 129.900",
    year: 2024,
    image: "/images/bmw-s1000rr.png",
    specs: {
      engine: "999cc 4-cilindros",
      power: "210 cv",
      torque: "113 Nm",
      weight: "197 kg",
      topSpeed: "299+ km/h",
    },
    description:
      "O controle absoluto nas suas mãos. A S1000RR redefine os limites do possível — tecnologia de MotoGP para as ruas.",
    badge: "Mais Vendida",
  },
  {
    id: "honda-cb1000r",
    name: "CB1000R",
    brand: "Honda",
    category: "neo-sports",
    categoryLabel: "Neo Sports Café",
    price: "R$ 74.900",
    year: 2024,
    image: "/images/honda-cb1000r.png",
    specs: {
      engine: "998cc 4-cilindros",
      power: "145 cv",
      torque: "104 Nm",
      weight: "212 kg",
      topSpeed: "250+ km/h",
    },
    description:
      "Design que corta o ar antes mesmo de acelerar. A CB1000R funde elegância urbana com performance de alta octanagem.",
    badge: "Destaque",
  },
  {
    id: "honda-africa-twin",
    name: "Africa Twin",
    brand: "Honda",
    category: "adventure",
    categoryLabel: "Big Trail / Adventure",
    price: "R$ 89.900",
    year: 2024,
    image: "/images/africa-twin.png",
    specs: {
      engine: "1084cc 2-cilindros",
      power: "102 cv",
      torque: "105 Nm",
      weight: "226 kg",
      topSpeed: "220+ km/h",
    },
    description:
      "Sem fronteiras, sem limites. A Africa Twin nasceu para conquistar qualquer terreno — do asfalto ao desconhecido.",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Rafael Monteiro",
    city: "Rio de Janeiro, RJ",
    moto: "BMW S1000RR",
    rating: 5,
    text: "A experiência de comprar na Tork Motors é única. O atendimento é impecável e a S1000RR mudou minha vida completamente. Não existe nada igual.",
    avatar: "RM",
  },
  {
    id: 2,
    name: "Gustavo Ferreira",
    city: "São Paulo, SP",
    moto: "Honda CB1000R",
    rating: 5,
    text: "Fiz o test ride e não tinha como não comprar. A equipe da Tork é apaixonada por motos tanto quanto eu. Serviço 5 estrelas do início ao fim.",
    avatar: "GF",
  },
  {
    id: 3,
    name: "Carlos Drummond",
    city: "Belo Horizonte, MG",
    moto: "Honda Africa Twin",
    rating: 5,
    text: "Cruzei o Brasil na Africa Twin que comprei aqui. A Tork Motors cuida de cada detalhe — da escolha da moto até a entrega. Recomendo sem hesitar.",
    avatar: "CD",
  },
  {
    id: 4,
    name: "Thiago Nascimento",
    city: "Curitiba, PR",
    moto: "BMW S1000RR",
    rating: 5,
    text: "Finalmente uma concessionária que trata o cliente como deveria. Processo de financiamento rápido, sem burocracia. A moto chegou impecável.",
    avatar: "TN",
  },
  {
    id: 5,
    name: "André Lopes",
    city: "Florianópolis, SC",
    moto: "Honda CB1000R",
    rating: 5,
    text: "Melhor investimento da minha vida. A CB1000R é uma obra de arte e a Tork Motors me ajudou a escolher o modelo perfeito para meu estilo.",
    avatar: "AL",
  },
];
