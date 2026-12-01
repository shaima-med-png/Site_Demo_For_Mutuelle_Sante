import React, { useState } from "react";
import { restaurantBenefitsInfo } from "../data/restaurants";
import { RestaurantCard } from "../components/RestaurantCard";
import { SearchBar } from "../components/SearchBar";
import { FilterDropdown } from "../components/FilterDropdown";
import { Utensils, MapPin, ShieldCheck, Tag, Info } from "lucide-react";
import "./Pages.css";

export const Restaurants = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("الكل");

  const { title, description, price, eligibility, availableBranches, restaurants } = restaurantBenefitsInfo;

  // Filter restaurants by search term and region
  const filteredRestaurants = restaurants.filter((rest) => {
    const matchesSearch =
      rest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rest.cuisine.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesZone = selectedRegion === "الكل" || rest.location === selectedRegion;

    return matchesSearch && matchesZone;
  });

  return (
    <div className="page-container container restaurants-page">
      <div className="section-header">
        <span className="section-badge">امتيازات المطاعم</span>
        <h1 className="section-title">المطاعم المتعاقدة والوجبات التفضيلية</h1>
        <p className="section-subtitle">
          استمتع بوجبات متكاملة بأسعار تفضيلية (20 - 35 د ت للوجبة) لدى شبكة المطاعم الشريكة مع التعاونية
        </p>
      </div>

      {/* Main Benefit Highlights Card */}
      <div className="restaurant-summary-card card">
        <div className="rest-summary-grid">
          <div className="summary-item">
            <Tag size={20} className="sum-icon" />
            <div>
              <span className="sum-lbl" style={{ fontWeight: "bold", fontSize: "1.1rem" }}>السعر التفضيلي للوجبة</span>
              <strong className="sum-val">{price}</strong>
            </div>
          </div>

          <div className="summary-item">
            <ShieldCheck size={20} className="sum-icon" />
            <div>
              <span className="sum-lbl" style={{ fontWeight: "bold", fontSize: "1.1rem" }}>شرط الاستفادة</span>
              <strong className="sum-val">{eligibility}</strong>
            </div>
          </div>
        </div>

        {/* Display Official Available Regions/Branches */}
        <div className="branches-tags-container">
          <span className="branches-title">
            <MapPin size={16} /> المناطق والفروع المعتمدة في ملف التعاونية:
          </span>
          <div className="branches-chips">
            {availableBranches.map((branch, idx) => (
              <span
                key={idx}
                className={`branch-chip ${selectedRegion === branch ? "active-chip" : ""}`}
                onClick={() => setSelectedRegion(selectedRegion === branch ? "الكل" : branch)}
              >
                {branch}
              </span>
            ))}
          </div>
        </div>

        {/* Excel Integrity Notice */}
        <div className="excel-integrity-note">
          <Info size={15} />
          <span style={{ fontWeight: "bold", fontSize: "1.1rem" }}>
            يرجى استظهار بطاقة الانخراط للحصول على هذه العروض
          </span>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="restaurant-controls-bar">
        <div className="filter-item flex-2">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="ابحث عن مطعم..."
          />
        </div>
        <div className="filter-item flex-1">
          <FilterDropdown
            options={availableBranches}
            selected={selectedRegion}
            onChange={setSelectedRegion}
            label="اختر المنطقة"
          />
        </div>
      </div>

      {/* Restaurant Cards Grid */}
      {filteredRestaurants.length > 0 ? (
        <div className="grid-3" style={{ marginTop: "2rem" }}>
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      ) : (
        <div className="empty-state-box">
          <Info size={32} />
          <h3>لم يتم العثور على مطعم بهذا الاسم</h3>
          <button className="btn btn-secondary" onClick={() => setSearchTerm("")}>
            عرض كل المطاعم
          </button>
        </div>
      )}
    </div>
  );
};
