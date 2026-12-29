
"use client";

import { useEffect, useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
} from "date-fns";
import { da } from "date-fns/locale";
import "react-day-picker/style.css";
import classes from "./DateTimeSelector.module.css";
import { SelectedSlot } from "@/types/booking";
import Calendar from "../../Calendar";


type AvailabilityInterval = {
  id: string;
  start_time: string;
  end_time: string;
};

type AvailabilityDay = {
  id: string;
  date: string;
  is_available: boolean;
  availability_intervals: AvailabilityInterval[];
};

type OccupiedBooking = {
  id: string;
  start_at: string;
  end_at: string;
  status: string;
};

type AvailabilityResponse = {
  days: AvailabilityDay[];
  bookings: OccupiedBooking[];
};

type DateTimeSelectorProps = {
  serviceDuration: number;
  selectedSlot: SelectedSlot;
  onSelectedSlot: (date: SelectedSlot) => void;
};

export default function DateTimeSelector({
  serviceDuration,
  selectedSlot,
  onSelectedSlot,
}: DateTimeSelectorProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [availability, setAvailability] = useState<AvailabilityDay[]>([]);
  const [bookings, setBookings] = useState<OccupiedBooking[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    selectedSlot.start ?? undefined
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAvailability() {
      setLoading(true);
      setError(null);

      const start = format(startOfMonth(currentMonth), "yyyy-MM-dd");
      const end = format(endOfMonth(currentMonth), "yyyy-MM-dd");

      try {
        const response = await fetch(
          `/api/availability?start=${start}&end=${end}`
        );

        if (!response.ok) {
          throw new Error("Could not load availability.");
        }

        const data: AvailabilityResponse = await response.json();

        setAvailability(data.days);
        setBookings(data.bookings);
      } catch (error) {
        setError("Kunne ikke hente ledige tider.");
      } finally {
        setLoading(false);
      }
    }

    fetchAvailability();
  }, [currentMonth]);

  const availableDates = availability
    .filter((day) => day.is_available)
    .filter((day) => day.availability_intervals.length > 0)
    .map((day) => {
      const [year, month, date] = day.date.split("-").map(Number);

      return new Date(year, month - 1, date);
    });

  function isSameDay(date1: Date, date2: Date) {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  }

  function getTimeSlots(date: Date) {
    const dayData = availability.find((day) => {
      const [year, month, dayOfMonth] = day.date.split("-").map(Number);

      return isSameDay(
        date,
        new Date(year, month - 1, dayOfMonth)
      );
    });

    if (!dayData || !dayData.is_available) {
      return [];
    }

    const slots: SelectedSlot[] = [];
    const slotStep = 30;
    const now = new Date();

    for (const interval of dayData.availability_intervals) {
      const [startHour, startMinute] = interval.start_time
        .split(":")
        .map(Number);

      const [endHour, endMinute] = interval.end_time
        .split(":")
        .map(Number);

      const intervalStart = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        startHour,
        startMinute
      );

      const intervalEnd = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        endHour,
        endMinute
      );

      let slotStart = new Date(intervalStart);

      while (
        slotStart.getTime() + serviceDuration * 60_000 <=
        intervalEnd.getTime()
      ) {
        const slotEnd = new Date(
          slotStart.getTime() + serviceDuration * 60_000
        );

        const isPast = slotStart <= now;

        const hasConflict = bookings.some((booking) => {
          const bookingStart = new Date(booking.start_at);
          const bookingEnd = new Date(booking.end_at);

       
          return (
            slotStart.getTime() < bookingEnd.getTime() &&
            slotEnd.getTime() > bookingStart.getTime()
          );
        });

        if (!isPast && !hasConflict) {
          slots.push({
            start: new Date(slotStart),
            end: new Date(slotEnd),
          });
        }

        slotStart = new Date(
          slotStart.getTime() + slotStep * 60_000
        );
        
      }
    }

    return slots;
  }

  const timeSlots = selectedDate ? getTimeSlots(selectedDate) : [];

  function handleDateSelect(date: Date | undefined) {
    setSelectedDate(date);

    onSelectedSlot({
      start: null,
      end: null,
    });
  }

  function handleSlotSelect(slot: SelectedSlot) {
    onSelectedSlot(slot);
  }

  return (
    <div className={classes.container}>

      <Calendar
        currentMonth={currentMonth}
        onMonthChange={setCurrentMonth}
        selectedDate={selectedDate}
        onDateSelect={handleDateSelect}
        availableDates={availableDates}
        mode="booking"
      />

      <div className={classes.timeSlots}>
        {error && <p className={classes.error}>{error}</p>}

        {loading && <p>Indlæser ledige tider...</p>}

        {!loading && selectedDate && (
          <>
            <h3>
              {format(selectedDate, "EEEE d. MMMM", {
                locale: da,
              })}
            </h3>

            {timeSlots.length > 0 ? (
              <div className={classes.slots}>
                {timeSlots.map((slot) => {
                  const isSelected =
                    selectedSlot.start?.getTime() ===
                    slot.start?.getTime();
                  return (
                    <button
                      key={slot.start?.toISOString()}
                      type="button"
                      className={`${classes.slot} ${
                        isSelected ? classes.selected : ""
                      }`}
                      onClick={() => handleSlotSelect(slot)}
                    >
                      {format(slot.start!, "HH:mm")}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p>Ingen ledige tider på denne dag.</p>
            )}
          </>
        )}

        {!selectedDate && !loading && (
          <p>Vælg en dato for at se ledige tider.</p>
        )}
      </div>
    </div>
  );
}
