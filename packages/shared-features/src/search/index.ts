export const searchFeature = {
  byText<T extends {name?: string; title?: string}>(items: T[], query: string): T[] {
    const normalized = query.toLowerCase();
    return items.filter(item =>
      `${item.name ?? ''} ${item.title ?? ''}`.toLowerCase().includes(normalized)
    );
  }
};
