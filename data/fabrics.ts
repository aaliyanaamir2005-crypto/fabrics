export type FabricCategory = "Linen" | "Silk" | "Wool" | "Jacquard" | "Cotton";

export type Fabric = {
  id: string;
  skuCode: string;
  name: string;
  category: FabricCategory;
  gsm: number;
  composition: string;
  widthCm: number;
  origin: string;
  martindaleRubs: number;
  image: string;
  description: string;
  drapeNotes: string;
  finish: string;
  care: string;
  threadCount: string;
};

export type SwatchSelectionDetail = { fabricName: string };

declare global {
  interface WindowEventMap {
    "aevora:select-swatch": CustomEvent<SwatchSelectionDetail>;
  }
}

export const fabrics: Fabric[] = [
  {
    id: "selvedge-linen",
    skuCode: "AV-LN-185",
    name: "Selvedge Linen",
    category: "Linen",
    gsm: 185,
    composition: "100% European flax",
    widthCm: 148,
    origin: "Normandy, France",
    martindaleRubs: 20000,
    image: "/images/hd/fabric1.jpg",
    description: "An open, quietly irregular plain weave with the honest character of long-staple flax.",
    drapeNotes: "Relaxed and breathable, with a soft architectural fall that eases beautifully with wear.",
    finish: "Washed, natural selvedge",
    care: "Cool wash · line dry",
    threadCount: "24 × 22 / cm"
  },
  {
    id: "nocturne-silk",
    skuCode: "AV-SK-092",
    name: "Nocturne Silk",
    category: "Silk",
    gsm: 92,
    composition: "100% mulberry silk",
    widthCm: 140,
    origin: "Como, Italy",
    martindaleRubs: 15000,
    image: "/images/hd/hero.jpg",
    description: "A fluid, balanced satin weave selected for a fine, quiet lustre rather than a high gloss.",
    drapeNotes: "Liquid movement with a cool hand and a soft, close-to-body finish.",
    finish: "Soft sand-washed",
    care: "Dry clean recommended",
    threadCount: "68 × 42 / cm"
  },
  {
    id: "hearth-wool",
    skuCode: "AV-WL-310",
    name: "Hearth Wool",
    category: "Wool",
    gsm: 310,
    composition: "100% merino wool",
    widthCm: 150,
    origin: "Biella, Italy",
    martindaleRubs: 50000,
    image: "/images/hd/fabric2.jpg",
    description: "A compact twill in traceable merino, woven to retain warmth without unnecessary bulk.",
    drapeNotes: "Substantial yet supple, holding a clean line through tailored silhouettes.",
    finish: "Milled and brushed",
    care: "Specialist dry clean",
    threadCount: "32 × 28 / cm"
  },
  {
    id: "atelier-jacquard",
    skuCode: "AV-JQ-265",
    name: "Atelier Jacquard",
    category: "Jacquard",
    gsm: 265,
    composition: "62% cotton · 38% linen",
    widthCm: 142,
    origin: "Lyon, France",
    martindaleRubs: 35000,
    image: "/images/hd/loom.jpg",
    description: "A tonal, small-scale motif built into the cloth on a restored double-beam loom.",
    drapeNotes: "Textural and composed, with enough body for considered upholstery and soft tailoring.",
    finish: "Garment washed",
    care: "Cool wash · reshape flat",
    threadCount: "36 × 30 / cm"
  },
  {
    id: "everyday-cotton",
    skuCode: "AV-CT-165",
    name: "Everyday Cotton",
    category: "Cotton",
    gsm: 165,
    composition: "100% organic cotton",
    widthCm: 148,
    origin: "Guimarães, Portugal",
    martindaleRubs: 25000,
    image: "/images/hd/atelier.jpg",
    description: "A reliable, finely balanced cotton poplin with a smooth face and a dry, natural hand.",
    drapeNotes: "Light structure and easy movement; an adaptable foundation for everyday pieces.",
    finish: "Enzyme softened",
    care: "Machine wash · 30°",
    threadCount: "58 × 42 / cm"
  },
  {
    id: "coast-linen",
    skuCode: "AV-LN-220",
    name: "Coast Linen",
    category: "Linen",
    gsm: 220,
    composition: "100% European flax",
    widthCm: 150,
    origin: "Flanders, Belgium",
    martindaleRubs: 22000,
    image: "/images/hd/origin.jpg",
    description: "A denser basket weave with nuanced slub and the dry tactility of undyed flax.",
    drapeNotes: "Confident body with a relaxed crease and a generous, natural swing.",
    finish: "Stone washed",
    care: "Cool wash · line dry",
    threadCount: "20 × 18 / cm"
  }
];
