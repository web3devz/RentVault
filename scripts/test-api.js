#!/usr/bin/env node
/**
 * API Testing Script for Receipt Timeline MVP
 * 
 * This script demonstrates how to use the API endpoints
 * to create assets, commit events, and read timelines.
 * 
 * Usage:
 *   node scripts/test-api.js
 */

const BASE_URL = "http://localhost:3000/api";

async function request(method, endpoint, body = null) {
  const url = `${BASE_URL}${endpoint}`;
  const options = {
    method,
    headers: { "Content-Type": "application/json" },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(url, options);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(`${method} ${endpoint}: ${data.error || res.statusText}`);
  }

  return data;
}

async function main() {
  try {
    console.log("🚀 Testing Receipt Timeline API\n");

    // 1. Create Asset
    console.log("1️⃣  Creating asset...");
    const asset = await request("POST", "/booking/create");
    const nid = asset.nid;
    console.log(`   ✓ Asset created: ${nid}\n`);

    // 2. Commit Event 1: BookingCreated
    console.log("2️⃣  Committing BookingCreated event...");
    const event1 = await request("POST", "/booking/event", {
      nid,
      actionName: "BookingCreated",
      recordType: "rental-booking",
      bookingId: "BOOK-2025-100",
      sequence: 1,
      metadata: {
        guestName: "Charlie Brown",
        checkIn: "2025-10-20",
        checkOut: "2025-10-25",
        roomNumber: 301,
      },
    });
    console.log(`   ✓ Event committed: ${event1.transactionHash.substring(0, 16)}...\n`);

    // 3. Commit Event 2: CheckInConfirmed
    console.log("3️⃣  Committing CheckInConfirmed event...");
    const event2 = await request("POST", "/booking/event", {
      nid,
      actionName: "CheckInConfirmed",
      recordType: "rental-booking",
      bookingId: "BOOK-2025-100",
      sequence: 2,
      metadata: {
        confirmedBy: "Hotel Staff",
        keyCode: "5847",
        checkInTime: "2025-10-20T15:30:00Z",
      },
    });
    console.log(`   ✓ Event committed: ${event2.transactionHash.substring(0, 16)}...\n`);

    // 4. Commit Event 3: CheckOutConfirmed
    console.log("4️⃣  Committing CheckOutConfirmed event...");
    const event3 = await request("POST", "/booking/event", {
      nid,
      actionName: "CheckOutConfirmed",
      recordType: "rental-booking",
      bookingId: "BOOK-2025-100",
      sequence: 3,
      metadata: {
        cleanlinessScore: 8,
        damagesReported: "None",
        refundStatus: "Approved",
      },
    });
    console.log(`   ✓ Event committed: ${event3.transactionHash.substring(0, 16)}...\n`);

    // 5. Read Timeline
    console.log("5️⃣  Reading timeline...");
    const timeline = await request("GET", `/booking/timeline?nid=${nid}`);
    console.log(`   ✓ Timeline retrieved: ${timeline.count} events\n`);

    // 6. Display Timeline
    console.log("📜 Timeline Events:");
    console.log("─".repeat(80));
    for (const commit of timeline.commits) {
      const ts = new Date((commit.payload?.ts || commit.timestamp) * 1000);
      const seq = commit.payload?.sequence || 1;
      const action = commit.payload?.actionName || "Unknown";
      console.log(`   #${seq} | ${action.padEnd(20)} | ${ts.toISOString()}`);
      if (commit.payload?.metadata) {
        Object.entries(commit.payload.metadata).forEach(([key, value]) => {
          console.log(`       • ${key}: ${value}`);
        });
      }
    }
    console.log("─".repeat(80));
    console.log();

    console.log("✅ All tests passed!");
    console.log(`\n👀 View full timeline at: http://localhost:3000/${nid}\n`);
  } catch (error) {
    console.error("❌ Test failed:", error.message);
    process.exit(1);
  }
}

main();
