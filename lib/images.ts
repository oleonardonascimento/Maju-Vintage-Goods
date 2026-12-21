// Mapa de imagens do site da Maju.
// Cada espaço tem um arquivo provisório em /public/images/maju/<arquivo>.
// Fotos de ambiente: Pexels (licença gratuita). Galeria e peças: fotos reais da Maju a enviar,
// salvas com o MESMO nome de arquivo em /public/images/maju/.

export type ImageSlot = {
  file: string;
  alt: string;
  source: "getty" | "pexels" | "maju";
  gettyId?: string;
  gettyUrl?: string;
};

const getty = (id: string, slug: string) =>
  `https://www.gettyimages.com.br/detail/foto/${slug}-imagem-royalty-free/${id}`;

export const IMG = {
  heroCenter: { file: "hero-lustre-escuro.jpg", alt: "Sala de jantar antiga à luz de velas", source: "pexels" },
  heroSide1: { file: "hero-sala-jantar.jpg", alt: "Sala de jantar opulenta com lustre antigo", source: "pexels" },
  heroSide2: { file: "hero-loucas.jpg", alt: "Lustre de cristal antigo de perto", source: "pexels" },
  heroSide3: { file: "hero-mesa-redonda.jpg", alt: "Prataria antiga em vitrine de antiquário", source: "pexels" },
  heroSide4: { file: "garagem-vista.jpg", alt: "Lustre de cristal aceso em sala escura", source: "pexels" },

  bento1: { file: "garagem-2.jpg", alt: "Jogo de chá de porcelana sobre mesa antiga", source: "pexels" },
  bento2: { file: "arandela.jpg", alt: "Lustre de cristal com luz quente", source: "pexels" },
  bento3: { file: "garagem-moveis.jpg", alt: "Colheres antigas em bandeja de prata", source: "pexels" },
  bento4: { file: "cristal-detalhe.jpg", alt: "Mesa e cristaleiras antigas montadas em antiquário", source: "pexels" },
  bento5: { file: "numeros-cristal.jpg", alt: "Talheres de prata com estojos antigos", source: "pexels" },
  bento6: { file: "cobre.jpg", alt: "Cristaleira entalhada e gramofone", source: "pexels" },
  bento7: { file: "lustre-antigo.jpg", alt: "Lustre de cristal ornamentado", source: "pexels" },
  bento8: { file: "lustre-dourado.jpg", alt: "Cobre e prata expostos sobre tapete antigo", source: "pexels" },
  bento9: { file: "garagem-1.jpg", alt: "Placa de garage sale em grade de ferro", source: "pexels" },
  bento10: { file: "biblioteca.jpg", alt: "Lustres de cristal acesos entre flores", source: "pexels" },

  etapa1: { file: "etapa-prevenda.jpg", alt: "Colheres de prata e estojo sendo avaliados", source: "pexels" },
  etapa2: { file: "etapa-fotos.jpg", alt: "Mesa posta antiga em penumbra", source: "pexels" },
  etapa3: { file: "garagem-moveis.jpg", alt: "Peças de prata separadas para a pré-venda", source: "pexels" },
  etapa4: { file: "etapa-garagem.jpg", alt: "Sala de jantar clássica pronta para receber visitas", source: "pexels" },

  galeria1: { file: "lago-sul-1.jpg", alt: "Garagem no Lago Sul, sala de jantar", source: "maju" },
  galeria2: { file: "lago-sul-2.jpg", alt: "Garagem no Lago Sul, sala de estar", source: "maju" },
  galeria3: { file: "lago-sul-3.jpg", alt: "Garagem no Lago Sul, cristais e prataria", source: "maju" },
  galeria4: { file: "lago-sul-4.jpg", alt: "Garagem no Lago Sul, vista geral", source: "maju" },

  peca1: { file: "peca-lustre.jpg", alt: "Lustre de cristal de 12 braços", source: "maju" },
  peca2: { file: "peca-poltronas.jpg", alt: "Par de poltronas em jacarandá", source: "maju" },
  peca3: { file: "peca-oratorio.jpg", alt: "Oratório em madeira entalhada", source: "maju" },

  sobre: { file: "sobre-mesa.jpg", alt: "Sala de jantar com lustre e mesa redonda", source: "pexels" },
  numeros: { file: "etapa-avaliacao.jpg", alt: "Jogo de chá de prata antigo", source: "pexels" },
} satisfies Record<string, ImageSlot>;

export const src = (s: ImageSlot) => `/images/maju/${s.file}`;

export const WHATSAPP = ""; // número da Maju a confirmar, ex.: "5561999999999"
export const wa = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
