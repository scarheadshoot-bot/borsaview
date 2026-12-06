import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const url = new URL(
      "https://showmytrades.com/api/public/calendar/v1"
    );

    url.searchParams.set("currency", "USD,EUR,GBP");
    url.searchParams.set("impact", "high,medium");
    url.searchParams.set("days", "7");
    url.searchParams.set("format", "json");

    const response = await fetch(url.toString(), {
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Calendar source unavailable" },
        { status: 502 }
      );
    }

    const data = await response.json();

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to load economic calendar" },
      { status: 502 }
    );
  }
}
