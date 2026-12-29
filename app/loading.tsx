import classes from "./loading.module.css";

export default function Loading() {
  return (
    <div className={classes.loaderWrapper}>
      <div className={classes.loader} aria-label="Indlæser" />
    </div>
  );
}