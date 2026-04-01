export type PaymentMethod = "CASH" | "CARD" | "MOBILE_MONEY";

export type PaymentResult = {
  success: boolean;
  transactionId?: string;
};
