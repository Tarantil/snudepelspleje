"use client";

import { useCallback, useEffect, useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
} from "date-fns";
import { da } from "date-fns/locale";
import "react-day-picker/style.css";
import classes from "./AvailabilityCalendar.module.css";
import Calendar from "@/components/Calendar";

type Interval = {
  start_time: string;
  end_time: string;
};

type AvailabilityDay = {
  id: string;
  date: string;
  is_available: boolean;
  availability_intervals: {
    id: string;
    start_time: string;
    end_time: string;
  }[];
};



export default function AvailabilityCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [days, setDays] = useState<AvailabilityDay[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [isAvailable, setIsAvailable] = useState(true);
  const [intervals, setIntervals] = useState<Interval[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState("");

  const loadAvailability = useCallback(async () => {
    setLoading(true);
    setError(null);

    const month = format(currentMonth, "yyyy-MM");

    try {
      const response = await fetch(
        `/api/admin/availability?month=${month}`
      );

      if (!response.ok) {
        throw new Error("Kunne ikke hente kalenderen.");
      }

      const data: AvailabilityDay[] = await response.json();

      setDays(data);
    } catch (error) {
      console.error(error);
      setError("Kunne ikke hente tilgængelighed.");
    } finally {
      setLoading(false);
    }
  }, [currentMonth]);

  useEffect(() => {
    loadAvailability();
  }, [loadAvailability]);

  const availableDates = days
    .filter(
      (day) =>
        day.is_available &&
        day.availability_intervals.length > 0
    )
    .map((day) => {
      const [year, month, date] = day.date.split("-").map(Number);

      return new Date(year, month - 1, date);
    });

  const closedDates = days
    .filter((day) => !day.is_available)
    .map((day) => {
      const [year, month, date] = day.date.split("-").map(Number);

      return new Date(year, month - 1, date);
    });

  function isSameDate(date1: Date, date2: Date) {
    return format(date1, "yyyy-MM-dd") === format(date2, "yyyy-MM-dd");
  }

  function handleDateSelect(date: Date | undefined) {
    setSelectedDate(date);
    setSuccess("");
    setError(null);

    if (!date) {
      return;
    }

    const dateString = format(date, "yyyy-MM-dd");

    const existing = days.find((day) => day.date === dateString);

    setIsAvailable(existing?.is_available ?? true);

    setIntervals(
      existing?.availability_intervals.map((interval) => ({
        start_time: interval.start_time.slice(0, 5),
        end_time: interval.end_time.slice(0, 5),
      })) ?? []
    );
  }

  function addInterval() {
    setIntervals((current) => [
      ...current,
      {
        start_time: "09:00",
        end_time: "12:00",
      },
    ]);
  }

  function updateInterval(
    index: number,
    field: keyof Interval,
    value: string
  ) {
    setIntervals((current) =>
      current.map((interval, i) =>
        i === index
          ? { ...interval, [field]: value }
          : interval
      )
    );
  }

  function removeInterval(index: number) {
    setIntervals((current) =>
      current.filter((_, i) => i !== index)
    );
  }

  async function saveAvailability() {
    if (!selectedDate) return;

    setSaving(true);
    setError(null);
    setSuccess("");

    try {
      const response = await fetch("/api/admin/availability", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          date: format(selectedDate, "yyyy-MM-dd"),
          is_available: isAvailable,
          intervals: isAvailable ? intervals : [],
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Kunne ikke gemme.");
      }

      await loadAvailability();

      setSuccess("Ændringer gemt.");
    } catch (error) {
      console.error(error);
      setError("Kunne ikke gemme ændringerne.");
    } finally {
      setSaving(false);
    }
  }

  return (
      <div className={classes.layout}>
        <section className={classes.calendarCard}>
            
          
          <Calendar
            currentMonth={currentMonth}
            onMonthChange={setCurrentMonth}
            selectedDate={selectedDate}
            onDateSelect={handleDateSelect}
            availableDates={availableDates}
            closedDates={closedDates}
            mode="admin"
          />


          <div className={classes.legend}>
            <span>
              <i className={classes.availableDot} />
              Tilgængelig
            </span>
            <span>
              <i className={classes.closedDot} />
              Lukket
            </span>
          </div>

          {loading && (
            <p className={classes.info}>Indlæser kalender...</p>
          )}

          {error && (
            <p className={classes.error}>{error}</p>
          )}
        </section>

        <section className={classes.editor}>
          {selectedDate ? (
            <>
              <div className={classes.editorHeader}>
                <p className={classes.eyebrow}>REDIGER DAG</p>
                <h2>
                  {format(selectedDate, "EEEE d. MMMM yyyy", {
                    locale: da,
                  })}
                </h2>
              </div>

              <label className={classes.availabilityToggle}>
                <span>
                  <strong>Tilgængelig</strong>
                  <small>
                    Kan kunder booke denne dag?
                  </small>
                </span>

                <input
                  type="checkbox"
                  checked={isAvailable}
                  onChange={(event) =>
                    setIsAvailable(event.target.checked)
                  }
                />
              </label>

              {isAvailable && (
                <div className={classes.intervals}>
                  <div className={classes.intervalsHeader}>
                    <h3>Arbejdstider</h3>

                    <button
                      type="button"
                      className={classes.addButton}
                      onClick={addInterval}
                    >
                      + Tilføj tid
                    </button>
                  </div>

                  {intervals.length === 0 && (
                    <p className={classes.info}>
                      Tilføj tidsintervaller.
                    </p>
                  )}

                  {intervals.map((interval, index) => (
                    <div
                      className={classes.interval}
                      key={index}
                    >
                      <input
                        type="time"
                        value={interval.start_time}
                        onChange={(event) =>
                          updateInterval(
                            index,
                            "start_time",
                            event.target.value
                          )
                        }
                      />

                      <span>–</span>

                      <input
                        type="time"
                        value={interval.end_time}
                        onChange={(event) =>
                          updateInterval(
                            index,
                            "end_time",
                            event.target.value
                          )
                        }
                      />

                      <button
                        type="button"
                        className={classes.removeButton}
                        onClick={() => removeInterval(index)}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {success && (
                <p className={classes.success}>{success}</p>
              )}

              {error && (
                <p className={classes.error}>{error}</p>
              )}

              <button
                type="button"
                className="btn btn-mini"
                onClick={saveAvailability}
                disabled={saving}
              >
                {saving ? "Gemmer..." : "Gem ændringer"}
              </button>
            </>
          ) : (
            <div className={classes.emptyEditor}>
              <h2>Vælg en dag</h2>
              <p>
                Vælg en dato i kalenderen for at redigere
                arbejdstider.
              </p>
            </div>
          )}
        </section>
      </div>
  );
}
