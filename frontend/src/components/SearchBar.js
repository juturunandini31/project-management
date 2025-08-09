import React from 'react';
import './SearchBar.css';

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products by name or category..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="form-control"
      />
    </div>
  );
};

export default SearchBar;
