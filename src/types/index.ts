export type TransactionStatus = {
  confirmed: boolean;
  block_height?: number;
  block_hash?: string;
  block_time?: number;
};

export type Transaction = {
  txid: string;
  fee: number;
  vin: unknown[];
  vout: unknown[];
  status: TransactionStatus;
  firstSeen?: number;
};

export type Block = {
  id: string;
  height: number;
  timestamp: number;
  [key: string]: unknown;
};
