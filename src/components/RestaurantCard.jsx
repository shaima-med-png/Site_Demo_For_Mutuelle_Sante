import React from "react";
import { Utensils, Tag, ShieldCheck, MapPin, Check } from "lucide-react";
import "./RestaurantCard.css";

export const RestaurantCard = ({ restaurant }) => {
  const { name, cuisine, offer, requirement } = restaurant;

  return (
    <div className="restaurant-card card">
      <div className="rest-card-top">
        <div className="rest-badge-icon">
          <Utensils size={22} />
        </div>
        <div className="rest-price-tag">
          <Tag size={13} />
          <span>20 - 35 د ت للوجبة</span>
        </div>
      </div>

      <h3 className="restaurant-name">{name}</h3>
      <p className="restaurant-cuisine">{cuisine}</p>

      <div className="restaurant-offer-box">
        <span className="offer-label">العرض التفضيلي:</span>
        <span className="offer-text">{offer}</span>
      </div>


      {restaurant.mapUrl && (
        <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', background: '#f0f4f8', borderRadius: '4px' }}>
          <MapPin size={16} color="#0056b3" />
          <a href={restaurant.mapUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#0056b3', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.95rem' }}>
            الموقع على Google Maps
          </a>
        </div>
      )}
    </div>
  );
};
