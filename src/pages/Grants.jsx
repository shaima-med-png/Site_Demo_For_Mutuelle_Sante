import React from "react";
import { SeniorityCalculator } from "../components/SeniorityCalculator";
import { Gift, ShieldAlert, Heart, Baby, Stethoscope } from "lucide-react";
import "./Pages.css";

export const Grants = () => {
  return (
    <div className="page-container container grants-page">
      <div className="section-header">
        <span className="section-badge">المنح والمساعدات</span>
        <h1 className="section-title">المنح الاجتماعية وشروط الاستحقاق</h1>
      </div>

      {/* Seniority Calculator Section */}
      <SeniorityCalculator />
    </div>
  );
};
