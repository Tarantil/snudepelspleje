"use client";

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import styles from "./Lightbox.module.css";


type LightboxInfo = {
    name: string;
    breed: string | null;
    description: string | null;
    type: "Før" | "Efter";
  };
  
  type LightboxProps = {
    image: string;
    count: number;
    currentIndex: number;
    info: LightboxInfo;
    onClose: () => void;
    onNext: () => void;
    onPrev: () => void;
  };
  

  export default function Lightbox({
    image,
    count,
    currentIndex,
    info,
    onClose,
    onNext,
    onPrev,
  }: LightboxProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [scale, setScale] = useState(1);
  const [lightboxRoot, setLightboxRoot] = useState<HTMLElement | null>(null);

  function zoomIn() {
    setScale((prev) => Math.min(prev + 0.5, 3));
  }

  function zoomOut() {
    setScale((prev) => Math.max(prev - 0.5, 1));
  }

  useEffect(() => {
    setLightboxRoot(document.getElementById("lightbox"));
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onPrev();
    }

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, onNext, onPrev]);

  useEffect(() => {
    setIsLoading(true);
    setScale(1);
  }, [image]);

  if (!lightboxRoot) return null;

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <button
        onClick={onClose}
        className={`${styles.button} ${styles.closeButton}`}
        aria-label="Close image"
      >
        <X className={styles.closeIcon} />
      </button>

      <div className={styles.zoomControls}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            zoomOut();
          }}
          disabled={scale <= 1}
          className={styles.controlButton}
          aria-label="Zoom out"
        >
          <ZoomOut className={styles.zoomIcon} />
        </button>

        <span className={styles.zoomValue}>
          {Math.round(scale * 100)}%
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation();
            zoomIn();
          }}
          disabled={scale >= 3}
          className={styles.controlButton}
          aria-label="Zoom in"
        >
          <ZoomIn className={styles.zoomIcon} />
        </button>
      </div>

      {count > 1 && (
        <>
          <button
            className={`${styles.button} ${styles.nextButton}`}
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next"
          >
            <ChevronRight className={styles.navigationIcon} />
          </button>

          <button
            className={`${styles.button} ${styles.prevButton}`}
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Prev"
          >
            <ChevronLeft className={styles.navigationIcon} />
          </button>
        </>
      )}

      <div className={styles.counter}>
        {currentIndex} / {count}
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className={styles.imageContainer}
      >
        {isLoading && (
          <div className={styles.spinnerWrapper}>
            <div className={styles.spinner} />
          </div>
        )}

        <Image
          src={image}
          alt="Billede af genstanden"
          width={1600}
          height={1600}
          sizes="90vw"
          onLoad={() => setIsLoading(false)}
          onError={() => setIsLoading(false)}
          style={{ transform: `scale(${scale})` }}
          className={styles.image}
        />
      </div>
      <div
        className={styles.info}
        onClick={(e) => e.stopPropagation()}
        >
        <span className={styles.imageType}>{info.type}</span>

        <h2>{info.name}</h2>

        {info.breed && <p className={styles.breed}>{info.breed}</p>}

        {info.description && (
            <p className={styles.description}>{info.description}</p>
        )}
        </div>
    </div>,
    lightboxRoot
  );
}