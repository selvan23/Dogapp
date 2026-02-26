export interface Order {
  id: string;
  total: number;
  status: 'created' | 'paid' | 'shipped' | 'delivered';
}

const orders: Order[] = [];

export const ordersFeature = {
  create(order: Order) {
    orders.push(order);
    return order;
  },
  list() {
    return orders;
  }
};
