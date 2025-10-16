import { NextRequest, NextResponse } from "next/server";
import numbersClient from "@/lib/numbers";

/**
 * GET /api/booking/timeline?nid=...
 * Reads and returns all commits for an asset, sorted by sequence/timestamp
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nid = searchParams.get("nid");

    if (!nid) {
      return NextResponse.json({ error: "Missing nid parameter" }, { status: 400 });
    }

    const commits = await numbersClient.readCommits(nid);

    return NextResponse.json({ nid, commits, count: commits.length }, { status: 200 });
  } catch (error: any) {
    console.error("Error reading commits:", error);
    return NextResponse.json(
      { error: "Failed to read commits", details: error.message },
      { status: 500 }
    );
  }
}
