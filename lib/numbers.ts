import axios, { AxiosInstance } from "axios";
import crypto from "crypto";
import FormData from "form-data";
import {
  CommitPayload,
  CommitResponse,
  CommitRecord,
  ActionName,
} from "./types";
import {
  NUMBERS_COMMIT_API_BASE,
  NUMBERS_READ_API_BASE,
  NUMBERS_ENDPOINTS,
  CAPTURE_TOKEN,
} from "./constants";

interface RealCommitPayload {
  encodingFormat: string; // MIME type
  assetCid: string; // Nid of the asset
  assetTimestampCreated: number; // Unix timestamp
  assetCreator: string; // Creator name
  assetSha256: string; // SHA256 hash of asset
  commitMessage?: string; // Optional message
  abstract?: string; // Optional description
  author?: string; // Optional author wallet
  licenseName?: string; // Optional license
  [key: string]: any; // Custom metadata as JSON
}

interface RealCommitResponse {
  txHash: string; // Transaction hash on blockchain
  assetCid: string; // Nid of asset
  assetTreeCid: string; // Nid of asset tree
  explorer: string; // Link to explorer
}

interface RealReadCommitsResponse {
  nid: string; // Asset Nid
  commits: RealCommitRecord[]; // Array of commits
}

interface RealCommitRecord {
  transaction: string; // Transaction hash
  assetTreeCid: string; // Asset tree Nid
  assetTreeSha256: string; // SHA256 of asset tree
  assetTreeSignature: string; // Signature
  author: string; // Author wallet
  committer: string; // Committer wallet
  provider: string; // Provider Nid
  timestampCreated: number; // Unix timestamp
  action: string; // Action description
  actionName: string; // Action name
  actionNid: string; // Action Nid
  actionResult?: string; // Result URL
  abstract?: string; // Description
  [key: string]: any; // Other fields
}

class NumbersProtocolClient {
  private commitClient: AxiosInstance;
  private readClient: AxiosInstance;
  private captureToken: string;

  constructor(captureToken: string = CAPTURE_TOKEN || "") {
    if (!captureToken) {
      console.warn(
        "CAPTURE_TOKEN not set. API calls will fail. Set CAPTURE_TOKEN in .env.local"
      );
    }
    this.captureToken = captureToken;

    // Commit API client
    this.commitClient = axios.create({
      baseURL: NUMBERS_COMMIT_API_BASE,
      headers: {
        "Content-Type": "application/json",
        Authorization: `token ${captureToken}`,
      },
    });

    // Read API client
    this.readClient = axios.create({
      baseURL: NUMBERS_READ_API_BASE,
      headers: {
        "Content-Type": "application/json",
        Authorization: `token ${captureToken}`,
      },
    });
  }

  /**
   * Calculate SHA256 hash of a string (typically the asset content)
   */
  private calculateSha256(content: string): string {
    return crypto.createHash("sha256").update(content).digest("hex");
  }

    /**
   * Commit an event to the blockchain using FormData (like Numbers Protocol Capture API expects).
   * The assetCid should be null or empty for first commit (asset creation).
   */
  async commitEvent(
    assetCid: string | null, // Pass null for first commit to create new asset
    payload: Omit<CommitPayload, "idempotencyKey">
  ): Promise<CommitResponse> {
    try {
      // For first commit, calculate asset SHA256 from metadata
      const assetContent = JSON.stringify({
        recordId: payload.bookingId || payload.jobId,
        actionName: payload.actionName,
        timestamp: Math.floor(Date.now() / 1000),
        metadata: payload.metadata,
      });
      const assetSha256 = this.calculateSha256(assetContent);

      // Use FormData like Numbers Protocol Capture API expects
      const form = new FormData();

      // Add the event as a file (Numbers Protocol requires a file)
      const eventFileName = `event_${payload.actionName}_${Date.now()}.txt`;
      form.append("asset_file", Buffer.from(assetContent), {
        filename: eventFileName,
        contentType: "text/plain",
      });

      // Add metadata fields
      form.append("headline", `${payload.actionName} - ${payload.bookingId || payload.jobId}`);
      form.append(
        "caption",
        `Event: ${payload.actionName} for booking ${payload.bookingId || payload.jobId}`
      );

      // Add custom metadata as JSON
      const customMetadata = {
        recordType: payload.recordType,
        actionName: payload.actionName,
        bookingId: payload.bookingId,
        jobId: payload.jobId,
        sequence: payload.sequence,
        metadata: payload.metadata,
        assetSha256: assetSha256,
        timestamp: Math.floor(Date.now() / 1000),
        source: "mvc-app",
      };

      form.append("nit_commit_custom", JSON.stringify(customMetadata));

      // Post to Numbers Protocol Capture API 
      const fullUrl = `${NUMBERS_COMMIT_API_BASE}${NUMBERS_ENDPOINTS.COMMIT}`;
      console.log("📤 Posting to:", fullUrl);
      
      const response = await axios.post(
        fullUrl,
        form,
        {
          headers: {
            ...form.getHeaders(),
            Authorization: `token ${this.captureToken}`,
          },
          timeout: 30000,
          maxRedirects: 5,
        }
      );

      // Map real response to our CommitResponse format
      // Numbers Protocol returns: { cid, id, post_creation_workflow_id, etc }
      const nid = response.data.cid || response.data.id;
      const workflowId = response.data.post_creation_workflow_id || response.data.task_id;

      const result: CommitResponse = {
        txHash: workflowId || `pending_${nid}`, // workflow_id until blockchain confirms
        nid: nid,
        assetTreeCid: nid, // Use nid as asset tree cid
        success: true,
        message: "Commit submitted to blockchain (async processing)",
        explorer: `https://verify.numbersprotocol.io/asset-profile/${nid}`,
      };

      console.log("✅ Event submitted to Numbers Protocol:", result);
      return result;
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Unknown error";
      console.error("❌ Failed to commit event:", message);
      throw new Error(`Commit failed: ${message}`);
    }
  }

  /**
   * Read all commits for an asset (Nid)
   */
  async readCommits(nid: string): Promise<CommitRecord[]> {
    try {
      const response = await this.readClient.get(NUMBERS_ENDPOINTS.READ_COMMITS, {
        params: { nid },
      });

      const data: RealReadCommitsResponse = response.data;

      // Map real API commits to our CommitRecord format
      const commits: CommitRecord[] = (data.commits || []).map(
        (commit: RealCommitRecord) => ({
          transaction: commit.transaction,
          assetTreeCid: commit.assetTreeCid,
          assetTreeSha256: commit.assetTreeSha256,
          author: commit.author,
          committer: commit.committer,
          provider: commit.provider,
          timestamp: commit.timestampCreated,
          action: commit.action,
          actionName: commit.actionName,
          actionNid: commit.actionNid,
          actionResult: commit.actionResult,
          abstract: commit.abstract,
          // Try to extract our custom fields if they exist
          payload: {
            sequence: commit.sequence || 0,
            actionName: commit.actionName,
            bookingId: commit.bookingId,
            jobId: commit.jobId,
            metadata: commit.metadata,
          },
        } as CommitRecord)
      );

      // Sort by timestamp
      commits.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));

      console.log(`✅ Read ${commits.length} commits for Nid: ${nid}`);
      return commits;
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Unknown error";
      console.error("❌ Failed to read commits:", message);
      // Return empty array instead of throwing to allow graceful UI loading
      return [];
    }
  }
}

export default new NumbersProtocolClient(CAPTURE_TOKEN);
