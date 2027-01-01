import type { SeriesPhoto } from "./series";

export const JAPAN_SPRING_FOLDER = "series/japan@spring";

export const JAPAN_SPRING_FILES = [
  "_ORC0325_be.webp",
  "_ORC0411_be.webp",
  "_ORC0415_be.webp",
  "_ORC0441_be.webp",
  "_ORC0504_be.webp",
  "_ORC0588_be.webp",
  "_ORC0601_be.webp",
  "_ORC0607_be.webp",
  "_ORC0625_be.webp",
  "_ORC0629_be.webp",
  "_ORC0740_be.webp",
  "_ORC0811_be.webp",
  "_ORC0897_be.webp",
  "_ORC9197_be.webp",
  "_ORC9757_be.webp",
  "_ORC9764_be.webp",
  "_ORC9774_be.webp",
  "_ORC9906_be.webp",
] as const;

export const JAPAN_SPRING_COVER_FILE = JAPAN_SPRING_FILES[0];

const LANDSCAPE_FILES = new Set<string>([]);

export const JAPAN_SPRING_PHOTOS: SeriesPhoto[] = JAPAN_SPRING_FILES.map(
  (file, index) => ({
    file,
    alt: `Japan @ Spring — Aufnahme ${String(index + 1).padStart(2, "0")}`,
    orientation: LANDSCAPE_FILES.has(file) ? "landscape" : "portrait",
  })
);
