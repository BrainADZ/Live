import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  const endpoint = process.env.HRMS_CAREER_API_URL;
  const key = process.env.HRMS_CAREER_INGEST_KEY_LIVE;
  if (!endpoint || !key) {
    return NextResponse.json({ message: "Job listings are unavailable." }, { status: 503 });
  }
  try {
    const response = await fetch(`${endpoint.replace(/\/$/, "")}/api/integrations/career/jobs`, {
      headers: {
        "X-BrainADZ-Career-Site": "live",
        "X-BrainADZ-Career-Key": key,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("HRMS career jobs failed", response.status);
      return NextResponse.json({ message: "Job listings are unavailable." }, { status: 502 });
    }
    return NextResponse.json(await response.json(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("HRMS career jobs request failed", error);
    return NextResponse.json({ message: "Job listings are unavailable." }, { status: 502 });
  }
}
