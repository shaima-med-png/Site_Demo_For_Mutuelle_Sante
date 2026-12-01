import React from "react";
import { Search, X } from "lucide-react";
import "./SearchBar.css";

export const SearchBar = ({ value, onChange, placeholder = "ابحث هنا..." }) => {
  return (
    <div className="search-bar-container">
      <Search className="search-icon" size={18} />
      <input
        type="text"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button className="search-clear-btn" onClick={() => onChange("")}>
          <X size={16} />
        </button>
      )}
    </div>
  );
};
