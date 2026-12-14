import type { Tool } from "@/components/ToolLogos";

/**
 * Things shown on the Playground page. Put the files in public/images/playground/ and add an
 * entry here: width and height are the file's own pixel size (they set the shape of the tile),
 * and alt says what the image or clip shows. The page fills two columns top to bottom, so
 * mix tall and short tiles in the list to keep the columns about even.
 */
export type PlaygroundItem = {
  type: "image" | "video";
  /** Public path, e.g. "/images/playground/sketch-01.webp". */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Kind of work, shown with the year in a pill when the tile is hovered, e.g. "Animation". */
  label?: string;
  year?: number;
  /** Tools it was made with: their logos show in the hover pill. */
  tools?: Tool[];
  /** Optional short line shown under the tile. */
  caption?: string;
  /** Still frame shown before a video loads. */
  poster?: string;
  /**
   * Videos only: show the clip in a tile of a different shape (width / height) on a white
   * background, zoomed in so it fills the tile. `focusX` is how far across the clip (0 to 1)
   * the subject's centre is. Zoom in only as far as the subject's full movement still fits.
   */
  tile?: { aspect: number; zoom: number; focusX: number };
};

const DIR = "/images/playground";

export const PLAYGROUND_ITEMS: PlaygroundItem[] = [
  {
    type: "image",
    label: "Gradient",
    year: 2026,
    src: `${DIR}/warm-grain-gradient.webp`,
    tools: ["photoshop"],
    alt: "Grainy abstract gradient of soft blurred blobs in yellow, orange, coral, sky blue and green",
    width: 1334,
    height: 1888,
  },
  {
    type: "video",
    label: "Animation",
    year: 2026,
    src: `${DIR}/blue-blob-loop.mp4`,
    tools: ["figma", "claude"],
    poster: `${DIR}/blue-blob-loop-poster.webp`,
    tile: { aspect: 1413 / 2000, zoom: 1.9, focusX: 0.524 },
    alt: "Looping animation of a small blue blob character changing expressions, with a droplet forming above its head",
    width: 1280,
    height: 720,
  },
  {
    type: "video",
    label: "Animation",
    year: 2026,
    src: `${DIR}/peach-blob-loop.mp4`,
    tools: ["figma", "claude"],
    poster: `${DIR}/peach-blob-loop-poster.webp`,
    tile: { aspect: 1413 / 2000, zoom: 1.6, focusX: 0.48 },
    alt: "Looping animation of a round peach character with arms and feet shifting between surprised, happy, annoyed and sleepy expressions",
    width: 1280,
    height: 720,
  },
  {
    type: "image",
    label: "Gradient",
    year: 2026,
    src: `${DIR}/pastel-grain-gradient.webp`,
    tools: ["photoshop"],
    alt: "Grainy abstract gradient of soft blurred shapes in lavender, peach, coral and pink",
    width: 1413,
    height: 2000,
  },
  {
    type: "image",
    label: "Poster",
    year: 2026,
    src: `${DIR}/devin-booker-card.webp`,
    tools: ["photoshop"],
    alt: "Illustrated Phoenix Suns trading card of Devin Booker dribbling in a purple \"The Valley\" jersey, over a purple panel and gold lightning-bolt shapes",
    width: 1545,
    height: 2000,
  },
];
