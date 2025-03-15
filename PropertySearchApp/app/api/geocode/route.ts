import { NextRequest, NextResponse } from "next/server";

const MAPBOX_ACCESS_TOKEN = "pk.eyJ1IjoiaXNhMDAxbnR1IiwiYSI6ImNtODcxeHh6ZjBhcGMybG9wZ3FmMngxbngifQ.YkJNn0Bc-dG1KyjCh2tRGQ";
const MAPBOX_GEOCODE_URL = "https://api.mapbox.com/search/geocode/v6/forward";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q");

  if (!q) {
    return NextResponse.json({ error: "Query parameter 'q' is required" }, { status: 400 });
  }

  try {
    const url = `${MAPBOX_GEOCODE_URL}?q=${encodeURIComponent(q)}&proximity=ip&access_token=${MAPBOX_ACCESS_TOKEN}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Mapbox API error: ${response.statusText}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "An unknown error occurred" }, { status: 500 });
  }
}
