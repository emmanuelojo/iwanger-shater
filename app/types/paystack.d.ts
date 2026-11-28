interface PaystackOptions {
  key: string;
  email: string;
  amount: number; // in subunits (kobo / cents)
  currency?: "NGN" | "USD";
  ref?: string;
  metadata?: Record<string, unknown>;
  onSuccess?: (transaction: { reference: string; status: string }) => void;
  onCancel?: () => void;
  onError?: (error: { message: string }) => void;
}

declare class PaystackPop {
  newTransaction(options: PaystackOptions): void;
}

interface Window {
  PaystackPop: typeof PaystackPop;
}
