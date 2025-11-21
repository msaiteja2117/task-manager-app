import React from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';

function SearchBar({ searchTerm, onSearchChange, onClearSearch }) {
  return (
    <div className="search-bar">
      <div className="search-input-container">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
        {searchTerm && (
          <button
            onClick={onClearSearch}
            className="clear-search-btn"
            aria-label="Clear search"
          >
            <FaTimes />
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar; 