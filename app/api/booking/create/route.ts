import { NextRequest, NextResponse } from "next/server";
import numbersClient from "@/lib/numbers";

/**
 * POST /api/booking/create
 * Generates a temporary asset ID for a new timeline.
 * The actual asset is created on Numbers Protocol with the first commit.
 * This endpoint returns a temporary Nid that will be used for all subsequent commits.
 */
export async function POST(request: NextRequest) {
  try {
    // Generate a temporary UUID-like Nid for the UI
    // The real Nid will be returned by Numbers Protocol on first commit
    const tempNid = `temp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    return NextResponse.json(
      {
        nid: tempNid,
        message: "Temporary asset ID created. Actual Nid will be assigned on first commit.",
        status: "ready-for-first-commit",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error creating temporary asset:", error);
    return NextResponse.json(
      { error: "Failed to generate asset ID", details: error.message },
      { status: 500 }
    );
  }
}
