import Image from "next/image";
import type { Work } from "@/types/work";
import classes from "./Work.module.css";

export default function Work({
  before_image_url,
  after_image_url,
  name,
  breed,
  description,
}: Work) {
    
  return (
    <div className={classes.item}>
      <div className={classes.images}>
        <div className={classes.image}>
          <Image
            src={before_image_url}
            alt={`${name} - før`}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className={classes.photo}
          />

          <span className={classes.label}>Før</span>
        </div>

        <div className={classes.image}>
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
        </div>
      </div>

      <div className={classes.content}>
        <h5>{name}</h5>

        {breed && (
          <p>
            <i>{breed}</i>
          </p>
        )}

        {description && <p>{description}</p>}
      </div>
    </div>
  );
}