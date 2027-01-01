import type { SeriesPhoto } from "./series";

export const TOKYO_NIGHT_FOLDER = "series/tokyo@night";

export const TOKYO_NIGHT_FILES = [
  "_ORC0847_be.webp",
  "_ORC0858_be-2.webp",
  "_ORC0859_be-2.webp",
  "_ORC0865_be.webp",
  "_ORC0953_be.webp",
  "_ORC0954_be.webp",
  "_ORC0964_be.webp",
  "_ORC1001_be.webp",
  "_ORC1034_be.webp",
  "_ORC1051_be.webp",
  "_ORC1082_be.webp",
  "_ORC1110_be.webp",
  "_ORC1115_be.webp",
  "_ORC1118_be.webp",
  "_ORC1119_be.webp",
  "_ORC1171_be.webp",
  "_ORC1239_be.webp",
  "_ORC1253_be.webp",
  "_ORC1254_be.webp",
  "_ORC1258_be.webp",
  "_ORC1267_be.webp",
  "_ORC1273_be.webp",
  "_ORC1377_be.webp",
  "_ORC1379_be.webp",
  "_ORC1383_be.webp",
  "_ORC1386_be.webp",
  "_ORC1387_be.webp",
  "_ORC1426_be.webp",
] as const;

export const TOKYO_NIGHT_COVER_FILE = "_ORC0859_be-2.webp";

const LANDSCAPE_FILES = new Set<string>(["_ORC0859_be-2.webp"]);

export const TOKYO_NIGHT_PHOTOS: SeriesPhoto[] = TOKYO_NIGHT_FILES.map(
  (file, index) => ({
    file,
    alt: `Tokyo @ Night — Aufnahme ${String(index + 1).padStart(2, "0")}`,
    orientation: LANDSCAPE_FILES.has(file) ? "landscape" : "portrait",
  })
);
