import type { SeriesPhoto } from "./series";

export const SINGAPORE_CNY_FOLDER = "series/singapore@cny";

export const SINGAPORE_CNY_FILES = [
  "_ORC2793_be.webp",
  "_ORC2800_be.webp",
  "_ORC2813_be.webp",
  "_ORC2821_be.webp",
  "_ORC2839_be.webp",
  "_ORC2854_be.webp",
  "_ORC2856_be.webp",
  "_ORC2858_be.webp",
  "_ORC2861_be.webp",
  "_ORC2862_be.webp",
  "_ORC2872_be.webp",
  "_ORC2897_be.webp",
  "_ORC2978_be.webp",
  "_ORC2980_be.webp",
  "_ORC2984_be.webp",
  "_ORC3026_be.webp",
  "_ORC3047_be.webp",
  "_ORC3052_be.webp",
  "_ORC3055_be.webp",
  "_ORC3059_be.webp",
  "_ORC3065_be.webp",
  "_ORC3069_be.webp",
  "_ORC3077_be.webp",
  "_ORC3108_be.webp",
  "_ORC3129_be.webp",
  "_ORC3134_be.webp",
  "_ORC3151_be.webp",
] as const;

export const SINGAPORE_CNY_COVER_FILE = "_ORC3047_be.webp";

// Optional: gezielt einzelne Dateinamen auf "landscape" setzen, falls gewünscht
const LANDSCAPE_FILES = new Set<string>([]);

export const SINGAPORE_CNY_PHOTOS: SeriesPhoto[] = SINGAPORE_CNY_FILES.map(
  (file, index) => ({
    file,
    alt: `Singapore @ CNY — Aufnahme ${String(index + 1).padStart(2, "0")}`,
    orientation: LANDSCAPE_FILES.has(file) ? "landscape" : "portrait",
  })
);
