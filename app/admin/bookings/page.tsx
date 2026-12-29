import { requireAdmin } from "@/lib/supabase/auth";
import BookingList from "../../../components/admin/BookingList";
import classes from "../admin.module.css";
import { Metadata } from "next";

export const instant = false;

const dateFormatter = new Intl.DateTimeFormat("da-DK", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Europe/Copenhagen",
});

const longDateFormatter = new Intl.DateTimeFormat("da-DK", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Copenhagen",
});

const timeFormatter = new Intl.DateTimeFormat("da-DK", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Copenhagen",
});

export const metadata: Metadata = {
  title: "Bookinger | Snude Pelspleje",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminBookingsPage() {
  const supabase = await requireAdmin();

  const { data, error } = await supabase
    .from("bookings")
    .select(`
      *,
      service:services (
        id,
        name,
        pricing_type
      )
    `)
    .order("start_at", { ascending: true });

  if (error) {
    console.error("Bookings error:", error);
    return <p>Kunne ikke hente bookinger.</p>;
  }

  const bookings = (data ?? []).map((booking) => {
    const start = new Date(booking.start_at);
    const end = new Date(booking.end_at);

    return {
      ...booking,
      service_name: booking.service?.name ?? booking.service_id,
      display_date: dateFormatter.format(start),
      display_long_date: longDateFormatter.format(start),
      display_start_time: timeFormatter.format(start),
      display_end_time: timeFormatter.format(end),
    };
  });

  return (
    <section className={classes.page}>
      <header className={classes.header}>
        <div>
          <p className={classes.eyebrow}>Snude Pelspleje · Admin</p>
          <h1 className={classes.title}>Bookinger</h1>
          <p className={classes.description}>
            Hold styr på dine kunders bookinger.
          </p>
        </div>
      </header>

      <BookingList bookings={bookings} />
    </section>
  );
}
