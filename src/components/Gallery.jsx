import React, { useState, useEffect, useRef } from 'react';
import GalleryCard from './GalleryCard';
import { ART_STYLES } from '../utils/api';

export default function Gallery({
  pageItems, filtered, totalPages, page, setPage,
  search, setSearch, styleFilter, setStyleFilter,
  sortBy, setSortBy, showFavs, toggleFavorites,
  toggleLike, deleteImg, showToast
}) {
  const [localSearch, setLocalSearch] = useState(search);
  const timer = useRef(null);

  // debounce search
  useEffect(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSearch(localSearch), 300);
    return () => clearTimeout(timer.current);
  }, [localSearch]);

  const handleLike = (id) => {
    const res = toggleLike(id);
    showToast(res ? 'Added to favorites ❤️' : 'Removed from favorites', 'info');
  };

  const handleDelete = (id) => {
    deleteImg(id);
    showToast('Image deleted 🗑', 'info');
  };

  const handleDownload = (item) => {
    const a = document.createElement('a');
    a.href = item.imageUrl;
    a.download = 'ai-image-' + item.id + '.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('Download started ⬇', 'info');
  };

  return (
    <section className="gallery" id="gallery">
      <div className="gallery__container">
        <h2 className="gallery__heading">YOUR GALLERY</h2>
        <div className="gallery__divider"></div>

        <div className="gallery__controls">
          <div className="gallery__search-wrap">
            <input
              type="text"
              className="gallery__search"
              placeholder="Search prompts..."
              value={localSearch}
              onChange={e => setLocalSearch(e.target.value)}
            />
          </div>

          <div className="gallery__filters">
            <select className="gallery__select" value={styleFilter} onChange={e => setStyleFilter(e.target.value)}>
              <option value="All">All Styles</option>
              {ART_STYLES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select className="gallery__select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="az">A - Z</option>
              <option value="za">Z - A</option>
            </select>

            <button
              className={'btn btn--tag' + (showFavs ? ' active' : '')}
              onClick={toggleFavorites}
            >
              Favorites
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="gallery__empty visible">
            <p>No images yet. Create your first masterpiece above.</p>
          </div>
        ) : (
          <>
            <div className="gallery__grid">
              {pageItems.map((item, i) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  i={i}
                  onLike={handleLike}
                  onDelete={handleDelete}
                  onDownload={handleDownload}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="gallery__pagination">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(pg => (
                  <button
                    key={pg}
                    className={'page-btn' + (pg === page ? ' active' : '')}
                    onClick={() => {
                      setPage(pg);
                      document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {pg}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
