import { NextRequest, NextResponse } from "next/server";
import numbersClient from "@/lib/numbers";
import { CommitPayload } from "@/lib/types";

export interface CommitEventRequest {
  nid: string | null; // null for first commit (asset creation)
  actionName: string;
  recordType: "rental-booking" | "gpu-job";
  bookingId?: string;
  jobId?: string;
  propertyId?: string;
  sequence: number;
  assetSha256?: string; // Optional SHA256 of asset content
  metadata?: Record<string, any>;
}

/**
 * POST /api/booking/event
 * Commits an event to the blockchain.
 * Pass nid: null or empty to create a new asset (first commit).
 * Subsequent commits use the returned nid from previous commit.
 */
export async function POST(request: NextRequest) {
  try {
    const body: CommitEventRequest = await request.json();

    const { nid, actionName, recordType, sequence, bookingId, jobId, propertyId, metadata } =
      body;

    if (!actionName || !recordType || typeof sequence !== "number") {
      return NextResponse.json(
        { error: "Missing required fields: actionName, recordType, sequence" },
        { status: 400 }
      );
    }

    const payload: Omit<CommitPayload, "idempotencyKey"> = {
      recordType,
      actionName: actionName as any,
      sequence,
      ts: Math.floor(Date.now() / 1000),
      bookingId,
      jobId,
      propertyId,
      metadata,
    };

    // Pass nid (can be null for first commit to create new asset)
    const result = await numbersClient.commitEvent(nid, payload);

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    console.error("Error committing event:", error);
    return NextResponse.json(
      { error: "Failed to commit event", details: error.message },
      { status: 500 }
    );
  }
}
