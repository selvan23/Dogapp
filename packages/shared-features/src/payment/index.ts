export const paymentFeature = {
  async pay(orderId: string, amount: number) {
    return {orderId, amount, status: 'success' as const};
  }
};
