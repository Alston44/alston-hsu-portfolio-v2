"use client";

import Image from "next/image";
import { LightboxProvider, LightboxTrigger } from "./Lightbox";
import { TOOLS } from "./ToolLogos";
import { PLAYGROUND_ITEMS, type PlaygroundItem } from "@/lib/playground";

const wdth = { fontVariationSettings: '"wdth" 100' } as const;

function Tile({ item }: { item: PlaygroundItem }) {
  const frame = "group relative overflow-hidden rounded-card border border-black/5 bg-black/5";
  const tag = [item.label, item.year].filter(Boolean).join(" \u00B7 ");
  // Both fade in on hover (or keyboard focus); touch screens have no hover, so they stay visible there.
  const reveal =
    "pointer-events-none absolute bottom-3 translate-y-1 opacity-0 transition duration-300 ease-out group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100";
  // The title pill, bottom left.
  const pill = tag && (
    <span
      className={`${reveal} left-3 rounded-full border border-white/80 bg-white/85 px-3 py-1 text-[12px] leading-none font-medium text-black/75 shadow-[0_4px_14px_-6px_rgba(0,0,0,0.25)] backdrop-blur-md`}
      style={wdth}
    >
      {tag}
    </span>
  );
  // The tools it was made with as small app icons, bottom right.
  const tools = item.tools?.length ? (
    <span className={`${reveal} right-3 flex gap-1.5`}>
      <span className="sr-only">Made with {item.tools.map((t) => TOOLS[t].name).join(" and ")}</span>
      {item.tools.map((t) => (
        <span
          key={t}
          aria-hidden
          title={TOOLS[t].name}
          className="block size-7 overflow-hidden rounded-[22%] shadow-[0_4px_14px_-6px_rgba(0,0,0,0.35)]"
        >
          {TOOLS[t].appIcon}
        </span>
      ))}
    </span>
  ) : null;
  return (
    <figure className="mb-4 flex break-inside-avoid flex-col gap-2 sm:mb-6">
      {item.type === "image" ? (
        <LightboxTrigger src={item.src} alt={item.alt} className={frame}>
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="(min-width: 640px) 380px, 100vw"
            className="h-auto w-full"
          />
          {pill}
          {tools}
        </LightboxTrigger>
      ) : (
        <div
          className={`${frame} ${item.tile ? "bg-white" : ""}`}
          style={{ aspectRatio: item.tile ? item.tile.aspect : `${item.width}/${item.height}` }}
        >
          <video
            src={item.src}
            poster={item.poster}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={item.alt}
            // In a differently shaped tile the clip is zoomed and centred on its subject;
            // otherwise it simply fills the tile.
            className={item.tile ? "absolute top-1/2 max-w-none -translate-y-1/2" : "absolute inset-0 h-full w-full object-cover"}
            style={
              item.tile
                ? {
                    width: `${item.tile.zoom * 100}%`,
                    aspectRatio: `${item.width}/${item.height}`,
                    left: `${50 - item.tile.focusX * item.tile.zoom * 100}%`,
                  }
                : undefined
            }
          />
          {pill}
          {tools}
        </div>
      )}
      {item.caption && (
        <figcaption className="text-[13px] leading-[1.5] text-black/75 sm:text-[14px]" style={wdth}>
          {item.caption}
        </figcaption>
      )}
    </figure>
  );
}

export default function Playground() {
  return (
    <section className="px-6 pt-16 pb-24 sm:px-8 sm:pt-32 sm:pb-32 xl:px-16">
      <div className="mx-auto flex max-w-3xl flex-col gap-10 sm:gap-14">
        {/* Not shown on screen, but gives the page its heading for screen readers. */}
        <h1 className="sr-only">Playground</h1>

        {PLAYGROUND_ITEMS.length === 0 ? (
          <p
            className="rounded-card border border-black/5 bg-black/3 px-6 py-16 text-center text-[14px] text-black/60"
            style={wdth}
          >
            Nothing here yet. Check back soon.
          </p>
        ) : (
          <LightboxProvider>
            <div className="columns-1 gap-4 sm:columns-2 sm:gap-6">
              {PLAYGROUND_ITEMS.map((item) => (
                <Tile key={item.src} item={item} />
              ))}
            </div>
          </LightboxProvider>
        )}
      </div>
    </section>
  );
}
