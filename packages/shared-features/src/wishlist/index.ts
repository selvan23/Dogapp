const ids = new Set<string>();

export const wishlistFeature = {
  add(productId: string) {
    ids.add(productId);
  },
  remove(productId: string) {
    ids.delete(productId);
  },
  has(productId: string) {
    return ids.has(productId);
  }
};
