
import classes from "./Steps.module.css";
import CenterHeading from "../CenterHeading";
import { PawPrint } from "lucide-react";

const steps = [
  {
    number: "1",
    title: "Book en tid",
    description:
      "Vælg en dato og et tidspunkt, der passer dig og dit kæledyr.",
  },
  {
    number: "2",
    title: "Få en bekræftelse",
    description:
      "Jeg kontakter dig og bekræfter din tid, så du ved, det er på plads.",
  },
  {
    number: "3",
    title: "Kom til behandling",
    description:
      "Vi tager os godt af dit kæledyr i rolige og trygge omgivelser.",
  },
];

export default function Steps() {
  return (
    <section className={classes.section}>
      <div className="container">
        <CenterHeading>
          <div className="eyebrow">Så nemt er det</div>
          <h2>Fra booking til et gladere kæledyr</h2>
        </CenterHeading>

        <div className={classes.steps}>
          <svg
            className={classes.decorations}
            viewBox="0 0 760 780"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className={classes.path}
              d="M 560 105 C 680 105, 740 165, 680 225 C 650 255, 600 270, 550 280"
            />

            <path
              className={classes.path}
              d="M 200 390 C 110 405, 65 465, 105 515 C 130 545, 165 560, 205 570"
            />

            <path
              className={classes.path}
              d="M 600 665 C 690 635, 710 700, 650 740 C 620 760, 620 770, 620 780"
            />
          </svg>

          <PawPrint className={`${classes.paw} ${classes.paw1}`} />
          <PawPrint className={`${classes.paw} ${classes.paw2}`} />

          {steps.map((step) => (
            <div key={step.number} className={classes.step}>
              <span className={classes.number}>{step.number}</span>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
