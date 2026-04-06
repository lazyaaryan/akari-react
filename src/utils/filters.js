export function searchImages(items, query) {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter(item => item.prompt.toLowerCase().includes(q));
}

export function filterByStyle(items, style) {
  if (!style || style === 'All') return items;
  return items.filter(item => item.style === style);
}

export function filterFavorites(items) {
  return items.filter(item => item.liked);
}

export function sortImages(items, by) {
  const arr = items.slice();
  if (by === 'newest') return arr.sort((a, b) => new Date(b.date) - new Date(a.date));
  if (by === 'oldest') return arr.sort((a, b) => new Date(a.date) - new Date(b.date));
  if (by === 'az') return arr.sort((a, b) => a.prompt.toLowerCase().localeCompare(b.prompt.toLowerCase()));
  if (by === 'za') return arr.sort((a, b) => b.prompt.toLowerCase().localeCompare(a.prompt.toLowerCase()));
  return arr;
}

export function paginate(items, page, perPage) {
  const start = (page - 1) * perPage;
  return items.slice(start, start + perPage);
}

export function getTotalPages(total, perPage) {
  return Math.ceil(total / perPage);
}
