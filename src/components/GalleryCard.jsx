import React from 'react';

export default function GalleryCard({ item, onLike, onDelete, onDownload, i }) {
  const date = new Date(item.date).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  return (
    <div className="card" style={{ animationDelay: `${i * 0.06}s` }}>
      <div className="card__img-wrap">
        <img className="card__img" src={item.imageUrl} alt={item.prompt} loading="lazy" />
        <span className="card__style-tag">{item.style}</span>
        <button className="card__like" onClick={() => onLike(item.id)}>
          {item.liked ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="card__body">
        <p className="card__prompt">{item.prompt}</p>
        <div className="card__footer">
          <span className="card__date">{date}</span>
          <div className="card__actions">
            <button className="card__action-btn" onClick={() => onDownload(item)} title="Download">⬇</button>
            <button className="card__action-btn card__action-btn--delete" onClick={() => onDelete(item.id)} title="Delete">🗑</button>
          </div>
        </div>
      </div>
    </div>
  );
}
