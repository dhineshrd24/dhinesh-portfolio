import React from 'react';

const Header = ({ name, title }) => (
  <header className="hero">
    <div className="hero-content">
      <h1>{name}</h1>
      <p>{title}</p>
    </div>
  </header>
);

export default Header;