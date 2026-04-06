import React from 'react';

export default function Header({ theme, toggle }) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__brand">
          <img src="/logo.png" alt="Akari" className="header__logo-img" />
          <h1 className="header__title">AKARI</h1>
        </div>
        <nav className="header__nav">
          <button className="theme-toggle" onClick={toggle}>
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </nav>
      </div>
    </header>
  );
}
