
import { MoveLeft, MoveRight } from "lucide-react";
import classes from "./Step.module.css";

type StepProps = {
  title: string;
  canContinue?: boolean;
  children: React.ReactNode;
  onContinue?: () => void;
  onBack?: () => void;
  summary?: React.ReactNode;
  continueLabel?: string;
  finish?:boolean;
};

export default function Step({
  title,
  canContinue,
  onBack,
  onContinue,
  children,
  summary,
  continueLabel = "Videre",
  finish,
}: StepProps) {
  return (
    <div className={classes.step}>
      <h3>{title}</h3>
      <div className={classes.body}>
        {children}
      </div>
      <div className={classes.footer}>
        {onBack && <button
          className="btn btn-outline"
          type="button"
          onClick={onBack}
        >
          <MoveLeft strokeWidth={1} />
          Tilbage
        </button>}
        <div className={classes.summary}>
          {summary}
        </div>

        {(onContinue || finish) && <button
          className="btn"
          type={finish ? "submit" : "button"}
          disabled={!canContinue}
          onClick={finish ? undefined : onContinue}
        >
          {finish ? "Send booking" : continueLabel}
          {finish ? null : <MoveRight strokeWidth={1} />}
        </button>}
      </div>
    </div>
  );
}
