
"use client";

import { useEffect, useState } from "react";
import { DayPicker } from "react-day-picker";
import { isSameDay, startOfDay } from "date-fns";
import { da } from "date-fns/locale";

import classes from "./Calendar.module.css";

type CalendarProps = {
  currentMonth: Date;
  onMonthChange: (month: Date) => void;
  selectedDate: Date | undefined;
  onDateSelect: (date: Date | undefined) => void;
  availableDates?: Date[];
  closedDates?: Date[];
  mode?: "booking" | "admin";
};

export default function Calendar({
  currentMonth,
  onMonthChange,
  selectedDate,
  onDateSelect,
  availableDates = [],
  closedDates = [],
  mode = "booking",
}: CalendarProps) {
  const [today, setToday] = useState<Date | undefined>();

  useEffect(() => {
    setToday(startOfDay(new Date()));
  }, []);

  const disabled =
    mode === "booking"
      ? [
          ...(today ? [{ before: today }] : []),
          (date: Date) =>
            !availableDates.some((availableDate) =>
              isSameDay(date, availableDate)
            ),
        ]
      : today
        ? { before: today }
        : undefined;

  return (
    <div className={classes.calendar}>
      <DayPicker
        mode="single"
        month={currentMonth}
        onMonthChange={onMonthChange}
        selected={selectedDate}
        onSelect={onDateSelect}
        locale={da}
        disabled={disabled}
        modifiers={{
          available: availableDates,
          closed: closedDates,
        }}
        modifiersClassNames={{
          available: classes.available,
          closed: classes.closed,
        }}
        classNames={{
          root: classes.calendarRoot,
          months: classes.months,
          month: classes.month,
          month_caption: classes.monthCaption,
          caption_label: classes.captionLabel,
          nav: classes.nav,
          button_previous: classes.navButton,
          button_next: classes.navButton,
          month_grid: classes.monthGrid,
          weekdays: classes.weekdays,
          weekday: classes.weekday,
          week: classes.week,
          day: classes.day,
          day_button: classes.dayButton,
          selected: classes.selected,
          today: classes.today,
          disabled: classes.disabled,
          outside: classes.outside,
        }}
      />
    </div>
  );
}
