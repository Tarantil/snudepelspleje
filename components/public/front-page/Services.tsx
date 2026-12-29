
import Link from "next/link";
import {
  Bath,
  Scissors,
  PawPrint,
  Brush,
} from "lucide-react";

import classes from "./Services.module.css";

const services = [
  {
    title: "Bad og føn",
    icon: Bath,
    position: "topLeft",
  },
  {
    title: "Pelspleje",
    icon: Scissors,
    position: "topRight",
  },
  {
    title: "Klipning af kløer",
    icon: PawPrint,
    position: "bottomLeft",
  },
  {
    title: "Pelspleje til katte",
    icon: Brush,
    position: "bottomRight",
  },
];

export default function Services() {
  return (
    <section className={classes.section}>
      <div className="container">
        <div className={classes.inner}>
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className={`${classes.service} ${
                  classes[service.position]
                }`}
              >
                <Icon
                  className={classes.icon}
                  strokeWidth={1.6}
                  size={30}
                />

                <span>{service.title}</span>
              </div>
            );
          })}

          <div className={classes.content}>
            <span className="eyebrow">
              Behandlinger
            </span>

            <h2>Hvad kan jeg hjælpe med?</h2>

            <p>
              Jeg tilbyder en række behandlinger, der tilpasses
              dit kæledyrs behov, race og pels. Alt foregår i
              rolige omgivelser med fokus på tryghed og velvære.
            </p>

            <Link href="/priser" className="btn btn-outline-white">
              Se alle behandlinger
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
