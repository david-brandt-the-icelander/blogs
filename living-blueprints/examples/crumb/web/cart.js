// Cart: the loaves a customer has picked. Fictional example code.
export class Cart {
  items = [];
  add(loaf, quantity = 1) { this.items.push({ loaf, quantity }); }
  total(prices) { return this.items.reduce((sum, i) => sum + prices[i.loaf] * i.quantity, 0); }
}
