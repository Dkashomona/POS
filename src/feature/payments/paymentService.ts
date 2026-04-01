import { PaymentMethod } from "@/src/types/payment";
import { getPaymentProvider } from "./getPaymentProvider";

export async function processPayment(amount: number, method: PaymentMethod) {
  const provider = getPaymentProvider(method);
  return provider.pay(amount);
}
