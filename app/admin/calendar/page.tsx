import { requireAdmin } from "@/lib/supabase/auth";
import Calendar from "../../../components/admin/AvailabilityCalendar";
import classes from "../admin.module.css";
import { Metadata } from "next";
export const instant = false;

export const metadata: Metadata = {
    title: "Tilgængelighed | Snude Pelspleje",
    robots: {
      index: false,
      follow: false,
    },
};

export default async function CalendarPage() {
    await requireAdmin();

    return (
        <section className={classes.page}>
            <header className={classes.header}>
                <div>
                <p className={classes.eyebrow}>ADMINISTRATION</p>
                <h1 className={classes.title}>Tilgængelighed</h1>
                <p className={classes.subtitle}>
                    Administrer dine arbejdstider og ledige dage.
                </p>
                </div>
            </header>
            <Calendar />
        </section>
    );
}