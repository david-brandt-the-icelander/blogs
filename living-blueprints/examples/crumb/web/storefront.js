// Storefront: what the customer sees. Fictional example code.
import { Cart } from "./cart.js";

export class Storefront {
  constructor(api) { this.api = api; this.cart = new Cart(); }

  async showPickupSlots(day) { return this.api.get(`/api/slots?day=${day}`); }

  async placeOrder(slot, phone) {
    const order = await this.api.post("/api/orders", { items: this.cart.items, slot, phone });
    return this.api.post(`/api/orders/${order.id}/pay`, { card: await this.askForCard() });
  }

  async askForCard() { /* hosted card form */ }
}
