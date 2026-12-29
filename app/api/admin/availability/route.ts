
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabaseServer";

type AvailabilityInterval = {
  start_time: string;
  end_time: string;
};

type AvailabilityPayload = {
  date: string;
  is_available: boolean;
  intervals: AvailabilityInterval[];
};

export async function GET(request: Request) {
    const supabase = await createClient();
  
    const { data: claimsData, error: claimsError } =
      await supabase.auth.getClaims();
  
    if (claimsError || !claimsData?.claims?.sub) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }
  
    const { searchParams } = new URL(request.url);
    const month = searchParams.get("month");
  
    if (!month || !/^\d{4}-\d{2}$/.test(month)) {
      return NextResponse.json(
        { error: "Invalid month" },
        { status: 400 }
      );
    }
  
    const startDate = `${month}-01`;
  
    const [year, monthNumber] = month.split("-").map(Number);
    const lastDay = new Date(year, monthNumber, 0).getDate();
    const endDate = `${month}-${String(lastDay).padStart(2, "0")}`;
  
    const { data, error } = await supabase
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
      .gte("date", startDate)
      .lte("date", endDate)
      .order("date");
  
    if (error) {
      console.error("Availability fetch error:", error);
  
      return NextResponse.json(
        { error: "Failed to fetch availability" },
        { status: 500 }
      );
    }
  
    return NextResponse.json(data);
}

  
export async function POST(request: Request) {
  const supabase = await createClient();

  const { data: claimsData, error: claimsError } =
    await supabase.auth.getClaims();

  if (claimsError || !claimsData?.claims?.sub) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  let body: AvailabilityPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  const { date, is_available, intervals } = body;

  if (
    typeof date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date)
  ) {
    return NextResponse.json(
      { error: "Invalid date" },
      { status: 400 }
    );
  }

  if (
    typeof is_available !== "boolean" ||
    !Array.isArray(intervals)
  ) {
    return NextResponse.json(
      { error: "Invalid availability data" },
      { status: 400 }
    );
  }

  const isValidTime = (time: string) =>
    /^\d{2}:\d{2}(:\d{2})?$/.test(time);

  for (const interval of intervals) {
    if (
      !isValidTime(interval.start_time) ||
      !isValidTime(interval.end_time) ||
      interval.start_time >= interval.end_time
    ) {
      return NextResponse.json(
        { error: "Invalid time interval" },
        { status: 400 }
      );
    }
  }

  const { data: day, error: dayError } = await supabase
    .from("availability_days")
    .upsert(
      {
        date,
        is_available,
      },
      {
        onConflict: "date",
      }
    )
    .select("id")
    .single();

  if (dayError || !day) {
    console.error("Availability day error:", dayError);

    return NextResponse.json(
      { error: "Failed to save availability day" },
      { status: 500 }
    );
  }

  const { error: deleteError } = await supabase
    .from("availability_intervals")
    .delete()
    .eq("availability_day_id", day.id);

  if (deleteError) {
    console.error("Availability intervals delete error:", deleteError);

    return NextResponse.json(
      { error: "Failed to update intervals" },
      { status: 500 }
    );
  }

  if (is_available && intervals.length > 0) {
    const intervalsToInsert = intervals.map((interval) => ({
      availability_day_id: day.id,
      start_time: interval.start_time,
      end_time: interval.end_time,
    }));

    const { error: insertError } = await supabase
      .from("availability_intervals")
      .insert(intervalsToInsert);

    if (insertError) {
      console.error("Availability intervals insert error:", insertError);

      return NextResponse.json(
        { error: "Failed to save intervals" },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({
    success: true,
    date,
  });
}
