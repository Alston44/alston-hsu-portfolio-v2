import type { ReactNode } from "react";

// Small inline logos for the tools a piece was made with: the About page chips and the
// Playground tiles. Plain SVG so there is nothing extra to download; they fill their box.

export const FigmaLogo = (
  <svg viewBox="0 0 38 57" className="size-full" aria-hidden>
    <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
    <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
    <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
    <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
    <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
  </svg>
);

// A simplified Claude spark: twelve rounded rays of slightly different lengths.
function ClaudeSpark({ stroke }: { stroke: string }) {
  return (
  <svg viewBox="0 0 24 24" className="size-full" aria-hidden>
    <g stroke={stroke} strokeWidth="2.6" strokeLinecap="round">
      <line x1="12.00" y1="10.40" x2="12.00" y2="2.40" />
      <line x1="12.80" y1="10.61" x2="15.90" y2="5.25" />
      <line x1="13.39" y1="11.20" x2="19.97" y2="7.40" />
      <line x1="13.60" y1="12.00" x2="19.40" y2="12.00" />
      <line x1="13.39" y1="12.80" x2="20.31" y2="16.80" />
      <line x1="12.80" y1="13.39" x2="15.90" y2="18.75" />
      <line x1="12.00" y1="13.60" x2="12.00" y2="21.20" />
      <line x1="11.20" y1="13.39" x2="8.40" y2="18.24" />
      <line x1="10.61" y1="12.80" x2="3.69" y2="16.80" />
      <line x1="10.40" y1="12.00" x2="4.20" y2="12.00" />
      <line x1="10.61" y1="11.20" x2="4.03" y2="7.40" />
      <line x1="11.20" y1="10.61" x2="8.30" y2="5.59" />
    </g>
  </svg>
);
}

export const ClaudeLogo = <ClaudeSpark stroke="#D97757" />;

// An approximation of the Photoshop icon: a navy rounded square with a blue outline and "Ps".
export const PhotoshopLogo = (
  <svg viewBox="0 0 24 24" className="size-full" aria-hidden>
    <rect x="0.75" y="0.75" width="22.5" height="22.5" rx="4.5" fill="#001E36" stroke="#31A8FF" strokeWidth="1.5" />
    <text
      x="12"
      y="16.4"
      textAnchor="middle"
      fill="#31A8FF"
      fontFamily="Helvetica, Arial, sans-serif"
      fontSize="12.5"
      fontWeight="700"
    >
      Ps
    </text>
  </svg>
);

export type Tool = "figma" | "claude" | "photoshop";

// App-icon style squares for the Playground tiles, each filling whatever box they sit in.
const icon = "flex size-full items-center justify-center rounded-[22%]";
export const TOOLS: Record<Tool, { name: string; logo: ReactNode; appIcon: ReactNode }> = {
  figma: {
    name: "Figma",
    logo: FigmaLogo,
    appIcon: <span className={`${icon} bg-[#1e1e1e] p-[22%]`}>{FigmaLogo}</span>,
  },
  claude: {
    name: "Claude",
    logo: ClaudeLogo,
    appIcon: (
      <span className={`${icon} bg-[#d97757] p-[16%]`}>
        <ClaudeSpark stroke="#fff" />
      </span>
    ),
  },
  photoshop: { name: "Photoshop", logo: PhotoshopLogo, appIcon: PhotoshopLogo },
};
