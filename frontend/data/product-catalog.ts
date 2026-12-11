export type ProductCollectionId = "tokai" | "infantil" | "panther";

export type ProductVariant = {
  id: string;
  title: string;
  colorName: string;
  swatch: string[];
  price: number;
  description: string;
  alt: string;
  images: {
    front: string;
    side: string | null;
  };
};

export type ProductGroup = {
  id: string;
  title: string;
  shortcut: string;
  variants: ProductVariant[];
};

export type ProductCollection = {
  id: ProductCollectionId;
  title: string;
  groups: ProductGroup[];
};

type ProductCatalog = {
  collections: ProductCollection[];
};

export const PRODUCT_CATALOG: ProductCatalog = {
  collections: [
    {
      id: "tokai",
      title: "Armações Tokai",
      groups: [
        {
          id: "ultrafina",
          title: "Óculos de Grau Lente Ultrafina",
          shortcut: "Ultrafina",
          variants: [
            {
              id: "tokai-ultrafina-preto",
              title: "Tokai Ultrafina | Preto",
              colorName: "Preto",
              swatch: ["#111111"],
              price: 519,
              description: "Modelo ultrafino em preto com formato arredondado.",
              alt: "Armação Tokai Ultrafina preta",
              images: { front: "tokai-ultrafina-preto.webp", side: "tokai-ultrafina-preto-de-lado.webp" }
            },
            {
              id: "tokai-ultrafina-vermelha",
              title: "Tokai Ultrafina | Vermelha",
              colorName: "Vermelha",
              swatch: ["#9b1c1c", "#111111"],
              price: 549,
              description: "Modelo ultrafino com combinação de vermelho e preto.",
              alt: "Armação Tokai Ultrafina vermelha",
              images: { front: "tokai-ultrafina-vermelha.webp", side: "tokai-ultrafina-vermelha-de-lado.webp" }
            },
            {
              id: "tokai-ultrafina-verde",
              title: "Tokai Ultrafina | Verde",
              colorName: "Verde",
              swatch: ["#3f7a5a"],
              price: 549,
              description: "Modelo ultrafino em tom verde translúcido.",
              alt: "Armação Tokai Ultrafina verde",
              images: { front: "tokai-ultrafina-verde.webp", side: "tokai-ultrafina-verde-de-lado.webp" }
            }
          ]
        },
        {
          id: "armacao-lentes-176",
          title: "Armação + Par de Lentes com Grau Tokai 1.76",
          shortcut: "Armação + Lentes 1.76",
          variants: [
            {
              id: "armacao-tokai-par-de-lente-176-bege",
              title: "Tokai 1.76 | Bege",
              colorName: "Bege",
              swatch: ["#c2ad8a"],
              price: 1899,
              description: "Modelo em tom bege para composição com lentes 1.76.",
              alt: "Armação Tokai para par de lentes 1.76 bege",
              images: { front: "armacao-tokai-par-de-lente-1.76-bege.webp", side: null }
            },
            {
              id: "armacao-tokai-par-de-lente-176-cinza",
              title: "Tokai 1.76 | Cinza",
              colorName: "Cinza",
              swatch: ["#777777"],
              price: 1899,
              description: "Armação em tons de cinza com padrão marmorizado.",
              alt: "Armação Tokai para par de lentes 1.76 cinza",
              images: { front: "armacao-tokai-par-de-lente-1.76-cinza.webp", side: null }
            },
            {
              id: "armacao-tokai-par-de-lente-176-marrom",
              title: "Tokai 1.76 | Marrom Tartaruga",
              colorName: "Marrom",
              swatch: ["#6f3d20"],
              price: 1899,
              description: "Modelo marrom tartaruga com armação em destaque.",
              alt: "Armação Tokai para par de lentes 1.76 marrom",
              images: { front: "armacao-tokai-par-de-lente-1.76-marrom.webp", side: null }
            },
            {
              id: "armacao-tokai-par-de-lente-176-transparente",
              title: "Tokai 1.76 | Transparente",
              colorName: "Transparente",
              swatch: ["#d8d3c8"],
              price: 1899,
              description: "Armação transparente com detalhes em padrão tartaruga.",
              alt: "Armação Tokai para par de lentes 1.76 transparente",
              images: { front: "armacao-tokai-par-de-lente-1.76-transparente.webp", side: null }
            }
          ]
        },
        {
          id: "filtro-azul-feminino",
          title: "Óculos Feminino Lente Tokai 1.76 Filtro Azul",
          shortcut: "Feminino Filtro Azul",
          variants: [
            {
              id: "tokai-filtro-azul-feminino-bege",
              title: "Tokai Filtro Azul Feminino | Bege",
              colorName: "Bege",
              swatch: ["#c7b58d"],
              price: 399,
              description: "Armação feminina bege da linha com filtro azul.",
              alt: "Armação feminina Tokai com filtro azul bege",
              images: { front: "tokai-filtro-azul-feminino-bege.webp", side: "tokai-filtro-azul-feminino-bege-de-lado.webp" }
            },
            {
              id: "tokai-filtro-azul-feminino-violeta",
              title: "Tokai Filtro Azul Feminino | Violeta",
              colorName: "Violeta",
              swatch: ["#71558f"],
              price: 399,
              description: "Armação feminina violeta da linha com filtro azul.",
              alt: "Armação feminina Tokai com filtro azul violeta",
              images: { front: "tokai-filtro-azul-feminino-violeta.webp", side: "tokai-filtro-azul-feminino-violeta-de-lado.webp" }
            },
            {
              id: "tokai-filtro-azul-feminino-preto",
              title: "Tokai Filtro Azul Feminino | Preto",
              colorName: "Preto",
              swatch: ["#111111"],
              price: 399,
              description: "Armação feminina preta da linha com filtro azul.",
              alt: "Armação feminina Tokai com filtro azul preta",
              images: { front: "tokai-filtro-azul-feminino-preto.webp", side: null }
            },
            {
              id: "tokai-filtro-azul-feminino-marrom",
              title: "Tokai Filtro Azul Feminino | Marrom",
              colorName: "Marrom",
              swatch: ["#6b4431"],
              price: 399,
              description: "Armação feminina marrom da linha com filtro azul.",
              alt: "Armação feminina Tokai com filtro azul marrom",
              images: { front: "tokai-filtro-azul-feminino-marrom.webp", side: "tokai-filtro-azul-feminino-marrom-de-lado.webp" }
            }
          ]
        },
        {
          id: "colorida",
          title: "Armação Colorida com Lente Tokai 1.76 Sob Receita",
          shortcut: "Colorida sob Receita",
          variants: [
            {
              id: "armacao-colorida-tokai-azul",
              title: "Tokai Colorida | Azul",
              colorName: "Azul",
              swatch: ["#2d5e82"],
              price: 429,
              description: "Armação azul com visual marcante e acabamento translúcido.",
              alt: "Armação Tokai colorida azul",
              images: { front: "armacao-colorida-tokai-azul.webp", side: null }
            },
            {
              id: "armacao-colorida-tokai-vinho",
              title: "Tokai Colorida | Vinho",
              colorName: "Vinho",
              swatch: ["#7a2639"],
              price: 449,
              description: "Armação vinho para compor um visual de cor intensa.",
              alt: "Armação Tokai colorida vinho",
              images: { front: "armacao-colorida-tokai-vinho.webp", side: null }
            },
            {
              id: "armacao-colorida-tokai-marrom",
              title: "Tokai Colorida | Marrom",
              colorName: "Marrom",
              swatch: ["#6f4b35"],
              price: 449,
              description: "Armação marrom com padrão tartaruga e estilo clássico.",
              alt: "Armação Tokai colorida marrom",
              images: { front: "armacao-colorida-tokai-marrom.webp", side: null }
            }
          ]
        }
      ]
    },
    {
      id: "infantil",
      title: "Óculos Infantis",
      groups: [
        {
          id: "classico",
          title: "Óculos Flexível Infantil Clássico Lentes de Grau Filtro Azul",
          shortcut: "Clássico",
          variants: [
            { id: "infantil-flexivel-classico-azul-acizentado", title: "Flexível Clássico | Azul acinzentado", colorName: "Azul acinzentado", swatch: ["#7a99a5"], price: 299, description: "Armação flexível com filtro azul, disponível para lentes com grau.", alt: "Armação infantil flexível clássica azul acinzentada com filtro azul", images: { front: "infantil-flexivel-classico-filtro-azul-com-grau-azul-acizentado.webp", side: null } },
            { id: "infantil-flexivel-classico-marrom", title: "Flexível Clássico | Marrom", colorName: "Marrom", swatch: ["#73503d"], price: 299, description: "Modelo infantil flexível marrom com filtro azul e lentes com grau.", alt: "Armação infantil flexível clássica marrom com filtro azul", images: { front: "infantil-flexivel-classico-filtro-azul-com-grau-marrom.webp", side: null } },
            { id: "infantil-flexivel-classico-preto", title: "Flexível Clássico | Preto", colorName: "Preto", swatch: ["#111111"], price: 299, description: "Armação infantil preta com filtro azul, para lentes com grau.", alt: "Armação infantil flexível clássica preta com filtro azul", images: { front: "infantil-flexivel-classico-filtro-azul-com-grau-preto.webp", side: null } }
          ]
        },
        {
          id: "com-grau",
          title: "Óculos Flexível Infantil com Grau Filtro Luz Azul",
          shortcut: "Com Grau",
          variants: [
            { id: "infantil-flexivel-com-grau-azul", title: "Flexível com Grau | Azul", colorName: "Azul", swatch: ["#416db2"], price: 299, description: "Modelo flexível infantil em azul para lentes com grau.", alt: "Armação infantil flexível azul para lentes com grau", images: { front: "infantil-flexivel-com-grau-azul.webp", side: null } },
            { id: "infantil-flexivel-com-grau-cinza", title: "Flexível com Grau | Cinza", colorName: "Cinza", swatch: ["#777777"], price: 299, description: "Armação flexível infantil em tom cinza com detalhes azuis.", alt: "Armação infantil flexível cinza para lentes com grau", images: { front: "infantil-flexivel-com-grau-cinza.webp", side: null } },
            { id: "infantil-flexivel-com-grau-preto-e-vermelho", title: "Flexível com Grau | Preto e vermelho", colorName: "Preto e vermelho", swatch: ["#111111", "#a61f24"], price: 299, description: "Combinação de preto e vermelho em uma armação infantil flexível.", alt: "Armação infantil flexível preta e vermelha para lentes com grau", images: { front: "infantil-flexivel-com-grau-preto-e-vermelho.webp", side: null } }
          ]
        },
        {
          id: "graduado",
          title: "Óculos Infantil Lentes Graduadas Armação Flexível",
          shortcut: "Graduado",
          variants: [
            { id: "infantil-graduada-rosa", title: "Graduada | Rosa", colorName: "Rosa", swatch: ["#d6a0aa"], price: 269, description: "Armação infantil graduada em tom rosa claro.", alt: "Armação infantil graduada rosa", images: { front: "infantil-graduada-rosa.webp", side: null } },
            { id: "infantil-graduada-roxa", title: "Graduada | Roxa", colorName: "Roxa", swatch: ["#71558f"], price: 269, description: "Modelo infantil graduado em tom roxo.", alt: "Armação infantil graduada roxa", images: { front: "infantil-graduada-roxa.webp", side: null } }
          ]
        },
        {
          id: "hastes-coloridas",
          title: "Óculos de Grau Infantil Hastes Coloridas Filtro Azul",
          shortcut: "Hastes Coloridas",
          variants: [
            { id: "infantil-hastes-coloridas-lilas", title: "Hastes Coloridas | Lilás", colorName: "Lilás", swatch: ["#a98bb8"], price: 299, description: "Armação lilás infantil com hastes coloridas.", alt: "Armação infantil lilás com hastes coloridas", images: { front: "infantil-hastes-coloridas-lilas.webp", side: null } },
            { id: "infantil-hastes-coloridas-preto-e-verde", title: "Hastes Coloridas | Preto e verde", colorName: "Preto e verde", swatch: ["#111111", "#4f8a45"], price: 299, description: "Armação preta com detalhes verdes nas hastes.", alt: "Armação infantil preta com hastes verdes", images: { front: "infantil-hastes-coloridas-preto-e-verde.webp", side: null } },
            { id: "infantil-hastes-coloridas-preto", title: "Hastes Coloridas | Preto", colorName: "Preto", swatch: ["#111111"], price: 299, description: "Modelo preto infantil com detalhes nas hastes.", alt: "Armação infantil preta com hastes coloridas", images: { front: "infantil-hastes-coloridas-preto.webp", side: null } },
            { id: "infantil-hastes-coloridas-rosa", title: "Hastes Coloridas | Rosa", colorName: "Rosa", swatch: ["#d6a0aa"], price: 299, description: "Armação rosa infantil com detalhes coloridos nas hastes.", alt: "Armação infantil rosa com hastes coloridas", images: { front: "infantil-hastes-coloridas-rosa.webp", side: null } }
          ]
        },
        {
          id: "filtro-luz",
          title: "Óculos Infantil Flexível Lentes com Grau Filtro Luz Azul",
          shortcut: "Filtro Luz Azul",
          variants: [
            { id: "infantil-flexivel-com-filtro-de-luz-preto", title: "Flexível com Filtro de Luz | Preto", colorName: "Preto", swatch: ["#111111"], price: 299, description: "Óculos infantil flexível para lentes com grau e filtro de luz.", alt: "Óculos infantil flexível preto com filtro de luz e lentes com grau", images: { front: "oculos-infantil-flexivel-lentes-com-grau-filtro-luz-preto.webp", side: null } }
          ]
        }
      ]
    },
    {
      id: "panther",
      title: "Óculos Panther",
      groups: [
        {
          id: "polarizado",
          title: "Óculos de Sol Panther Flexível Lente Polarizada",
          shortcut: "Polarizado",
          variants: [
            { id: "panther-cores-variadas", title: "Panther | Cores variadas", colorName: "Cores variadas", swatch: ["#111111"], price: 399, description: "Uma seleção de modelos Panther com lentes em diferentes cores.", alt: "Óculos Panther em diferentes cores", images: { front: "panther-cores-variadas.webp", side: null } },
            { id: "panther-polarizado-cinza", title: "Panther Polarizado | Cinza", colorName: "Cinza", swatch: ["#777777"], price: 399, description: "Armação Panther acompanhada de lentes polarizadas cinza.", alt: "Óculos Panther polarizado com lentes cinza", images: { front: "oculos-de-sol-panther-lente-polarizada-cinza-escuro.webp", side: null } },
            { id: "panther-polarizado-marrom", title: "Panther Polarizado | Marrom", colorName: "Marrom", swatch: ["#6f4b35"], price: 399, description: "Armação Panther com lentes polarizadas em tom marrom.", alt: "Óculos Panther polarizado com lentes marrons", images: { front: "oculos-de-sol-panther-lente-polarizada-marrom.webp", side: "oculos-de-sol-panther-lente-polarizada-marrom-de-lado.webp" } }
          ]
        },
        {
          id: "espelhado",
          title: "Óculos de Sol Panther Flexível Lente Espelhada Polarizada",
          shortcut: "Espelhado",
          variants: [
            { id: "panther-polarizado-amarelo", title: "Panther Polarizado | Amarelo", colorName: "Amarelo", swatch: ["#d3a72f"], price: 399, description: "Armação Panther com lentes polarizadas amarelas.", alt: "Óculos Panther polarizado com lentes amarelas", images: { front: "oculos-de-sol-panther-flexivel-lente-espelhada-polarizada-amarelo.webp", side: null } },
            { id: "panther-polarizado-azul-celeste", title: "Panther Polarizado | Azul-celeste", colorName: "Azul-celeste", swatch: ["#69b8cb"], price: 399, description: "Modelo com armação escura e lentes azul-celeste.", alt: "Óculos Panther polarizado com lentes azul-celeste", images: { front: "oculos-de-sol-panther-flexivel-lente-espelhada-polarizada-azul-celeste.webp", side: null } },
            { id: "panther-polarizado-azul", title: "Panther Polarizado | Azul", colorName: "Azul", swatch: ["#315aa3"], price: 399, description: "Visual clássico Panther com lentes polarizadas azuis.", alt: "Óculos Panther polarizado com lentes azuis", images: { front: "oculos-de-sol-panther-flexivel-lente-espelhada-polarizada-azul.webp", side: "panther-azul-lado.webp" } },
            { id: "panther-polarizado-roxo", title: "Panther Polarizado | Roxo", colorName: "Roxo", swatch: ["#71558f"], price: 399, description: "Modelo Panther com lentes polarizadas em tom roxo.", alt: "Óculos Panther polarizado com lentes roxas", images: { front: "oculos-de-sol-panther-flexivel-lente-espelhada-polarizada-roxo.webp", side: null } },
            { id: "panther-polarizado-verde", title: "Panther Polarizado | Verde", colorName: "Verde", swatch: ["#43815b"], price: 399, description: "Lentes polarizadas verdes em uma armação Panther escura.", alt: "Óculos Panther polarizado com lentes verdes", images: { front: "oculos-de-sol-panther-flexivel-lente-espelhada-polarizada-verde.webp", side: null } },
            { id: "panther-polarizado-vermelho", title: "Panther Polarizado | Vermelho", colorName: "Vermelho", swatch: ["#a61f24"], price: 399, description: "Armação Panther com lentes polarizadas em tons avermelhados.", alt: "Óculos Panther polarizado com lentes vermelhas", images: { front: "oculos-de-sol-panther-flexivel-lente-espelhada-polarizada-vermelho.webp", side: null } }
          ]
        },
        {
          id: "solar-com-grau",
          title: "Óculos Solar Com Grau Panther Polarizado Espelhado Flexível",
          shortcut: "Solar com Grau",
          variants: [
            { id: "panther-com-grau-amarelo", title: "Panther com Grau | Amarelo", colorName: "Amarelo", swatch: ["#d3a72f"], price: 399, description: "Modelo Panther com lentes polarizadas amarelas e opção com grau.", alt: "Óculos Panther com grau e lentes polarizadas amarelas", images: { front: "óculos-de-sol-com-grau-panther-flexivel-lente-espelhada-polarizada-amarelo.webp", side: null } },
            { id: "panther-com-grau-azul-celeste", title: "Panther com Grau | Azul-celeste", colorName: "Azul-celeste", swatch: ["#69b8cb"], price: 399, description: "Modelo Panther com lentes polarizadas azul-celeste e opção com grau.", alt: "Óculos Panther com grau e lentes polarizadas azul-celeste", images: { front: "oculos-de-sol-com-grau-panther-flexivel-lente-espelhada-polarizada-azul-celeste.webp", side: null } },
            { id: "panther-com-grau-azul", title: "Panther com Grau | Azul", colorName: "Azul", swatch: ["#315aa3"], price: 399, description: "Modelo Panther com lentes polarizadas azuis e opção com grau.", alt: "Óculos Panther com grau e lentes polarizadas azuis", images: { front: "oculos-de-sol-com-grau-panther-flexivel-lente-espelhada-polarizada-azul.webp", side: null } },
            { id: "panther-com-grau-cinza", title: "Panther com Grau | Cinza", colorName: "Cinza", swatch: ["#777777"], price: 399, description: "Modelo Panther com lentes polarizadas cinza e opção com grau.", alt: "Óculos Panther com grau e lentes polarizadas cinza", images: { front: "oculos-de-sol-com-grau-panther-flexivel-lente-espelhada-polarizada-cinza.webp", side: null } },
            { id: "panther-com-grau-roxo", title: "Panther com Grau | Roxo", colorName: "Roxo", swatch: ["#71558f"], price: 399, description: "Modelo Panther com lentes polarizadas roxas e opção com grau.", alt: "Óculos Panther com grau e lentes polarizadas roxas", images: { front: "oculos-de-sol-com-grau-panther-flexivel-lente-espelhada-polarizada-roxo.webp", side: null } },
            { id: "panther-com-grau-verde", title: "Panther com Grau | Verde", colorName: "Verde", swatch: ["#43815b"], price: 399, description: "Modelo Panther com lentes polarizadas verdes e opção com grau.", alt: "Óculos Panther com grau e lentes polarizadas verdes", images: { front: "oculos-de-sol-com-grau-panther-flexivel-lente-espelhada-polarizada-verde.webp", side: null } },
            { id: "panther-com-grau-vermelho", title: "Panther com Grau | Vermelho", colorName: "Vermelho", swatch: ["#a61f24"], price: 399, description: "Modelo Panther com lentes polarizadas vermelhas e opção com grau.", alt: "Óculos Panther com grau e lentes polarizadas vermelhas", images: { front: "oculos-de-sol-com-grau-panther-flexivel-lente-espelhada-polarizada-vermelho.webp", side: null } }
          ]
        }
      ]
    }
  ]
};

export function getProductCollection(id: ProductCollectionId): ProductCollection {
  const collection = PRODUCT_CATALOG.collections.find((item) => item.id === id);
  if (!collection) {
    throw new Error(`Product collection not found: ${id}`);
  }
  return collection;
}
