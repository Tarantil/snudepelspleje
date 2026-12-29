import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <span className={styles.code}>404</span>

        <h1>Ups! Denne side findes ikke.</h1>

        <p>
          Det ser ud til, at siden er blevet væk.
          Men bare rolig – vi hjælper dig tilbage.
        </p>

        <Link href="/" className="btn">
          Tilbage til forsiden
        </Link>
      </div>
    </main>
  );
}