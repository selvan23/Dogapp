type MockData = unknown;

const store = new Map<string, MockData>();

export const mockDataStore = {
  seed(domain: string, data: MockData) {
    store.set(domain, data);
  },
  get<T>(domain: string): T | undefined {
    return store.get(domain) as T | undefined;
  }
};
