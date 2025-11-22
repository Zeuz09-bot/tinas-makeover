"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/lightbox";
import type { GalleryMediaItem } from "@/data/content";

interface ServiceGalleryProps {
  items: GalleryMediaItem[];
}

export function ServiceGallery({ items }: ServiceGalleryProps) {
  const [activeMedia, setActiveMedia] = useState<GalleryMediaItem | null>(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((media) => (
          <button
            key={media.src}
            type="button"
            onClick={() => setActiveMedia(media)}
            className="group relative overflow-hidden rounded-3xl border border-border bg-white shadow-[0_24px_60px_rgba(217,138,163,0.16)] transition hover:-translate-y-1"
            aria-label={`Open service gallery media: ${media.alt}`}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={media.src}
                alt={media.alt}
                fill
                className="object-cover transition duration-300 group-hover:scale-105"
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
              />
            </div>
            {media.isVideo ? (
              <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2 py-1 text-[0.6rem] uppercase tracking-[0.25em] text-white">
                Video
              </span>
            ) : null}
          </button>
        ))}
      </div>
      <Lightbox
        open={Boolean(activeMedia)}
        src={activeMedia?.src ?? ""}
        alt={activeMedia?.alt ?? ""}
        isVideo={activeMedia?.isVideo}
        videoUrl={activeMedia?.videoUrl}
        onClose={() => setActiveMedia(null)}
      />
    </>
  );
}
