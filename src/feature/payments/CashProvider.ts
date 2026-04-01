export class CashProvider {
  async pay(amount: number) {
    return {
      success: true,
      transactionId: "cash_" + Date.now(),
    };
  }
}
