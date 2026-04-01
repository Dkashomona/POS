export class CardProvider {
  async pay(amount: number) {
    return {
      success: true,
      transactionId: "card_" + Date.now(),
    };
  }
}
