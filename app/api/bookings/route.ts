import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { Resend } from "resend";

const TIME_ZONE = "Europe/Copenhagen";

function getCopenhagenDate(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  

  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  return `${year}-${month}-${day}`;
}

function getCopenhagenTime(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}
const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL = process.env.RESEND_FROM_EMAIL!;
const ADMIN_EMAIL = process.env.BOOKING_ADMIN_EMAIL!;

function formatBookingDate(date: Date) {
  return new Intl.DateTimeFormat("da-DK", {
    timeZone: TIME_ZONE,
    dateStyle: "long",
  }).format(date);
}

function formatBookingTime(date: Date) {
  return new Intl.DateTimeFormat("da-DK", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function timeToMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function buildEmailTemplate({
  title,
  greeting,
  intro,
  rows,
  footer,
}: {
  title: string;
  greeting: string;
  intro: string;
  rows: { label: string; value: string }[];
  footer: string;
}) {
  const detailsRows = rows
    .map(
      ({ label, value }) => `
        <tr>
          <td style="
            padding: 12px 14px;
            color: #246F7A;
            font-size: 14px;
            font-weight: 600;
            border-bottom: 1px solid #D7DEDC;
            width: 38%;
          ">
            ${escapeHtml(label)}
          </td>
          <td style="
            padding: 12px 14px;
            color: #3D4949;
            font-size: 14px;
            border-bottom: 1px solid #D7DEDC;
          ">
            ${escapeHtml(value)}
          </td>
        </tr>
      `
    )
    .join("");

  return `
    <div style="
      margin: 0;
      padding: 32px 16px;
      background-color: #F9F5F1;
      font-family: Arial, Helvetica, sans-serif;
      color: #3D4949;
    ">
      <div style="
        max-width: 600px;
        margin: 0 auto;
        background-color: #FFFFFF;
        border: 1px solid #D7DEDC;
        border-radius: 16px;
        overflow: hidden;
      ">
        <div style="
          padding: 28px 32px;
          text-align: center;
          background-color: #F5EDE3;
          border-bottom: 4px solid #3A9EAE;
        ">
          <p style="
            margin: 0 0 8px;
            color: #246F7A;
            font-size: 13px;
            font-weight: bold;
            letter-spacing: 2px;
            text-transform: uppercase;
          ">
            Snude Pelspleje
          </p>

          <h1 style="
            margin: 0;
            color: #3D4949;
            font-size: 25px;
            line-height: 1.4;
          ">
            ${escapeHtml(title)}
          </h1>
        </div>

        <div style="padding: 28px 32px;">
          <p style="margin: 0 0 12px; font-size: 16px;">
            ${escapeHtml(greeting)}
          </p>

          <p style="
            margin: 0 0 24px;
            font-size: 15px;
            line-height: 1.7;
          ">
            ${escapeHtml(intro)}
          </p>

          <div style="
            margin-bottom: 24px;
            border: 1px solid #D7DEDC;
            border-radius: 10px;
            overflow: hidden;
          ">
            <div style="
              padding: 13px 16px;
              background-color: #DEF4FF;
              color: #246F7A;
              font-size: 14px;
              font-weight: bold;
            ">
              Bookingdetaljer
            </div>

            <table
              role="presentation"
              cellpadding="0"
              cellspacing="0"
              width="100%"
              style="border-collapse: collapse;"
            >
              ${detailsRows}
            </table>
          </div>

          <p style="
            margin: 0;
            font-size: 14px;
            line-height: 1.7;
            color: #3D4949;
          ">
            ${escapeHtml(footer)}
          </p>
        </div>

        <div style="
          padding: 18px 32px;
          text-align: center;
          background-color: #F5EDE3;
        ">
          <p style="
            margin: 0;
            color: #246F7A;
            font-size: 13px;
            font-weight: bold;
          ">
            Snude Pelspleje
          </p>

          <p style="
            margin: 6px 0 0;
            color: #3D4949;
            font-size: 12px;
          ">
            Kærlig pleje til din firbenede ven 🐾
          </p>
        </div>
      </div>
    </div>
  `;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      service_id,
      service_size,
      start_at,
      end_at,
      customer_name,
      customer_phone,
      customer_email,
      pet_name,
      pet_breed,
      notes,
    } = body;

    // 1. Validate required fields
    if (
      !service_id ||
      !start_at ||
      !end_at ||
      !customer_name?.trim() ||
      !customer_phone?.trim() ||
      !customer_email?.trim() ||
      !pet_name?.trim()
    ) {
      return NextResponse.json(
        { error: "Udfyld venligst alle obligatoriske felter." },
        { status: 400 }
      );
    }

    if (!isValidEmail(customer_email.trim())) {
      return NextResponse.json(
        { error: "Indtast venligst en gyldig e-mailadresse." },
        { status: 400 }
      );
    }

    // 2. Validate dates
    const startDate = new Date(start_at);
    const endDate = new Date(end_at);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      endDate <= startDate
    ) {
      return NextResponse.json(
        { error: "Det valgte tidspunkt er ugyldigt." },
        { status: 400 }
      );
    }

    if (startDate <= new Date()) {
      return NextResponse.json(
        { error: "Du kan ikke booke et tidspunkt i fortiden." },
        { status: 400 }
      );
    }

    // 3. Fetch service from Supabase
    const { data: selectedService, error: serviceError } =
      await supabaseAdmin
        .from("services")
        .select("id, name, pricing_type, prices, price, duration, is_published")
        .eq("id", service_id)
        .eq("is_published", true)
        .maybeSingle();

    if (serviceError) {
      console.error("Service lookup error:", serviceError);

      return NextResponse.json(
        { error: "Kunne ikke hente behandlingen." },
        { status: 500 }
      );
    }

    if (!selectedService) {
      return NextResponse.json(
        { error: "Den valgte behandling findes ikke." },
        { status: 400 }
      );
    }

    // 4. Validate service size
    if (selectedService.pricing_type === "tiered") {
      const validSize = selectedService.prices?.some(
        (item: { size: string }) => item.size === service_size
      );

      if (!service_size || !validSize) {
        return NextResponse.json(
          { error: "Den valgte størrelse er ugyldig." },
          { status: 400 }
        );
      }
    } else if (service_size) {
      return NextResponse.json(
        { error: "Denne behandling kræver ikke en størrelse." },
        { status: 400 }
      );
    }

    // 5. Validate duration
    const expectedDuration = selectedService.duration;

    const actualDuration =
      (endDate.getTime() - startDate.getTime()) / 60000;

    if (actualDuration !== expectedDuration) {
      return NextResponse.json(
        { error: "Behandlingens varighed er ugyldig." },
        { status: 400 }
      );
    }

    // 6. Check availability for the selected date in Copenhagen
    const bookingDate = getCopenhagenDate(startDate);

    const { data: availabilityDay, error: availabilityError } =
      await supabaseAdmin
        .from("availability_days")
        .select(
          `
          id,
          date,
          is_available,
          availability_intervals (
            id,
            start_time,
            end_time
          )
        `
        )
        .eq("date", bookingDate)
        .eq("is_available", true)
        .maybeSingle();

    if (availabilityError) {
      console.error("Availability lookup error:", availabilityError);

      return NextResponse.json(
        { error: "Kunne ikke kontrollere tilgængelighed." },
        { status: 500 }
      );
    }

    if (!availabilityDay) {
      return NextResponse.json(
        { error: "Denne dato er ikke tilgængelig for booking." },
        { status: 409 }
      );
    }

    // 7. Check whether the booking fits within a working interval
    const startTime = timeToMinutes(getCopenhagenTime(startDate));
    const endTime = timeToMinutes(getCopenhagenTime(endDate));

    const fitsInterval = availabilityDay.availability_intervals.some(
      (interval: { start_time: string; end_time: string }) => {
        const intervalStart = timeToMinutes(interval.start_time);
        const intervalEnd = timeToMinutes(interval.end_time);

        return (
          startTime >= intervalStart &&
          endTime <= intervalEnd &&
          endTime > startTime
        );
      }
    );

    if (!fitsInterval) {
      return NextResponse.json(
        { error: "Det valgte tidspunkt ligger uden for åbningstiden." },
        { status: 409 }
      );
    }

    // 8. Check for existing active bookings
    const { data: conflictingBookings, error: conflictError } =
      await supabaseAdmin
        .from("bookings")
        .select("id")
        .in("status", ["pending", "confirmed"])
        .lt("start_at", endDate.toISOString())
        .gt("end_at", startDate.toISOString())
        .limit(1);

    if (conflictError) {
      console.error("Booking conflict lookup error:", conflictError);

      return NextResponse.json(
        { error: "Kunne ikke kontrollere booking." },
        { status: 500 }
      );
    }

    if (conflictingBookings && conflictingBookings.length > 0) {
      return NextResponse.json(
        {
          error:
            "Dette tidspunkt er allerede booket. Vælg venligst et andet tidspunkt.",
        },
        { status: 409 }
      );
    }

    // 9. Create booking
    const booking = {
      service_id,
      service_uuid: selectedService.id,
      service_size:
        selectedService.pricing_type === "tiered"
          ? service_size
          : null,
      start_at: startDate.toISOString(),
      end_at: endDate.toISOString(),
      customer_name: customer_name.trim(),
      customer_phone: customer_phone.trim(),
      customer_email: customer_email.trim(),
      pet_name: pet_name.trim(),
      pet_breed: pet_breed?.trim() || null,
      notes: notes?.trim() || null,
      status: "pending",
    };

    const { data, error: insertError } = await supabaseAdmin
      .from("bookings")
      .insert(booking)
      .select("id")
      .single();

    if (insertError) {
      if (insertError.code === "23P01") {
        return NextResponse.json(
          {
            error:
              "Dette tidspunkt er netop blevet booket. Vælg venligst et andet tidspunkt.",
          },
          { status: 409 }
        );
      }

      console.error("Booking insert error:", insertError);

      return NextResponse.json(
        { error: "Der opstod en fejl ved oprettelse af booking." },
        { status: 500 }
      );
    }
    // 10. Send booking emails
    const bookingDateFormatted = formatBookingDate(startDate);
    const bookingStartFormatted = formatBookingTime(startDate);
    const bookingEndFormatted = formatBookingTime(endDate);

    const serviceName = selectedService.name;

    const bookingRows = [
      {
        label: "Behandling",
        value: serviceName,
      },
      {
        label: "Dato",
        value: bookingDateFormatted,
      },
      {
        label: "Tidspunkt",
        value: `${bookingStartFormatted} – ${bookingEndFormatted}`,
      },
      {
        label: "Kæledyr",
        value: pet_name.trim(),
      },
      ...(selectedService.pricing_type === "tiered" && service_size
        ? [
            {
              label: "Størrelse",
              value: service_size,
            },
          ]
        : []),
      {
        label: "Race",
        value: pet_breed?.trim() || "Ikke angivet",
      },
    ];

    const customerEmailResult = await resend.emails.send({
      from: FROM_EMAIL,
      to: customer_email.trim(),
      subject: "Vi har modtaget din bookingforespørgsel 🐾",
      html: buildEmailTemplate({
        title: "Tak for din forespørgsel!",
        greeting: `Hej ${customer_name.trim()},`,
        intro:
          "Tak fordi du har valgt Snude Pelspleje. Vi har modtaget din bookingforespørgsel og vender tilbage med en bekræftelse hurtigst muligt.",
        rows: bookingRows,
        footer:
          "Bemærk, at tidspunktet først er endeligt, når du har modtaget en bekræftelse fra os. Vi glæder os til at tage os af din firbenede ven!",
      }),
    });
    
    if (customerEmailResult.error) {
      console.error("Customer email error:", customerEmailResult.error);
    }

    if (customerEmailResult.error) {
      console.error("Customer email error:", customerEmailResult.error);
    }

    const adminEmailResult = await resend.emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject: "Ny bookingforespørgsel 🐾",
      html: buildEmailTemplate({
        title: "Ny bookingforespørgsel",
        greeting: "Hej!",
        intro:
          "Du har modtaget en ny bookingforespørgsel. Her er detaljerne:",
        rows: [
          ...bookingRows,
          {
            label: "Kundenavn",
            value: customer_name.trim(),
          },
          {
            label: "Telefon",
            value: customer_phone.trim(),
          },
          {
            label: "E-mail",
            value: customer_email.trim(),
          },
          {
            label: "Noter",
            value: notes?.trim() || "Ingen noter",
          },
          {
            label: "Bookingstatus",
            value: "Afventer bekræftelse",
          },
        ],
        footer:
          "Husk at gennemgå forespørgslen og bekræfte bookingen i administrationspanelet.",
      }),
    });
    
    if (adminEmailResult.error) {
      console.error("Admin email error:", adminEmailResult.error);
    }

    if (adminEmailResult.error) {
      console.error("Admin email error:", adminEmailResult.error);
    }
    return NextResponse.json(
      {
        success: true,
        booking_id: data.id,
        message: "Din bookingforespørgsel er sendt.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking API error:", error);

    return NextResponse.json(
      { error: "Der opstod en uventet fejl." },
      { status: 500 }
    );
  }
}
