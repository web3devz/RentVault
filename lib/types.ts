// Event types for property rental and GPU jobs
export type RecordType = "rental-booking" | "gpu-job";

export type ActionName =
  | "BookingCreated"
  | "CheckInConfirmed"
  | "InspectionLogged"
  | "CheckOutConfirmed"
  | "CaseClosed"
  | "JobSubmitted"
  | "JobCompleted";

// Minimal commit payload for ERC-7053
export interface CommitPayload {
  recordType: RecordType;
  bookingId?: string;
  jobId?: string;
  propertyId?: string;
  sequence: number;
  ts: number;
  actionName: ActionName;
  idempotencyKey: string;
  metadata?: Record<string, any>;
}

// Response from Numbers Protocol Commit API
export interface CommitResponse {
  txHash: string; // Transaction hash on blockchain
  nid: string; // Nid of asset (or new asset if first commit)
  assetTreeCid?: string; // Nid of asset tree
  success: boolean;
  message: string;
  explorer?: string; // Link to explorer
}

// Commit record as returned by Numbers Protocol Read API
export interface CommitRecord {
  transaction: string; // Transaction hash
  assetTreeCid: string; // Asset tree Nid
  assetTreeSha256: string; // SHA256 of asset tree
  author: string; // Author wallet
  committer: string; // Committer wallet
  provider: string; // Provider Nid
  timestamp: number; // Unix timestamp
  action: string; // Action description
  actionName: string; // Action name
  actionNid: string; // Action Nid
  actionResult?: string; // Result URL
  abstract?: string; // Description
  payload?: CommitPayload; // Our custom payload
  // Deprecated fields (for backward compatibility)
  nid?: string;
  blockNumber?: number;
  transactionHash?: string;
  sequenceNumber?: number;
}

// Asset creation response (not used with real API, but kept for compatibility)
export interface AssetResponse {
  nid: string;
  owner: string;
  createdAt: number;
}
