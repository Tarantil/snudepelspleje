
"use client";

import classes from "./GalleryGrid.module.css";
import { useMemo, useState } from "react";
import type { Work as WorkItem } from "@/types/work";
import Work from "@/components/public/galleri/Work";
import Lightbox from "./LightBox";


type GalleryGridProps = {
  works: WorkItem[];
};

export default function GalleryGrid({ works }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const images = useMemo(
    () =>
      works.flatMap((work) => [
        {
          image: work.before_image_url,
          name: work.name,
          breed: work.breed,
          description: work.description,
          type: "Før" as const,
        },
        {
          image: work.after_image_url,
          name: work.name,
          breed: work.breed,
          description: work.description,
          type: "Efter" as const,
        },
      ]),
    [works]
  );

  function openLightbox(index: number) {
    setActiveIndex(index);
  }

  function closeLightbox() {
    setActiveIndex(null);
  }

  function nextImage() {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % images.length
    );
  }

  function prevImage() {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + images.length) % images.length
    );
  }

  return (
    <>
      <div className={classes.grid}>
        {works.map((work, index) => (
          <Work
            key={work.id}
            {...work}
            onImageClick={(imageIndex) => openLightbox(index * 2 + imageIndex)}
          />
        ))}
      </div>

      {activeIndex !== null && images.length > 0 && (
        <Lightbox
          image={images[activeIndex].image}
          count={images.length}
          currentIndex={activeIndex + 1}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
          info={images[activeIndex]}
        />
      )}
    </>
  );
}
