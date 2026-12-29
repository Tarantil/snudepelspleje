"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import classes from "./BookingForm.module.css";

import PackageSelector from "./PackageSelector";
import DateTimeSelector from "./DateTimeSelector";
import InfoSection from "./InfoSection";
import Step from "./Step";

import { Check } from "lucide-react";

import type { CustomerInfo, SelectedSlot } from "@/types/booking";
import { Service } from "@/types/services";


export default function BookingForm() {
  
  const [activeSection, setActiveSection] = useState<
    "package" | "time" | "info"
  >("package");

  const [activePackage, setActivePackage] = useState<string | null>(null);
  const [activeSize, setActiveSize] = useState<string | null>(null);

  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const [selectedSlot, setSelectedSlot] = useState<SelectedSlot>({
    start: null,
    end: null,
  });

  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    name: "",
    phone: "",
    email: "",
    petName: "",
    breed: "",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const formTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    formTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [activeSection, submitError, isSubmitted]);
  

  const isTieredPackage = selectedService?.pricing_type === "tiered";

  const activePackageDuration = selectedService?.duration ?? 0;

  const isPackageCompleted =
    activePackage !== null &&
    (!isTieredPackage || activeSize !== null);

  const isTimeCompleted =
    selectedSlot.start !== null &&
    selectedSlot.end !== null;

  const isInfoCompleted =
    customerInfo.name.trim() !== "" &&
    customerInfo.phone.trim() !== "" &&
    customerInfo.email.trim() !== "" &&
    customerInfo.petName.trim() !== "";

  const steps = [
    {
      id: "package",
      label: "Vælg behandling",
      completed: isPackageCompleted,
    },
    {
      id: "time",
      label: "Vælg dato & tidspunkt",
      completed: isTimeCompleted,
    },
    {
      id: "info",
      label: "Dine oplysninger",
      completed: isInfoCompleted,
    },
  ];

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (
      !isInfoCompleted ||
      !activePackage ||
      !selectedSlot.start ||
      !selectedSlot.end
    ) {
      setSubmitError("Udfyld venligst alle obligatoriske felter.");
      return;
    }

    const email = customerInfo.email.trim();
    const phone = customerInfo.phone.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+]?[\d\s()-]{8,20}$/;

    if (!emailRegex.test(email)) {
      setSubmitError("Indtast venligst en gyldig emailadresse.");
      return;
    }

    if (!phoneRegex.test(phone)) {
      setSubmitError("Indtast venligst et gyldigt telefonnummer.");
      return;
    }

    if (selectedSlot.start <= new Date()) {
      setSubmitError("Vælg venligst et tidspunkt i fremtiden.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const booking = {
      service_id: activePackage,
      service_size: isTieredPackage ? activeSize : null,

      start_at: selectedSlot.start.toISOString(),
      end_at: selectedSlot.end.toISOString(),

      customer_name: customerInfo.name.trim(),
      customer_phone: phone,
      customer_email: email,

      pet_name: customerInfo.petName.trim(),
      pet_breed: customerInfo.breed.trim() || null,
      notes: customerInfo.notes.trim() || null,

      status: "pending",
    };

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(booking),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Kunne ikke oprette booking.");
      }

      setIsSubmitted(true);
    } catch (error) {
      console.error("Booking error:", error);
      setSubmitError("Noget gik galt. Prøv venligst igen.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div ref={formTopRef} className={classes.formWrapper}>
        <div  className={classes.success}>
          <div className={classes.successIcon}>
            <Check size={32} strokeWidth={1.5} />
          </div>

          <h2>Tak for din booking!</h2>

          <p>
            Vi glæder os til at møde dig og din pelsven.
            Vi kontakter dig snart for at bekræfte tiden.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div ref={formTopRef} className={classes.formWrapper}>
      <div className={classes.steps}>
        {steps.map((step, index) => {
          const isActive = activeSection === step.id;
          const isCompleted = step.completed && !isActive;

          return (
            <Fragment key={step.id}>
              <div
                className={`${classes.step} ${
                  isActive ? classes.active : ""
                } ${isCompleted ? classes.completed : ""}`}
              >
                <span className={classes.number}>
                  {isCompleted ? <Check /> : index + 1}
                </span>

                <span>{step.label}</span>
              </div>

              {index < steps.length - 1 && (
                <div className={classes.connector} />
              )}
            </Fragment>
          );
        })}
      </div>

      <form className={classes.body} onSubmit={handleSubmit}>
        {activeSection === "package" && (
          <Step
            title="Vælg behandling"
            canContinue={isPackageCompleted}
            onContinue={() => setActiveSection("time")}
          >
            <PackageSelector
              activePackage={activePackage}
              activeSize={activeSize}
              onActivePackage={setActivePackage}
              onActiveSize={setActiveSize}
              onSelectedService={setSelectedService}
            />
          </Step>
        )}

        {activeSection === "time" && (
          <Step
            title="Vælg dato og tidspunkt"
            canContinue={isTimeCompleted}
            onBack={() => setActiveSection("package")}
            onContinue={() => setActiveSection("info")}
            summary={
              selectedSlot.start && (
                <>
                  <span>
                    {selectedSlot.start.toLocaleDateString("da-DK", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                    })}
                  </span>

                  <strong>
                    {selectedSlot.start.toLocaleTimeString("da-DK", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </strong>
                </>
              )
            }
          >
            <DateTimeSelector
              serviceDuration={activePackageDuration}
              selectedSlot={selectedSlot}
              onSelectedSlot={setSelectedSlot}
            />
          </Step>
        )}

        {activeSection === "info" && (
          <Step
            title="Dine oplysninger"
            onBack={() => setActiveSection("time")}
            canContinue={isInfoCompleted}
            finish={true}
            continueLabel={isSubmitting ? "Sender..." : "Send booking"}
          >
            {submitError && (
              <div className={classes.error}>
                <p>{submitError}</p>
              </div>
            )}

            <InfoSection
              info={customerInfo}
              onInfoChange={setCustomerInfo}
            />
          </Step>
        )}
      </form>
    </div>
  );
}