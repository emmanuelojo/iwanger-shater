export type Currency = "NGN" | "USD";

export interface GiftAccount {
  currency: Currency;
  symbol: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  extras?: { label: string; value: string }[];
}

// TODO: replace with the couple's real details
export const giftAccounts: Record<Currency, GiftAccount> = {
  NGN: {
    currency: "NGN",
    symbol: "₦",
    bankName: "OPay",
    accountName: "Adzer Esther Iwanger",
    accountNumber: "9016567370",
  },
  USD: {
    currency: "USD",
    symbol: "$",
    bankName: "Dollar Acct",
    accountName: "Adzer Esther Iwanger",
    accountNumber: "0627817404",
    // extras: [
    //   { label: "SWIFT / BIC", value: "XXXXXXXX" },
    //   { label: "Routing number", value: "000000000" },
    // ],
  },
};

export const presetAmounts: Record<Currency, number[]> = {
  NGN: [25000, 50000, 100000, 250000],
  USD: [25, 50, 100, 250],
};

export const minAmount: Record<Currency, number> = { NGN: 1000, USD: 5 };
