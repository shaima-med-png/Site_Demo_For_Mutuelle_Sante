import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import "./Accordion.css";

export const Accordion = ({ title, children, defaultOpen = false, icon: Icon }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`accordion-item ${isOpen ? "is-open" : ""}`}>
      <button
        className="accordion-header"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <div className="accordion-title-group">
          {Icon && <Icon className="accordion-icon" size={20} />}
          <span className="accordion-title">{title}</span>
        </div>
        <div className="accordion-chevron">
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {isOpen && (
        <div className="accordion-body animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );
};
