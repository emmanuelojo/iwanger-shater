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
    bankName: "Your Bank (NGN)",
    accountName: "Iwanger & Shater",
    accountNumber: "0000000000",
  },
  USD: {
    currency: "USD",
    symbol: "$",
    bankName: "Your Bank (USD)",
    accountName: "Iwanger & Shater",
    accountNumber: "0000000000",
    extras: [
      { label: "SWIFT / BIC", value: "XXXXXXXX" },
      { label: "Routing number", value: "000000000" },
    ],
  },
};

export const presetAmounts: Record<Currency, number[]> = {
  NGN: [25000, 50000, 100000, 250000],
  USD: [25, 50, 100, 250],
};

export const minAmount: Record<Currency, number> = { NGN: 1000, USD: 5 };
