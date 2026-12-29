
"use client";

import Image from "next/image";
import type { Work } from "@/types/work";
import classes from "./Work.module.css";

type WorkProps = Work & {
  onImageClick: (imageIndex: number) => void;
};

export default function Work({
  before_image_url,
  after_image_url,
  name,
  breed,
  description,
  onImageClick,
}: WorkProps) {
  return (
    <div className={classes.item}>
      <div className={classes.images}>
        <button
          type="button"
          className={classes.image}
          onClick={() => onImageClick(0)}
          aria-label={`${name} - før`}
        >
          <Image
            src={before_image_url}
            alt={`${name} - før`}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className={classes.photo}
          />

          <span className={classes.label}>Før</span>
        </button>

        <button
          type="button"
          className={classes.image}
          onClick={() => onImageClick(1)}
          aria-label={`${name} - efter`}
        >
          <Image
            src={after_image_url}
            alt={`${name} - efter`}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className={classes.photo}
          />

          <span className={`${classes.label} ${classes.labelEfter}`}>
            Efter
          </span>
        </button>
      </div>

      <div className={classes.content}>
        <h5>{name}</h5>

        {breed && <p><i>{breed}</i></p>}

        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
