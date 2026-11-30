// Orders: the order's life, and the service that moves it along. Fictional example code.
export const OrderStatus = { PLACED: "placed", PAID: "paid", READY: "ready", COLLECTED: "collected", CANCELLED: "cancelled", REFUNDED: "refunded" };

export class SlotFullError extends Error {}

export class Order {
  constructor(id, items, slot) { this.id = id; this.items = items; this.slot = slot; this.status = OrderStatus.PLACED; }
  choosePickupSlot(slot) { this.slot = slot; }
  pay() { this.status = OrderStatus.PAID; }
  markReady() { this.status = OrderStatus.READY; }
  collect() { this.status = OrderStatus.COLLECTED; }
  cancel() { this.status = OrderStatus.CANCELLED; }
  refund() { this.status = OrderStatus.REFUNDED; }
}

export class OrderService {
  constructor(env) { this.env = env; }
  async create(request) { /* reserve a slot, insert the order */ }
  async slots(request) { /* list slots with room left */ }
  async pay(request) { /* charge the card, mark paid */ }
  async markReady(request) { /* baker marks ready, emit the ready event */ }
  async collect(request) { /* baker marks collected */ }
  async cancel(request) { /* cancel, refund if paid, release the slot */ }
  async expireUnpaid() { /* scheduled: cancel orders unpaid after ten minutes */ }
}
