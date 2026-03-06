export type Product = {
  id: number;
  name: string;
  slug: string;
  category: string;
  price: number;
  image: string;
  badge: string;
  description: string;
  stock: number;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Whisky Johnnie Walker Black Label",
    slug: "whisky-johnnie-walker-black-label",
    category: "Whisky",
    price: 45.99,
    image:
      "https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=800&q=80",
    badge: "Más vendido",
    description:
      "Whisky premium con sabor intenso y elegante, ideal para ocasiones especiales.",
    stock: 12,
  },
  {
    id: 2,
    name: "Vodka Absolut Blue",
    slug: "vodka-absolut-blue",
    category: "Vodka",
    price: 22.5,
    image:
      "https://images.unsplash.com/photo-1582819509237-df6dcdfec1a7?auto=format&fit=crop&w=800&q=80",
    badge: "Oferta",
    description:
      "Vodka clásico de gran pureza, perfecto para cócteles y reuniones.",
    stock: 20,
  },
  {
    id: 3,
    name: "Ron Zacapa 23",
    slug: "ron-zacapa-23",
    category: "Ron",
    price: 58.0,
    image:
      "https://images.unsplash.com/photo-1563225409-127c18758bd5?auto=format&fit=crop&w=800&q=80",
    badge: "Premium",
    description:
      "Ron añejo premium con notas dulces y perfil sofisticado.",
    stock: 8,
  },
  {
    id: 4,
    name: "Tequila José Cuervo Especial",
    slug: "tequila-jose-cuervo-especial",
    category: "Tequila",
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
    badge: "Nuevo",
    description:
      "Tequila suave y vibrante para compartir en momentos especiales.",
    stock: 16,
  },
  {
    id: 5,
    name: "Vino Tinto Reserva",
    slug: "vino-tinto-reserva",
    category: "Vinos",
    price: 18.75,
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
    badge: "Recomendado",
    description:
      "Vino tinto elegante, ideal para cenas y eventos especiales.",
    stock: 10,
  },
  {
    id: 6,
    name: "Cerveza Corona Extra Pack",
    slug: "cerveza-corona-extra-pack",
    category: "Cerveza",
    price: 14.99,
    image:
      "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=80",
    badge: "Popular",
    description:
      "Pack refrescante y ligero, ideal para reuniones y fines de semana.",
    stock: 25,
  },
  {
    id: 7,
    name: "Champagne Moët & Chandon",
    slug: "champagne-moet-chandon",
    category: "Espumantes",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&w=800&q=80",
    badge: "Lujo",
    description:
      "Espumante premium para celebraciones de alto nivel.",
    stock: 5,
  },
  {
    id: 8,
    name: "Licor Baileys Original",
    slug: "licor-baileys-original",
    category: "Licores premium",
    price: 24.9,
    image:
      "https://images.unsplash.com/photo-1595977437232-9d6c38f77d09?auto=format&fit=crop&w=800&q=80",
    badge: "Delicioso",
    description:
      "Licor cremoso con sabor suave y distinguido, ideal para postres y cócteles.",
    stock: 14,
  },
];