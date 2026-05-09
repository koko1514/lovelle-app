export interface Product {
  id: number;
  title: string;
  price: string;
  image: any;
  modelImage?: any;
  scale?: number;
  modelScale?: number;
  category?: string;
  sortOrder?: number;
  isHot?: boolean;
  isDiscount?: boolean;
  discount?: string;
  oldPrice?: string;
  description?: string;
  tags?: string[];
  colors?: { name: string; hex: string }[];
  sizes?: string[];
  reviews?: { count: number; rating: number };
  featuredReview?: {
    title: string;
    rating: number;
    user: string;
    date: string;
    content: string;
    images?: any[];
  };
  images?: any[];
  details?: string[];
}

export const products: Product[] = [
  {
    id: 1,
    title: "Black Flower Velvet",
    price: "$700",
    image: require("../assets/images/black_flower_velvet.png"),
    modelImage: require("../assets/images/black-flower-velvet.png"),
    scale: 0.8,
    modelScale: 1.5,
    description:
      "Black velvet short dress that perfectly defines the silhouette. The structured bodice supports and highlights the bust, sculpting a waistline. Luxurious velvet brings a festive touch, while the floral detailing along the hem adds a striking, dramatic finish. ",
    tags: ["Velvet", "Mini", "Dress", "Corset"],
    colors: [{ name: "Black", hex: "#000000" }],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    reviews: { count: 5, rating: 5 },
    images: [
      require("../assets/images/black-flower-velvet.png"),
      require("../assets/images/black_flower_velvet_front.png"),
      require("../assets/images/black_flower_velvet_back.png"),
    ],
    details: [
      "Material: Velvet",
      "Sleeve style: Spaghetti straps",
      "Silhouette: Corset mini dress",
      "Dress length from waist: 0,37 cm / 0,15 inches",
      "Weight of the dress: 0,7 kg / 1,5 lbs",
      "Neckline: Heart-shaped",
      "Back: Zipper closure",
    ],
    featuredReview: {
      title: "A must have 💖",
      rating: 5,
      user: "HannahB",
      date: "Feb 20, 2026",
      content:
        "The fit really shapes the waist and supports nicely. The velvet feels rich, and the floral hem is so pretty. Got lots of compliments wearing it!",
      images: [require("../assets/images/rate_1.png")],
    },
  },
  {
    id: 2,
    title: "Soft Peach Roselle",
    price: "$550",
    image: require("../assets/images/soft_peach_roselle.png"),
    modelImage: require("../assets/images/soft-peach-roselle.png"),
    scale: 0.8,
    modelScale: 1.5,
    category: "New",
    description:
      "A short dress crafted from stretch velvet that softly embraces the body, creating a defined, sculpted silhouette. The asymmetrical neckline reveals the decollatage, while cascading side drapes add movement and dimension to the fitted form. The elastic fabric adapts effortlessly to the figure, ensuring a flawless fit to different body types, while the mini length brings a sense of boldness to the look.",
    tags: ["Velvet", "Mini", "Dress"],
    colors: [{ name: "Soft Peach", hex: "#F4C3CC" }],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    reviews: { count: 9, rating: 5 },
    images: [
      require("../assets/images/soft-peach-roselle.png"),
      require("../assets/images/soft_peach_roselle_front.png"),
      require("../assets/images/soft_peach_roselle_back.png"),
    ],
    details: [
      "Material: Stretch velvet",
      "Silhouette: Fitted mini dress",
      "Skirt length from waist: 44 cm",
      "Neckline: Asymmetric neckline",
      "Back: Zipper closure",
      "Collection: Rouge",
    ],
    featuredReview: {
      title: "one of my favorite!",
      rating: 5,
      user: "justlauren",
      date: "March 08, 2026",
      content:
        "such a stunning piece, it shapes the body beautifully and the fabric feels soft and luxe ✨",
      images: [
        require("../assets/images/rate_2.png"),
        require("../assets/images/rate_3.png"),
      ],
    },
  },
  {
    id: 3,
    title: "Midnight Walk Skirt",
    price: "$180",
    image: require("../assets/images/midnight_walk_skirt.png"),
    modelImage: require("../assets/images/midnight-walk-skirt.png"),
    modelScale: 1.5,
    description:
      "A sleek midnight black skirt designed for versatile styling, from casual outings to evening events.",
    tags: ["Skirt", "Mini", "Midnight"],
    colors: [{ name: "Black", hex: "#000000" }],
    sizes: ["XS", "S", "M", "L"],
    reviews: { count: 15, rating: 4.7 },
  },
  {
    id: 4,
    title: "Satin Peach Ribbon",
    price: "$500",
    image: require("../assets/images/satin_peach_ribbon.png"),
    modelImage: require("../assets/images/satin-peach-ribbon.png"),
    modelScale: 1.5,
    category: "New",
    description:
      "Elegant satin dress with a signature ribbon detail, offering a sophisticated look with a playful touch.",
    tags: ["Satin", "Midi", "Ribbon"],
    colors: [{ name: "Peach", hex: "#FFDAB9" }],
    sizes: ["S", "M", "L"],
  },
  {
    id: 5,
    title: "Beige Radiant Gleam",
    price: "$400",
    image: require("../assets/images/beige_radiant_gleam.png"),
    modelImage: require("../assets/images/beige-radiant-gleam.png"),
    scale: 1.5,
    modelScale: 1.5,
    category: "New",
    description:
      "Radiate elegance in this beige dress with a subtle gleam, designed to catch the light beautifully.",
    tags: ["Gleam", "Beige", "Elegant"],
  },
  {
    id: 6,
    title: "Nude Velvet Lace",
    price: "$500",
    image: require("../assets/images/nude_velvet_lace.png"),
    modelImage: require("../assets/images/nude-velvet-lace.png"),
    scale: 1.5,
    modelScale: 1.5,
    category: "New",
    description:
      "A stunning nude velvet dress featuring delicate lace details, creating a sophisticated and ethereal look.",
    tags: ["Velvet", "Lace", "Nude", "Mini"],
    colors: [{ name: "Nude", hex: "#F3E5D8" }],
    sizes: ["S", "M", "L"],
  },
  {
    id: 7,
    title: "Pearl Satin Amorrette",
    price: "$500",
    image: require("../assets/images/pearl_satin_amorrete.png"),
    modelImage: require("../assets/images/pearl-satin-amorrete.png"),
    scale: 0.9,
    modelScale: 1.5,
    category: "New",
    description:
      "A luminous pearl satin dress that radiates elegance and charm. The soft sheen of the fabric creates a timeless and sophisticated silhouette.",
    tags: ["Satin", "Pearl", "Amorrette", "Elegant"],
  },
  {
    id: 8,
    title: "Elegant Red Lace",
    price: "$500",
    image: require("../assets/images/elegant_red_lace.png"),
    modelImage: require("../assets/images/elegant-red-lace.png"),
    scale: 1.5,
    modelScale: 1.5,
    category: "New",
    description:
      "Captivate in this elegant red lace dress, perfect for making a bold and sophisticated statement at any special occasion.",
    tags: ["Lace", "Red", "Elegant", "Statement"],
  },
  {
    id: 9,
    title: "Sheer Crystal Silver",
    price: "$620",
    image: require("../assets/images/sheer_crystal_silver.png"),
    modelImage: require("../assets/images/sheer-crystal-silver.png"),
    modelScale: 1.5,
    description:
      "Shimmer and shine in this sheer crystal silver dress. The delicate crystals catch the light, ensuring you sparkle all night long.",
    tags: ["Sheer", "Crystal", "Silver", "Glamour"],
  },
  {
    id: 10,
    title: "Elegant Black Lace",
    price: "$500",
    image: require("../assets/images/elegant_black_lace.png"),
    modelImage: require("../assets/images/elegant-black-lace.png"),
    scale: 1.5,
    modelScale: 1.5,
    category: "New",
    description:
      "Timeless and sophisticated, this elegant black lace dress is a must-have for any refined wardrobe.",
    tags: ["Lace", "Black", "Elegant", "Timeless"],
  },
  {
    id: 11,
    title: "Shiny Midnight Glam",
    price: "$550",
    image: require("../assets/images/shiny_midnight_glam.png"),
    modelImage: require("../assets/images/shiny-midnight-glam.png"),
    scale: 1.5,
    modelScale: 1.5,
    category: "New",
    description:
      "Embrace the night in this shiny midnight glam dress. The deep hue and reflective finish create a mysterious and alluring look.",
    tags: ["Shiny", "Midnight", "Glamour", "Night"],
  },
  {
    id: 12,
    title: "Black Evening Gown",
    price: "$600",
    image: require("../assets/images/black_evening_gown.png"),
    modelImage: require("../assets/images/black-evening-gown.png"),
    modelScale: 1.5,
    category: "Popular",
    isHot: true,
    description:
      "Command the room in this stunning black evening gown. The floor-length silhouette and elegant design make it the perfect choice for gala events.",
    tags: ["Gown", "Black", "Evening", "Gala"],
  },
  {
    id: 13,
    title: "Beige Feathered Lace",
    price: "$650",
    image: require("../assets/images/beige_feathered_lace.png"),
    modelImage: require("../assets/images/beiged-feather-lace.png"),
    scale: 1.5,
    modelScale: 1.5,
    category: "Popular",
    isHot: true,
    description:
      "A whimsical and ethereal beige dress featuring delicate feathered lace. This piece is designed for those who love to stand out with grace.",
    tags: ["Lace", "Feathered", "Beige", "Whimsical"],
  },
  {
    id: 14,
    title: "Pink Dusty Blouse",
    price: "$440",
    image: require("../assets/images/pink_dusty_blouse.png"),
    modelImage: require("../assets/images/pink-dusty-blouse.png"),
    scale: 1.1,
    modelScale: 1.3,
    category: "Popular",
    isHot: true,
    description:
      "A soft pink dusty blouse that combines comfort with chic style. Perfect for transitioning from day to night.",
    tags: ["Blouse", "Pink", "Dusty", "Chic"],
  },
  {
    id: 15,
    title: "Peony Blossom Skirt",
    price: "$420",
    image: require("../assets/images/peony_blossom_skirt.png"),
    modelImage: require("../assets/images/peony-blossom-skirt.png"),
    scale: 1.1,
    modelScale: 1.5,
    category: "Popular",
    isHot: true,
    description:
      "Bloom with elegance in this peony blossom skirt. The vibrant floral print and flowing fabric make it a seasonal favorite.",
    tags: ["Skirt", "Peony", "Floral", "Seasonal"],
  },
  {
    id: 16,
    title: "Parisienne Lace Set",
    price: "$630",
    image: require("../assets/images/parisienne_lace_set.png"),
    modelImage: require("../assets/images/parisienne-laces-set.png"),
    scale: 0.9,
    modelScale: 1.5,
    category: "Popular",
    isHot: true,
    description:
      "Inspired by Parisian style, this lace set is the epitome of chic sophistication and effortless grace.",
    tags: ["Lace", "Set", "Parisienne", "Chic"],
  },
  {
    id: 17,
    title: "Classic Midnight Muse",
    price: "$400",
    image: require("../assets/images/classic_midnight_muse.png"),
    modelImage: require("../assets/images/classic-night-muse.png"),
    scale: 1.5,
    modelScale: 1.5,
    category: "Popular",
    isHot: true,
    description:
      "A classic piece for the modern muse. This midnight-toned dress is designed to highlight your natural elegance.",
    tags: ["Classic", "Midnight", "Muse", "Elegant"],
  },
  {
    id: 18,
    title: "Sheer Black Gown",
    price: "$680",
    image: require("../assets/images/sheer_black_gown.png"),
    modelImage: require("../assets/images/sheer-black-gown.png"),
    modelScale: 1.5,
    category: "Popular",
    isHot: true,
    description:
      "Exude mystery and glamour in this sheer black gown. The delicate fabric and daring design make it a showstopper.",
    tags: ["Gown", "Sheer", "Black", "Glamour"],
  },
  {
    id: 19,
    title: "Veil Black Long Skirt",
    price: "$300",
    image: require("../assets/images/veil_black_long_skirt.png"),
    modelImage: require("../assets/images/veil-black-long-skirt.png"),
    modelScale: 1.5,
    category: "Popular",
    isHot: true,
    description:
      "A dramatic veil black long skirt that adds a touch of mystery to any outfit. The flowing layers create a beautiful movement.",
    tags: ["Skirt", "Black", "Long", "Dramatic"],
  },
  {
    id: 20,
    title: "Silk Halter Gown",
    price: "$388",
    image: require("../assets/images/silk_halter_gown.png"),
    modelImage: require("../assets/images/silk-halter-gown.png"),
    scale: 0.9,
    modelScale: 1.5,
    category: "Sale",
    isDiscount: true,
    discount: "-35%",
    oldPrice: "$520",
    description:
      "Luxurious silk halter gown that drapes beautifully over the body. The open back adds a touch of allure to this elegant piece.",
    tags: ["Gown", "Silk", "Halter", "Allure"],
  },
  {
    id: 21,
    title: "Ruffled Blue Tulle",
    price: "$355",
    image: require("../assets/images/ruffled_blue_tulle.png"),
    modelImage: require("../assets/images/ruffled-blue-tulle.png"),
    scale: 0.9,
    modelScale: 1.5,
    category: "Sale",
    isDiscount: true,
    discount: "-35%",
    oldPrice: "$545",
    description:
      "A dreamy ruffled blue tulle dress that feels like something out of a fairytale. The layered tulle creates a voluminous and playful look.",
    tags: ["Tulle", "Blue", "Ruffled", "Fairytale"],
  },
  {
    id: 22,
    title: "Blue Gardenia Fleur",
    price: "$380",
    image: require("../assets/images/blue_gardenia_fleur.png"),
    modelImage: require("../assets/images/blue-gardenia-fleur.png"),
    scale: 0.9,
    modelScale: 1.5,
    category: "Sale",
    isDiscount: true,
    discount: "-45%",
    oldPrice: "$690",
    description:
      "Adorn yourself with the beauty of the Blue Gardenia Fleur dress. The intricate floral patterns and soft blue hue are simply enchanting.",
    tags: ["Floral", "Blue", "Gardenia", "Enchanting"],
  },
  {
    id: 23,
    title: "Wine Rosette Petal",
    price: "$644",
    image: require("../assets/images/wine_rosette_petal.png"),
    modelImage: require("../assets/images/wine-rosette-petal.png"),
    scale: 0.9,
    modelScale: 1.5,
    category: "Sale",
    isDiscount: true,
    discount: "-30%",
    oldPrice: "$920",
    description:
      "Indulge in the rich wine tones of this rosette petal dress. The delicate petal details add a romantic and artistic touch.",
    tags: ["Wine", "Rosette", "Petal", "Romantic"],
  },
  {
    id: 24,
    title: "White Flower Bloom",
    price: "$474",
    image: require("../assets/images/white_flower_bloom.png"),
    modelImage: require("../assets/images/white-flower-bloom.png"),
    scale: 0.9,
    modelScale: 1.5,
    category: "Sale",
    isDiscount: true,
    discount: "-40%",
    oldPrice: "$790",
    description:
      "Fresh and radiant, the White Flower Bloom dress is perfect for bright days and special celebrations.",
    tags: ["White", "Flower", "Bloom", "Radiant"],
  },
  {
    id: 25,
    title: "Garden of Eden",
    price: "$336",
    image: require("../assets/images/garden_of_eden.png"),
    modelImage: require("../assets/images/garden-of-eden.png"),
    modelScale: 1.5,
    category: "Sale",
    isDiscount: true,
    discount: "-40%",
    oldPrice: "$560",
    description:
      "Escape to the Garden of Eden in this enchanting floral dress. The vibrant colors and lush print evoke a paradise of style.",
    tags: ["Garden", "Eden", "Floral", "Enchanting"],
  },
  {
    id: 26,
    title: "White Élanor Organza",
    price: "$616",
    image: require("../assets/images/white_elanor_organza.png"),
    modelImage: require("../assets/images/white-elanor-organza.png"),
    scale: 1.2,
    modelScale: 1.5,
    category: "Sale",
    isDiscount: true,
    discount: "-30%",
    oldPrice: "$880",
    description:
      "Ethereal and light, the White Élanor Organza dress features delicate organza layers that create a graceful and sophisticated silhouette.",
    tags: ["Organza", "White", "Élanor", "Graceful"],
  },
  {
    id: 27,
    title: "Pink Tulle Cherie",
    price: "$468",
    image: require("../assets/images/pink_tulle_cherie.png"),
    modelImage: require("../assets/images/pink-tulle-cherie.png"),
    scale: 0.9,
    modelScale: 1.5,
    category: "Sale",
    isDiscount: true,
    discount: "-35%",
    oldPrice: "$720",
    description:
      "A darling pink tulle dress that is as sweet as it is stylish. The soft tulle and feminine design are perfect for your inner cherie.",
    tags: ["Tulle", "Pink", "Cherie", "Feminine"],
  },
];
