import { useState, useCallback, useMemo } from 'react';
import { getGallery, addImageToGallery, toggleLike as toggleLikeDB, deleteImage as deleteImageDB } from '../utils/storage';
import { searchImages, filterByStyle, filterFavorites, sortImages, paginate, getTotalPages } from '../utils/filters';

const PER_PAGE = 6;

export function useGallery() {
  const [gallery, setGallery] = useState(() => getGallery());
  const [search, setSearch] = useState('');
  const [styleFilter, setStyleFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [showFavs, setShowFavs] = useState(false);
  const [page, setPage] = useState(1);

  const refresh = useCallback(() => setGallery(getGallery()), []);

  const addImage = useCallback((item) => {
    addImageToGallery(item);
    refresh();
  }, [refresh]);

  const toggleLike = useCallback((id) => {
    const res = toggleLikeDB(id);
    refresh();
    return res;
  }, [refresh]);

  const deleteImg = useCallback((id) => {
    deleteImageDB(id);
    refresh();
  }, [refresh]);

  const toggleFavorites = useCallback(() => {
    setShowFavs(prev => !prev);
    setPage(1);
  }, []);

  // apply all filters
  const filtered = useMemo(() => {
    let items = gallery;
    items = searchImages(items, search);
    items = filterByStyle(items, styleFilter);
    if (showFavs) items = filterFavorites(items);
    items = sortImages(items, sortBy);
    return items;
  }, [gallery, search, styleFilter, showFavs, sortBy]);

  const totalPages = useMemo(() => getTotalPages(filtered.length, PER_PAGE), [filtered]);
  const safePage = page > totalPages ? (totalPages || 1) : page;
  const pageItems = useMemo(() => paginate(filtered, safePage, PER_PAGE), [filtered, safePage]);

  return {
    pageItems, filtered, totalPages,
    page: safePage, setPage,
    search, setSearch: (q) => { setSearch(q); setPage(1); },
    styleFilter, setStyleFilter: (s) => { setStyleFilter(s); setPage(1); },
    sortBy, setSortBy: (s) => { setSortBy(s); setPage(1); },
    showFavs, toggleFavorites,
    addImage, toggleLike, deleteImg
  };
}
