export function paginate<T>(items: T[], page: number, size: number) {
  const pages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(Math.max(1, page), pages);
  return {
    pages,
    current,
    items: items.slice((current - 1) * size, current * size),
  };
}
