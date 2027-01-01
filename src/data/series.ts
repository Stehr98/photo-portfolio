import {
  TOKYO_NIGHT_FOLDER,
  TOKYO_NIGHT_COVER_FILE,
  TOKYO_NIGHT_PHOTOS,
} from "./tokyoNight";
import {
  SINGAPORE_CNY_FOLDER,
  SINGAPORE_CNY_COVER_FILE,
  SINGAPORE_CNY_PHOTOS,
} from "./SingaporeCNY";
import {
  JAPAN_SPRING_FOLDER,
  JAPAN_SPRING_COVER_FILE,
  JAPAN_SPRING_PHOTOS,
} from "./japanSpring";

export const MEDIA_BASE = "https://media.bstehr.com";

export type Orientation = "portrait" | "landscape";

export interface SeriesPhoto {
  file: string;
  alt: string;
  orientation?: Orientation;
}

export interface PhotoSeries {
  slug: string;
  title: string;
  year: string;
  dateLabel: string;
  description: string;
  align: "left" | "right";
  folder: string;
  coverFile: string;
  coverAlt: string;
  photos: SeriesPhoto[];
}

export function getMediaUrl(folder: string, file: string): string {
  const cleanFolder = folder.replace(/^\/+|\/+$/g, "");
  const cleanFile = file.replace(/^\/+/, "");
  return `${MEDIA_BASE}/${cleanFolder}/${encodeURIComponent(cleanFile)}`;
}

export const SERIES: PhotoSeries[] = [
  {
    slug: "tokyo-at-night",
    title: "Tokyo @ Night",
    year: "2024",
    dateLabel: "2024 · Tokyo",
    description:
      "Nächtliche Übergänge, Bahntrassen und Lichtreflexionen zwischen Kreuzungen und Beton.",
    align: "right",
    folder: TOKYO_NIGHT_FOLDER,
    coverFile: TOKYO_NIGHT_COVER_FILE,
    coverAlt: "Tokyo @ Night Cover",
    photos: TOKYO_NIGHT_PHOTOS,
  },
  {
    slug: "singapore-at-cny",
    title: "Singapore @ CNY",
    year: "2025",
    dateLabel: "2025 · Singapore",
    description:
      "Laternen, Straßenzüge und Kontraste zum Chinese New Year in Singapur.",
    align: "left",
    folder: SINGAPORE_CNY_FOLDER,
    coverFile: SINGAPORE_CNY_COVER_FILE,
    coverAlt: "Singapore @ CNY Cover",
    photos: SINGAPORE_CNY_PHOTOS,
  },
  {
    slug: "japan-at-spring",
    title: "Japan @ Spring",
    year: "2024",
    dateLabel: "2024 · Japan",
    description:
      "Frühlingslicht, Kirschblüten und ruhige Momente zwischen Städten und Schienen.",
    align: "right",
    folder: JAPAN_SPRING_FOLDER,
    coverFile: JAPAN_SPRING_COVER_FILE,
    coverAlt: "Japan @ Spring Cover",
    photos: JAPAN_SPRING_PHOTOS,
  },
];
