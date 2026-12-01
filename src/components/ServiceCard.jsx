import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, ChevronUp, Phone, Shield, ArrowLeft, Info, CheckCircle2 } from "lucide-react";
import "./ServiceCard.css";

export const ServiceCard = ({ service }) => {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  const {
    title,
    category,
    badge,
    description,
    amount,
    amountNote,
    provider,
    contact = [],
    route,
    seniorityRules,
    exactRuleNote,
    eligibilityConditions,
    address,
    website
  } = service;

  const openServicePage = () => {
    if (route) {
      navigate(route);
    }
  };

  const handleCardKeyDown = (event) => {
    if (route && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openServicePage();
    }
  };

  return (
    <div
      className={`service-card card ${expanded ? "is-expanded" : ""}`}
      onClick={openServicePage}
      onKeyDown={handleCardKeyDown}
      role={route ? "link" : undefined}
      tabIndex={route ? 0 : undefined}
      aria-label={route ? `الانتقال إلى ${title}` : undefined}
    >
      {/* ... rest of your code ... */}

      {/* Link to the service page */}
      <div className="service-card-actions">
        {route ? (
          <Link
            to={route}
            className="service-link-btn"
            onClick={(event) => event.stopPropagation()}
            style={{ width: "100%", justifyContent: "space-between" }}
          >
            <span style={{ fontSize: "1rem", color: "var(--color-primary-deep)", fontWeight: "700" }}>{title}</span>
            <ArrowLeft size={16} color="var(--color-primary-deep)" />
          </Link>
        ) : (
          <span style={{ width: "100%", textAlign: "right", fontSize: "1rem", color: "var(--color-text-muted)", fontWeight: "700" }}>
            {title}
          </span>
        )}
      </div>

      {/* ... rest of your code ... */}
    </div>
  );
};