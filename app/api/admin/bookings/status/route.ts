
import { requireAdmin } from "@/lib/supabase/auth";
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const TIME_ZONE = "Europe/Copenhagen";

type BookingStatus = "confirmed" | "declined";

function escapeHtml(value: string | null | undefined) {
  return (value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("da-DK", {
    timeZone: TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function formatTime(date: string) {
  return new Intl.DateTimeFormat("da-DK", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

// Escape text for iCalendar format
function escapeICalendarText(value: string | null | undefined) {
  return (value ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

// Convert ISO date to iCalendar UTC format
function formatICalendarDate(date: string) {
  return new Date(date)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

function buildCalendarFile({
  bookingId,
  customerName,
  petName,
  serviceName,
  serviceSize,
  startAt,
  endAt,
}: {
  bookingId: string;
  customerName: string;
  petName: string;
  serviceName: string;
  serviceSize: string | null;
  startAt: string;
  endAt: string;
}) {
  const now = formatICalendarDate(new Date().toISOString());
  const start = formatICalendarDate(startAt);
  const end = formatICalendarDate(endAt);

  const summary = `Grooming – ${petName}`;

  const description = [
    `Behandling: ${serviceName}`,
    serviceSize ? `Størrelse: ${serviceSize}` : null,
    `Kæledyr: ${petName}`,
    `Kunde: ${customerName}`,
    "Snude Pelspleje",
  ]
    .filter(Boolean)
    .join("\n");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Snude Pelspleje//Booking//DA",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${bookingId}@snudepelspleje.dk`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeICalendarText(summary)}`,
    `DESCRIPTION:${escapeICalendarText(description)}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n") + "\r\n";
}

function buildStatusEmail({
  customerName,
  petName,
  serviceName,
  serviceSize,
  startAt,
  status,
}: {
  customerName: string;
  petName: string;
  serviceName: string;
  serviceSize: string | null;
  startAt: string;
  status: BookingStatus;
}) {
  const isConfirmed = status === "confirmed";

  const title = isConfirmed
    ? "Din booking er bekræftet!"
    : "Din booking er desværre blevet afvist";

  const message = isConfirmed
    ? "Vi glæder os til at byde dig og din pelsven velkommen."
    : "Vi er desværre nødt til at afvise din booking. Vi beklager ulejligheden.";

  const accentColor = isConfirmed ? "#3A9EAE" : "#B96A5B";

  const calendarMessage = isConfirmed
    ? `
      <div style="margin:24px 0;padding:20px;background:#DEF4FF;border-radius:12px;">
        <p style="margin:0;font-size:15px;line-height:1.6;">
          <strong>Husk din aftale 🐾</strong><br />
          Du finder en kalenderinvitation vedhæftet denne email.
          Åbn filen og tilføj aftalen til din kalender.
        </p>
      </div>
    `
    : "";

  return `
    <!DOCTYPE html>
    <html lang="da">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body style="margin:0;padding:0;background:#F9F5F1;font-family:Arial,sans-serif;color:#3D4949;">
        <div style="max-width:600px;margin:0 auto;padding:32px 16px;">
          <div style="background:#FFFFFF;border-radius:16px;overflow:hidden;">
            <div style="padding:32px;background:#F5EDE3;text-align:center;">
              <h1 style="margin:0;color:${accentColor};font-size:26px;">
                ${title}
              </h1>
            </div>

            <div style="padding:32px;">
              <p style="font-size:16px;line-height:1.6;">
                Hej ${escapeHtml(customerName)},
              </p>

              <p style="font-size:16px;line-height:1.6;">
                ${message}
              </p>

              <div style="margin:24px 0;padding:20px;background:#F9F5F1;border-radius:12px;">
                <p style="margin:0 0 12px;font-size:15px;">
                  <strong>Behandling:</strong>
                  ${escapeHtml(serviceName)}
                </p>

                ${
                  serviceSize
                    ? `<p style="margin:0 0 12px;font-size:15px;">
                        <strong>Størrelse:</strong>
                        ${escapeHtml(serviceSize)}
                      </p>`
                    : ""
                }

                <p style="margin:0 0 12px;font-size:15px;">
                  <strong>Dit kæledyr:</strong>
                  ${escapeHtml(petName)}
                </p>

                <p style="margin:0 0 12px;font-size:15px;">
                  <strong>Dato:</strong>
                  ${formatDate(startAt)}
                </p>

                <p style="margin:0;font-size:15px;">
                  <strong>Klokkeslæt:</strong>
                  ${formatTime(startAt)}
                </p>
              </div>

              ${calendarMessage}

              <p style="font-size:15px;line-height:1.6;">
                Med venlig hilsen<br />
                <strong>Snude Pelspleje</strong>
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
}

export async function PATCH(request: Request) {
  try {
    const supabase = await requireAdmin();

    const body = await request.json();

    const bookingId = body.booking_id;
    const status = body.status as BookingStatus;

    if (
      typeof bookingId !== "string" ||
      !bookingId.trim() ||
      !["confirmed", "declined"].includes(status)
    ) {
      return NextResponse.json(
        { error: "Ugyldige oplysninger." },
        { status: 400 }
      );
    }

    // Get the booking
    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .select(
        "id, status, customer_name, customer_email, pet_name, service_size, start_at, end_at, service_uuid"
      )
      .eq("id", bookingId)
      .single();

    if (bookingError || !booking) {
      return NextResponse.json(
        { error: "Booking blev ikke fundet." },
        { status: 404 }
      );
    }

    // Only pending bookings can be changed
    if (booking.status !== "pending") {
      return NextResponse.json(
        { error: "Bookingens status er allerede blevet ændret." },
        { status: 409 }
      );
    }

    // Get service name
    const { data: service, error: serviceError } = await supabase
      .from("services")
      .select("name")
      .eq("id", booking.service_uuid)
      .single();

    if (serviceError || !service) {
      return NextResponse.json(
        { error: "Kunne ikke finde behandlingens oplysninger." },
        { status: 500 }
      );
    }

    // Update status only if it is still pending
    const { data: updatedBooking, error: updateError } = await supabase
      .from("bookings")
      .update({ status })
      .eq("id", bookingId)
      .eq("status", "pending")
      .select("id")
      .maybeSingle();

    if (updateError) {
      console.error("Booking status update error:", updateError);

      return NextResponse.json(
        { error: "Kunne ikke opdatere bookingens status." },
        { status: 500 }
      );
    }

    if (!updatedBooking) {
      return NextResponse.json(
        { error: "Bookingens status er allerede blevet ændret." },
        { status: 409 }
      );
    }

    // Create calendar attachment only for confirmed bookings
    const attachments =
      status === "confirmed"
        ? [
            {
              filename: "snude-pelspleje-booking.ics",
              content: Buffer.from(
                buildCalendarFile({
                  bookingId: booking.id,
                  customerName: booking.customer_name,
                  petName: booking.pet_name,
                  serviceName: service.name,
                  serviceSize: booking.service_size,
                  startAt: booking.start_at,
                  endAt: booking.end_at,
                })
              ),
            },
          ]
        : undefined;

    // Send email to customer
    const emailResult = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: booking.customer_email,
      subject:
        status === "confirmed"
          ? "Din booking hos Snude Pelspleje er bekræftet"
          : "Opdatering om din booking hos Snude Pelspleje",
      html: buildStatusEmail({
        customerName: booking.customer_name,
        petName: booking.pet_name,
        serviceName: service.name,
        serviceSize: booking.service_size,
        startAt: booking.start_at,
        status,
      }),
      ...(attachments ? { attachments } : {}),
    });

    if (emailResult.error) {
      console.error("Booking status email error:", emailResult.error);

      return NextResponse.json({
        success: true,
        emailSent: false,
        message:
          "Status blev opdateret, men emailen kunne ikke sendes.",
      });
    }

    return NextResponse.json({
      success: true,
      emailSent: true,
    });
  } catch (error) {
    console.error("Booking status API error:", error);

    return NextResponse.json(
      { error: "Der opstod en uventet fejl." },
      { status: 500 }
    );
  }
}
