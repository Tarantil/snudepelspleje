import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";


const TIME_ZONE = "Europe/Copenhagen";

function copenhagenMidnight(dateString: string): Date {
  const [year, month, day] = dateString.split("-").map(Number);

  const desiredUtc = Date.UTC(year, month - 1, day, 0, 0, 0);

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  let utcTimestamp = desiredUtc;

  for (let i = 0; i < 3; i++) {
    const parts = formatter.formatToParts(new Date(utcTimestamp));

    const values: Record<string, string> = {};

    for (const part of parts) {
      if (part.type !== "literal") {
        values[part.type] = part.value;
      }
    }

    const formattedAsUtc = Date.UTC(
      Number(values.year),
      Number(values.month) - 1,
      Number(values.day),
      Number(values.hour),
      Number(values.minute),
      Number(values.second)
    );

    const difference = desiredUtc - formattedAsUtc;

    utcTimestamp += difference;

    if (difference === 0) {
      break;
    }
  }

  return new Date(utcTimestamp);
}


function addOneDay(dateString: string): string {
  const [year, month, day] = dateString.split("-").map(Number);

  const date = new Date(Date.UTC(year, month - 1, day + 1));

  return date.toISOString().slice(0, 10);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const startDate = searchParams.get("start");
  const endDate = searchParams.get("end");

  if (!startDate || !endDate) {
    return NextResponse.json(
      { error: "Start and end dates are required." },
      { status: 400 }
    );
  }

  try {
    const rangeStart = copenhagenMidnight(startDate).toISOString();

    const rangeEnd = copenhagenMidnight(
      addOneDay(endDate)
    ).toISOString();

    const [availabilityResult, bookingsResult] = await Promise.all([
      supabaseAdmin
        .from("availability_days")
        .select(`
          id,
          date,
          is_available,
          availability_intervals (
            id,
            start_time,
            end_time
          )
        `)
        .eq("is_available", true)
        .gte("date", startDate)
        .lte("date", endDate)
        .order("date", { ascending: true }),

      supabaseAdmin
        .from("bookings")
        .select(`
          id,
          start_at,
          end_at,
          status
        `)
        .in("status", ["pending", "confirmed"])
        .lt("start_at", rangeEnd)
        .gt("end_at", rangeStart),
    ]);

    if (availabilityResult.error) {
      throw availabilityResult.error;
    }

    if (bookingsResult.error) {
      throw bookingsResult.error;
    }

    return NextResponse.json({
      days: availabilityResult.data,
      bookings: bookingsResult.data,
    });
  } catch (error) {
    console.error("Availability error:", error);

    return NextResponse.json(
      { error: "Could not load availability." },
      { status: 500 }
    );
  }
}
