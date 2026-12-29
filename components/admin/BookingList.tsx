
"use client";

import { Fragment, useMemo, useState } from "react";
import classes from "./BookingList.module.css";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabaseClient";

type Booking = {
    id: string;
    service_id: string;
    service_size: string | null;
    start_at: string;
    end_at: string;
    customer_name: string;
    customer_phone: string;
    customer_email: string;
    pet_name: string;
    pet_breed: string | null;
    notes: string | null;
    status: "pending" | "confirmed" | "declined";
    created_at: string;
  
    service_name: string;
    display_date: string;
    display_long_date: string;
    display_start_time: string;
    display_end_time: string;
};

type Props = {
  bookings: Booking[];
};

const statusLabels = {
  pending: "Afventer",
  confirmed: "Bekræftet",
  declined: "Afvist",
};

export default function BookingList({ bookings }: Props) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [expandedBookingId, setExpandedBookingId] = useState<string | null>(null);

    const router = useRouter();
    const supabase = createClient();

    const [updatingBookingId, setUpdatingBookingId] = useState<string | null>(
    null
    );

    const [actionError, setActionError] = useState<string | null>(null);

    async function updateBookingStatus(
      bookingId: string,
      status: "confirmed" | "declined"
    ) {
      setUpdatingBookingId(bookingId);
      setActionError(null);
    
      try {
        const response = await fetch("/api/admin/bookings/status", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            booking_id: bookingId,
            status,
          }),
        });
    
        const result = await response.json();
    
        if (!response.ok) {
          setActionError(
            result.error || "Kunne ikke opdatere bookingens status."
          );
          return;
        }
    
        router.refresh();
      } catch (error) {
        console.error("Booking status update error:", error);
        setActionError("Der opstod en uventet fejl.");
      } finally {
        setUpdatingBookingId(null);
      }
    }

  const filteredBookings = useMemo(() => {
    const query = search.toLowerCase().trim();

    return bookings.filter((booking) => {
      const matchesSearch = [
        booking.customer_name,
        booking.customer_phone,
        booking.customer_email,
        booking.pet_name,
        booking.pet_breed ?? "",
        booking.service_name,
        booking.service_size ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

      const matchesStatus =
        statusFilter === "all" || booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, statusFilter]);

  const pendingCount = bookings.filter(
    (booking) => booking.status === "pending"
  ).length;

  const confirmedCount = bookings.filter(
    (booking) => booking.status === "confirmed"
  ).length;

  const declinedCount = bookings.filter(
    (booking) => booking.status === "declined"
  ).length;

  return (<>

      <section className={classes.stats}>
        <div className={classes.statCard}>
          <span className={classes.statLabel}>Alle bookinger</span>
          <span className={classes.statValue}>{bookings.length}</span>
        </div>

        <div className={classes.statCard}>
          <span className={classes.statLabel}>Afventer</span>
          <span className={classes.statValue}>{pendingCount}</span>
        </div>

        <div className={classes.statCard}>
          <span className={classes.statLabel}>Bekræftet</span>
          <span className={classes.statValue}>{confirmedCount}</span>
        </div>
      </section>

      <section className={classes.bookingSection}>
        <div className={classes.sectionHeader}>
          <h2>Alle bookinger</h2>

          <span className={classes.bookingCount}>
            {filteredBookings.length} bookinger
          </span>
        </div>

        <div className={classes.filters}>
          <input
            className={classes.search}
            type="search"
            placeholder="Søg efter kunde eller hund..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            className={classes.statusFilter}
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="all">Alle statusser</option>
            <option value="pending">Afventer</option>
            <option value="confirmed">Bekræftet</option>
            <option value="declined">Afvist</option>
          </select>
        </div>

        {filteredBookings.length === 0 ? (
          <div className={classes.emptyState}>
            <p>Ingen bookinger fundet.</p>
          </div>
        ) : (
          <div className={classes.tableWrapper}>
            <table className={classes.table}>
              <thead>
                <tr>
                  <th>Kunde</th>
                  <th>Hund</th>
                  <th>Behandling</th>
                  <th>Dato</th>
                  <th>Tid</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                
                {filteredBookings.map((booking) => {
                

                const isExpanded = expandedBookingId === booking.id;

                return (
                    <Fragment key={booking.id}>
                    <tr
                        className={`${classes.bookingRow} ${
                        isExpanded ? classes.bookingRowExpanded : ""
                        }`}
                        onClick={() =>
                        setExpandedBookingId(isExpanded ? null : booking.id)
                        }
                    >
                        <td>
                        <div className={classes.customer}>
                            {booking.customer_name}
                        </div>
                        <div className={classes.secondary}>
                            {booking.customer_phone}
                        </div>
                        <div className={classes.secondary}>
                            {booking.customer_email}
                        </div>
                        </td>

                        <td>
                        <div className={classes.customer}>{booking.pet_name}</div>
                        <div className={classes.secondary}>
                            {booking.pet_breed || "—"}
                        </div>
                        </td>

                        <td>
                        <div className={classes.customer}>{booking.service_name}</div>
                        <div className={classes.secondary}>
                            {booking.service_size || "—"}
                        </div>
                        </td>

                        <td>
                        {booking.display_date}
                        </td>

                        <td className={classes.time}>
                        {booking.display_start_time}
                        {" – "}
                        {booking.display_end_time}
                        </td>

                        <td>
                        <span
                            className={`${classes.status} ${classes[booking.status]}`}
                        >
                            {statusLabels[booking.status]}
                        </span>
                        </td>
                    </tr>

                    {isExpanded && (
                        <tr className={classes.detailsRow} key={`${booking.id}-details`}>
                        <td colSpan={6}>
                            <div className={classes.details}>
                            <div className={classes.detailsHeader}>
                                <div>
                                <span className={classes.detailsEyebrow}>
                                    BOOKING DETAILS
                                </span>
                                <h3>{booking.pet_name}</h3>
                                </div>

                                <button
                                type="button"
                                className={classes.closeDetails}
                                onClick={(event) => {
                                    event.stopPropagation();
                                    setExpandedBookingId(null);
                                }}
                                >
                                Luk ×
                                </button>
                            </div>

                            <div className={classes.detailsGrid}>
                                <div className={classes.detailsItem}>
                                <span>Kunde</span>
                                <strong>{booking.customer_name}</strong>
                                </div>

                                <div className={classes.detailsItem}>
                                <span>Telefon</span>
                                <strong>{booking.customer_phone}</strong>
                                </div>

                                <div className={classes.detailsItem}>
                                <span>Email</span>
                                <strong>{booking.customer_email}</strong>
                                </div>

                                <div className={classes.detailsItem}>
                                <span>Hundens race</span>
                                <strong>{booking.pet_breed || "Ikke angivet"}</strong>
                                </div>

                                <div className={classes.detailsItem}>
                                <span>Behandling</span>
                                <strong>{booking.service_name}</strong>
                                </div>

                                <div className={classes.detailsItem}>
                                <span>Størrelse</span>
                                <strong>{booking.service_size || "Ikke angivet"}</strong>
                                </div>

                                <div className={classes.detailsItem}>
                                <span>Dato</span>
                                <strong>
                                    {booking.display_date}
                                </strong>
                                </div>

                                <div className={classes.detailsItem}>
                                <span>Tidspunkt</span>
                                <strong>
                                {booking.display_start_time}
                                {" – "}
                                {booking.display_end_time}
                                </strong>
                                </div>
                            </div>
                            {booking.status === "pending" && (
                                <div className={classes.actions}>
                                    <button
                                    type="button"
                                    className={classes.confirmButton}
                                    disabled={updatingBookingId === booking.id}
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        updateBookingStatus(booking.id, "confirmed");
                                    }}
                                    >
                                    {updatingBookingId === booking.id
                                        ? "Opdaterer..."
                                        : "Bekræft booking"}
                                    </button>

                                    <button
                                    type="button"
                                    className={classes.declineButton}
                                    disabled={updatingBookingId === booking.id}
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        updateBookingStatus(booking.id, "declined");
                                    }}
                                    >
                                    Afvis booking
                                    </button>
                                </div>
                            )}

                            {actionError && (
                                <p className={classes.actionError}>{actionError}</p>
                            )}

                            {booking.notes && (
                                <div className={classes.notes}>
                                <span>Bemærkninger</span>
                                <p>{booking.notes}</p>
                                </div>
                            )}
                            </div>
                        </td>
                        </tr>
                    )}
                    </Fragment>
                );
                })}

              </tbody>
            </table>
          </div>
        )}
      </section>
    </>);
}
