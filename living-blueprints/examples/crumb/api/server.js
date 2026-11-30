// Router: the HTTP surface of the Crumb API. Fictional example code.
import { OrderService } from "./orders.js";

export default {
  async fetch(request, env) {
    const orders = new OrderService(env);
    const { pathname } = new URL(request.url);
    if (request.method === "POST" && pathname === "/api/orders") return orders.create(request);
    if (request.method === "GET" && pathname === "/api/slots") return orders.slots(request);
    if (request.method === "POST" && /\/pay$/.test(pathname)) return orders.pay(request);
    if (request.method === "POST" && /\/ready$/.test(pathname)) return orders.markReady(request);
    if (request.method === "POST" && /\/collect$/.test(pathname)) return orders.collect(request);
    if (request.method === "POST" && /\/cancel$/.test(pathname)) return orders.cancel(request);
    return new Response("Not found", { status: 404 });
  },
};
