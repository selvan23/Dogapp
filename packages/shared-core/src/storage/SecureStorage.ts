const storage = new Map<string, string>();

export const secureStorage = {
  async setItem(key: string, value: string) {
    storage.set(key, value);
  },
  async getItem(key: string) {
    return storage.get(key) ?? null;
  },
  async removeItem(key: string) {
    storage.delete(key);
  }
};
