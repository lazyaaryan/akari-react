import React from 'react';

export default function Loader({ active }) {
  if (!active) return null;
  return (
    <div className="loader-overlay active">
      <div className="loader">
        <div className="loader__spinner"></div>
        <p className="loader__text">Generating your masterpiece...</p>
      </div>
    </div>
  );
}
