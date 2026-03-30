import gyro from "../assets/Gyro.png";
import valentine from "../assets/Lucy.png";
import johnny from "../assets/Johnny.png";

export type Scene = {
  id: string;
  index: string;
  chapter: string;
  name: string;
  title: string;
  subtitle: string;
  description: string;
  quote: string;
  era: string;
  mood: string;
  stats: Array<{ label: string; value: string }>;
  traits: string[];
  cta: string;
  accent: string;
  accentStrong: string;
  accentSoft: string;
  bgDeep: string;
  bgMid: string;
  glow: string;
  image: string;
};

export const scenes: Scene[] = [
  {
    id: "gyro",
    index: "01",
    chapter: "Golden Spin Overture",
    name: "Gyro Zeppeli",
    title: "The gilded storm rider",
    subtitle:
      "Ouro queimado, poeira teatral e uma elegancia insolente que corta o deserto como um palco em combustao.",
    description:
      "Gyro abre a jornada com excesso calculado: brilho metalico, western aristocratico e o impulso de um capitulo que nunca entra timido. A cena pede luxo, sombra, calor e movimento rotativo em camadas.",
    quote: "A entrada precisa soar como metal, vento e destino em colisao.",
    era: "Naples technique / desert glamour",
    mood: "Luxo, poeira, cobre e vinho",
    stats: [
      { label: "Presence", value: "Baroque Western" },
      { label: "Glow", value: "Burnished Gold" },
      { label: "Tempo", value: "Grand Opening" },
    ],
    traits: ["Spin relics", "Dust bloom", "Theatrical poise"],
    cta: "Open the first card",
    accent: "#d2a34a",
    accentStrong: "#f1c767",
    accentSoft: "#6f2e28",
    bgDeep: "#130c0a",
    bgMid: "#2f1b13",
    glow: "#f6bb5c",
    image: gyro,
  },
  {
    id: "valentine",
    index: "02",
    chapter: "Imperial Crimson Doctrine",
    name: "Funny Valentine",
    title: "The immaculate sovereign",
    subtitle:
      "Um palco de autoridade absoluta, onde veludo, simbolismo patriotico e cerimonial transformam o card em uma entrada imperial.",
    description:
      "Funny Valentine muda o tom da experiencia com presenca regia e calculada. O ambiente se fecha como um salao cerimonial, com vermelho profundo, ouro polido e uma calma ameacadora de quem domina a cena inteira.",
    quote: "O segundo capitulo deve soar como poder cerimonial e ambicao vestida de veludo.",
    era: "Presidential regalia / imperial theater",
    mood: "Vermelho imperial, creme e ouro soberano",
    stats: [
      { label: "Presence", value: "Imperial Theater" },
      { label: "Glow", value: "Presidential Crimson" },
      { label: "Tempo", value: "Commanding Silence" },
    ],
    traits: ["Sacred regalia", "Patriotic velvet", "Sovereign poise"],
    cta: "Enter the imperial chamber",
    accent: "#b84558",
    accentStrong: "#ef7c7d",
    accentSoft: "#d0a272",
    bgDeep: "#15090f",
    bgMid: "#37111a",
    glow: "#db5166",
    image: valentine,
  },
  {
    id: "johnny",
    index: "03",
    chapter: "Blue Horizon Benediction",
    name: "Johnny Joestar",
    title: "The silent skybound heir",
    subtitle:
      "Frio, etereo e espiritual, como se o card se abrisse para um horizonte vasto onde cada gesto tem peso e silencio.",
    description:
      "Johnny encerra a sequencia com leveza tensa. O contraste esfria, o brilho vira atmosfera e o scroll deixa de empurrar o conteudo para sugerir ascensao, espaco e resolucao interior.",
    quote: "O ultimo painel precisa respirar como vento alto e fe contida.",
    era: "Open sky / spiritual motion",
    mood: "Azul gelo, branco suave e cinza celeste",
    stats: [
      { label: "Presence", value: "Aerial Grace" },
      { label: "Glow", value: "Ice Lumen" },
      { label: "Tempo", value: "Quiet Ascension" },
    ],
    traits: ["Sky shimmer", "Soft distance", "Poised resolve"],
    cta: "Ride into the horizon",
    accent: "#78aef4",
    accentStrong: "#b7d9ff",
    accentSoft: "#5b6f9c",
    bgDeep: "#091120",
    bgMid: "#16253d",
    glow: "#8fc4ff",
    image: johnny,
  },
];
