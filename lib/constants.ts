// Numbers Protocol Capture API - Real API Endpoints
export const NUMBERS_COMMIT_API_BASE = "https://api.numbersprotocol.io/api/v3";
export const NUMBERS_READ_API_BASE = "https://e23hi68y55.execute-api.us-east-1.amazonaws.com/default";

export const NUMBERS_ENDPOINTS = {
  // POST endpoint: Commit events to blockchain (FormData multipart upload)
  COMMIT: "/assets/",
  // GET endpoint: Read commits for an asset (Nid)
  READ_COMMITS: "/get-commits-storage-backend-jade-near",
} as const;

// Authentication
export const CAPTURE_TOKEN = process.env.CAPTURE_TOKEN;

// Chain info
export const CHAIN = {
  name: "Numbers Protocol Mainnet (Jade)",
  chainId: 73927,
  network: "avalanche-subnet",
  explorer: "https://verify.numbersprotocol.io",
} as const;
