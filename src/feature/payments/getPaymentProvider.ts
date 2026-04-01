import { PaymentMethod } from "@/src/types/payment";
import { CardProvider } from "./CardProvider";
import { CashProvider } from "./CashProvider";
import { MobileMoneyProvider } from "./MobileMoneyProvider";

export function getPaymentProvider(method: PaymentMethod) {
  switch (method) {
    case "CARD":
      return new CardProvider();
    case "MOBILE_MONEY":
      return new MobileMoneyProvider();
    default:
      return new CashProvider();
  }
}
