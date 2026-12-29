import Link from "next/link";
import classes from "./PriceItem.module.css";

import PriceRow from "./PriceRow";


import {
  PawPrint,
  Scissors,
  Sparkles,
  Heart,
  Bath,
} from "lucide-react";
import { Service } from "@/types/services";

const ICONS = {
  paw: PawPrint,
  scissors: Scissors,
  sparkles: Sparkles,
  heart: Heart,
  bath: Bath,
};

type PriceItemProps = Service;

export default function PriceItem({
  id,
  name,
  description,
  pricing_type,
  price,
  prices,
  includes,
  icon,
}: PriceItemProps) {
  const Icon =
    ICONS[icon as keyof typeof ICONS] ?? PawPrint;

  return (
    <div
      className={
        pricing_type === "tiered"
          ? classes.item
          : classes.itemMini
      }
    >
      {pricing_type === "tiered" ? (
        <>
          <div className={classes.head}>
            <h3>{name}</h3>
            {description && <p>{description}</p>}
          </div>

          <div className={classes.body}>
            <div className={classes.prices}>
              {prices.map((item, index) => (
                <PriceRow
                  key={index}
                  size={item.size}
                  description={item.description}
                  price={item.price}
                />
              ))}
            </div>

            {includes.length > 0 && (
              <div className={classes.include}>
                <ul>
                  {includes.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="btn-centered">
              <Link
                href={`/book-en-tid?service=${id}`}
                className="btn"
              >
                Book en tid
              </Link>
            </div>
          </div>
        </>
      ) : (
        <>
         

          <div>
            <h3>{name}</h3>
            {description && <p>{description}</p>}
          </div>

          <div className={classes.price}>
            fra <span>{price} kr.</span>
          </div>

          <Link
            href={`/book-en-tid?service=${id}`}
            className="btn"
          >
            Book en tid
          </Link>
        </>
      )}
    </div>
  );
}