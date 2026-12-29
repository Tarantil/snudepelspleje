"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import classes from "./DeleteServiceButton.module.css";
import { deleteService } from "@/app/admin/services/actions";

type DeleteServiceButtonProps = {
  serviceId: string;
};

export default function DeleteServiceButton({
  serviceId,
}: DeleteServiceButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState("");

  const handleDelete = () => {
    const confirmed = window.confirm(
      "Er du sikker på, at du vil slette denne behandling?"
    );

    if (!confirmed) return;

    setErrorMessage("");

    startTransition(async () => {
      try {
        await deleteService(serviceId);
      } catch (error) {
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Kunne ikke slette behandlingen."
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
        aria-label="Slet behandling"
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
