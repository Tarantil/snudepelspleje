"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import classes from "./DeleteWorkButton.module.css";
import { deleteWork } from "@/app/admin/works/actions";

type DeleteWorkButtonProps = {
  workId: string;
};

export default function DeleteWorkButton({
  workId,
}: DeleteWorkButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState("");

  const handleDelete = () => {
    const confirmed = window.confirm(
      "Er du sikker på, at du vil slette dette arbejde? Billederne slettes også."
    );

    if (!confirmed) return;

    setErrorMessage("");

    startTransition(async () => {
      try {
        await deleteWork(workId);
      } catch (error) {
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Kunne ikke slette arbejdet."
        );
      }
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={handleDelete}
        disabled={isPending}
        className={classes.deleteButton}
        aria-label="Slet arbejde"
        >
        <Trash2 size={16} />
        <span>{isPending ? "Sletter..." : "Slet"}</span>
        </button>

      {errorMessage && (
        <p role="alert" style={{ color: "red", marginTop: "8px" }}>
          {errorMessage}
        </p>
      )}
    </>
  );
}
