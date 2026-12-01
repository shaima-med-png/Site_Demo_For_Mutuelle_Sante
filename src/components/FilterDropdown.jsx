import React from "react";
import { Filter } from "lucide-react";
import "./FilterDropdown.css";

export const FilterDropdown = ({ options, selected, onChange, label = "اختر المنطقة" }) => {
  return (
    <div className="filter-dropdown-container">
      <Filter className="filter-icon" size={16} />
      <select
        className="filter-select"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="الكل">{label}: الكل</option>
        {options.map((opt, idx) => (
          <option key={idx} value={typeof opt === 'string' ? opt : opt.key}>
            {typeof opt === 'string' ? opt : opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};
