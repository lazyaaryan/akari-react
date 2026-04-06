const GALLERY_KEY = 'aiGallery_images';
const THEME_KEY = 'aiGallery_theme';

export function getGallery() {
  const raw = localStorage.getItem(GALLERY_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveGallery(items) {
  localStorage.setItem(GALLERY_KEY, JSON.stringify(items));
}

export function addImageToGallery(item) {
  const g = getGallery();
  g.unshift(item);
  saveGallery(g);
}

export function toggleLike(id) {
  const g = getGallery();
  let liked = false;
  const updated = g.map(item => {
    if (item.id === id) {
      liked = !item.liked;
      return { ...item, liked };
    }
    return item;
  });
  saveGallery(updated);
  return liked;
}

export function deleteImage(id) {
  saveGallery(getGallery().filter(x => x.id !== id));
}

export function getSavedTheme() {
  return localStorage.getItem(THEME_KEY) || 'light';
}

export function saveTheme(t) {
  localStorage.setItem(THEME_KEY, t);
}
