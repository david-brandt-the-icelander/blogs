// Payments: the one door to the card processor. Fictional example code.
export class PaymentGateway {
  async charge(orderId, amount, card) { throw new Error("not implemented"); }
  async refund(orderId) { throw new Error("not implemented"); }
}

export class CardPayments extends PaymentGateway {
  constructor(apiKey) { super(); this.apiKey = apiKey; }
  async charge(orderId, amount, card) { /* POST to the card processor, idempotent on orderId */ }
  async refund(orderId) { /* POST a refund for the original charge */ }
}
