"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabaseClient";

import classes from "./GalleriSection.module.css";

type Work = {
  id: string;
  before_image_url: string;
  after_image_url: string;
};

type GalleryPhoto = {
  id: string;
  imageUrl: string;
  label: "Før" | "Efter";
};

function createColumns(works: Work[]): GalleryPhoto[][] {
  const columns: GalleryPhoto[][] = [[], [], []];

  works.forEach((work, index) => {
    const columnIndex = index % 3;

    columns[columnIndex].push(
      {
        id: `${work.id}-before`,
        imageUrl: work.before_image_url,
        label: "Før",
      },
      {
        id: `${work.id}-after`,
        imageUrl: work.after_image_url,
        label: "Efter",
      }
    );
  });

  return columns;
}

export default function GalleriSection() {
  const [works, setWorks] = useState<Work[]>([]);

  useEffect(() => {
    async function fetchWorks() {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("works")
        .select(
          "id, name, breed, before_image_url, after_image_url"
        )
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (error) {
        console.error("Error fetching gallery images:", error);
        return;
      }

      setWorks(data ?? []);
    }

    fetchWorks();
  }, []);

  const columns = createColumns(works);

  return (
    <section className={classes.section}>
        <div className="container">
            <div className={classes.wrapper}>
                <div className={classes.galleryContent}>
                    <span className="eyebrow">Galleri</span>

                    <h2>
                    Små detaljer.
                    <br />
                    Stor forskel.
                    </h2>

                    <p>
                    Se forvandlingen fra før til efter.
                    Her kan du få et indblik i vores pelspleje og resultater.
                    </p>

                    <Link href="/galleri" className="btn">
                    Se hele galleriet
                    </Link>
                </div>

                <div className={classes.galleryMarquee}>
                    {columns.map((column, columnIndex) => {
                    if (column.length === 0) return null;

                    const duplicatedColumn = [...column, ...column];

                    return (
                        <div
                        key={columnIndex}
                        className={`${classes.galleryColumn} ${
                            classes[`column${columnIndex + 1}`]
                        }`}
                        >
                        <div className={classes.galleryTrack}>
                            {duplicatedColumn.map((photo, index) => (
                            <article
                                key={`${photo.id}-${index}`}
                                className={classes.galleryItem}
                            >
                                <div className={classes.galleryImage}>
                                <img
                                    src={photo.imageUrl}
                                    alt={`${photo.label.toLowerCase()} pelspleje`}
                                />

                                <span
                                    className={`${classes.imageLabel} ${
                                    photo.label === "Efter"
                                        ? classes.afterLabel
                                        : classes.beforeLabel
                                    }`}
                                >
                                    {photo.label}
                                </span>
                                </div>
                            </article>
                            ))}
                        </div>
                        </div>
                    );
                    })}
                </div>
            </div>
        </div>
    </section>
  );
}