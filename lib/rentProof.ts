/**
 * RentProof - Blockchain-First Rent Receipt Management
 * All data stored on Numbers Protocol blockchain
 * No database, 100% on-chain
 */

import FormData from 'form-data';
import axios from 'axios';
import crypto from 'crypto';

interface RentReceipt {
  receiptId: string;
  propertyId: string;
  tenantId: string;
  landlordId: string;
  month: string; // "2025-10"
  year: number;
  rentAmount: number;
  paymentMethod: string;
  paymentDate: string;
  status: 'submitted' | 'verified' | 'rejected';
  blockchainNid?: string;
  transactionHash?: string;
  verifiedBy?: string;
  verifiedAt?: string;
  notes?: string;
  transferReference?: string;
}

const CAPTURE_TOKEN = process.env.CAPTURE_TOKEN;
const NUMBERS_API_BASE = 'https://api.numbersprotocol.io/api/v3';
const EXPLORER_URL = process.env.NEXT_PUBLIC_EXPLORER_URL || 'https://verify.numbersprotocol.io';

/**
 * Commit rent receipt to blockchain
 * Returns: { nid, txHash, workflowId }
 */
export async function commitRentReceiptToBlockchain(
  receipt: RentReceipt,
  receiptNumber: string
): Promise<{
  nid?: string;
  txHash?: string;
  workflowId?: string;
  error?: string;
}> {
  try {
    if (!CAPTURE_TOKEN) {
      throw new Error('CAPTURE_TOKEN not configured');
    }

    const form = new FormData();
    
    // Create receipt file content
    const fileContent = JSON.stringify(receipt, null, 2);
    
    form.append('asset_file', Buffer.from(fileContent), {
      filename: `rent-receipt-${receiptNumber}.json`,
      contentType: 'application/json',
    });

    form.append(
      'headline',
      `Rent Receipt ${receiptNumber} - ${receipt.month}`
    );
    
    form.append(
      'caption',
      `Monthly rent payment proof for property ${receipt.propertyId}, tenant ${receipt.tenantId}, amount $${receipt.rentAmount}`
    );

    // Custom metadata for blockchain
    form.append(
      'nit_commit_custom',
      JSON.stringify({
        type: 'RentReceipt',
        receiptId: receipt.receiptId,
        receiptNumber,
        propertyId: receipt.propertyId,
        tenantId: receipt.tenantId,
        landlordId: receipt.landlordId,
        month: receipt.month,
        rentAmount: receipt.rentAmount,
        paymentMethod: receipt.paymentMethod,
        timestamp: new Date().toISOString(),
      })
    );

    const url = `${NUMBERS_API_BASE}/assets/`;
    
    console.log('📝 Committing to blockchain:', receiptNumber);
    
    const response = await axios.post(url, form, {
      headers: {
        ...form.getHeaders(),
        Authorization: `token ${CAPTURE_TOKEN}`,
      },
    });

    console.log('✅ Blockchain commit successful:', response.data);

    return {
      nid: response.data?.asset?.nid || response.data?.nid,
      txHash: response.data?.transaction?.hash || response.data?.transaction_hash || response.data?.id,
      workflowId: response.data?.workflow_id,
    };
  } catch (error: any) {
    console.error('❌ Blockchain error:', error.response?.data || error.message);
    return {
      error: error.message || 'Failed to commit to blockchain',
    };
  }
}

/**
 * Query blockchain for rent receipts by property
 * Uses Numbers Protocol search to find receipts
 */
export async function queryReceiptsByProperty(
  propertyId: string
): Promise<RentReceipt[]> {
  try {
    if (!CAPTURE_TOKEN) {
      throw new Error('CAPTURE_TOKEN not configured');
    }

    const url = `${NUMBERS_API_BASE}/nit/search`;
    
    const response = await axios.get(url, {
      params: {
        query: `propertyId:"${propertyId}"`,
      },
      headers: {
        Authorization: `token ${CAPTURE_TOKEN}`,
      },
    });

    // Parse receipts from blockchain response
    const receipts: RentReceipt[] = (response.data?.results || []).map((item: any) => ({
      receiptId: item.nit_commit_custom?.receiptId,
      propertyId: item.nit_commit_custom?.propertyId,
      tenantId: item.nit_commit_custom?.tenantId,
      landlordId: item.nit_commit_custom?.landlordId,
      month: item.nit_commit_custom?.month,
      year: parseInt(item.nit_commit_custom?.month?.split('-')[0] || '2025'),
      rentAmount: item.nit_commit_custom?.rentAmount,
      paymentMethod: item.nit_commit_custom?.paymentMethod,
      paymentDate: item.nit_commit_custom?.timestamp,
      status: 'submitted',
      blockchainNid: item.nid,
      transactionHash: item.transaction_hash,
    }));

    return receipts;
  } catch (error: any) {
    console.error('❌ Query error:', error.message);
    return [];
  }
}

/**
 * Get receipt by NID (from blockchain)
 */
export async function getReceiptByNid(nid: string): Promise<RentReceipt | null> {
  try {
    if (!CAPTURE_TOKEN) {
      throw new Error('CAPTURE_TOKEN not configured');
    }

    const url = `${NUMBERS_API_BASE}/nit/assets/${nid}`;
    
    const response = await axios.get(url, {
      headers: {
        Authorization: `token ${CAPTURE_TOKEN}`,
      },
    });

    const data = response.data?.nit_commit_custom;
    
    if (!data) return null;

    return {
      receiptId: data.receiptId,
      propertyId: data.propertyId,
      tenantId: data.tenantId,
      landlordId: data.landlordId,
      month: data.month,
      year: parseInt(data.month?.split('-')[0] || '2025'),
      rentAmount: data.rentAmount,
      paymentMethod: data.paymentMethod,
      paymentDate: data.timestamp,
      status: 'submitted',
      blockchainNid: nid,
    };
  } catch (error: any) {
    console.error('❌ Get receipt error:', error.message);
    return null;
  }
}

/**
 * Create verification record (stored as separate blockchain event)
 */
export async function createVerificationProof(
  receiptNid: string,
  verifierId: string,
  status: 'approved' | 'rejected',
  note?: string
): Promise<{
  verificationNid?: string;
  verificationHash?: string;
  error?: string;
}> {
  try {
    if (!CAPTURE_TOKEN) {
      throw new Error('CAPTURE_TOKEN not configured');
    }

    const form = new FormData();
    
    const verificationData = {
      type: 'RentReceiptVerification',
      originalReceiptNid: receiptNid,
      status,
      verifierId,
      verifiedAt: new Date().toISOString(),
      note: note || '',
    };

    form.append('asset_file', Buffer.from(JSON.stringify(verificationData)), {
      filename: `verification-${receiptNid}.json`,
      contentType: 'application/json',
    });

    form.append(
      'headline',
      `Rent Receipt Verification - ${status.toUpperCase()}`
    );
    
    form.append(
      'caption',
      `Landlord ${status === 'approved' ? 'approved' : 'rejected'} rent receipt ${receiptNid}`
    );

    form.append(
      'nit_commit_custom',
      JSON.stringify(verificationData)
    );

    const url = `${NUMBERS_API_BASE}/assets/`;
    
    console.log('🔐 Creating verification proof:', receiptNid, status);
    
    const response = await axios.post(url, form, {
      headers: {
        ...form.getHeaders(),
        Authorization: `token ${CAPTURE_TOKEN}`,
      },
    });

    return {
      verificationNid: response.data?.nid,
      verificationHash: response.data?.transaction_hash,
    };
  } catch (error: any) {
    console.error('❌ Verification error:', error.message);
    return {
      error: error.message || 'Failed to create verification',
    };
  }
}

/**
 * Generate explorer link for receipt
 */
export function getExplorerLink(nid: string): string {
  return `${EXPLORER_URL}/asset-profile/${nid}`;
}

/**
 * Generate unique receipt ID
 */
export function generateReceiptId(): string {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `REC-${random}-${timestamp}`;
}

/**
 * Hash receipt data for verification
 */
export function hashReceipt(receipt: RentReceipt): string {
  const data = JSON.stringify({
    propertyId: receipt.propertyId,
    tenantId: receipt.tenantId,
    month: receipt.month,
    rentAmount: receipt.rentAmount,
    paymentDate: receipt.paymentDate,
  });
  return crypto.createHash('sha256').update(data).digest('hex');
}
