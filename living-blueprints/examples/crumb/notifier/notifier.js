// ReadyNotifier: texts a customer when their order is ready. Fictional example code.
export class ReadyNotifier {
  constructor(env) { this.env = env; }
  async onReady(event) {
    const order = await this.env.ORDERS.prepare("select phone from orders where id = ?").bind(event.orderId).first();
    if (!order?.phone) return;
    await this.sendText(order.phone, "Your Crumb order is ready.");
  }
  async sendText(to, body) { /* POST to the SMS provider */ }
}
