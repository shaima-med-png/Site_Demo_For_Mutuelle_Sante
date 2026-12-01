import React from "react";
import { loansData } from "../data/loans";
import { Banknote, ShieldCheck, CheckCircle2, AlertTriangle, FileText, Phone, Stethoscope, GraduationCap, HeartPulse } from "lucide-react";
import "./Pages.css";

export const Loans = () => {
  return (
    <div className="page-container container">
      <div className="section-header">
        <span className="section-badge" style={{ fontSize: '20px' }}>
          السلفة الاجتماعية
        </span>
        <h1 className="section-title">السلفة الاجتماعية الميسرة (قرض)</h1>
        <p className="section-subtitle" style={{ fontSize: '17px' , fontFamily: 'Cairo, sans-serif' }}>
          قروض اجتماعية طارئة وميسرة بدون فوائد مشطة لمساعدة منخرطي الصحة العمومية في المواقف الاستثنائية
        </p>
      </div>

      <div className="loan-hero-card card">
        <div className="loan-badge-strip">
          <span className="badge badge-green">تمويل ميسر</span>
          <span className="loan-amount-highlight">1000 - 2000 د ت</span>
        </div>

        <h2 className="loan-main-title">السلفة الاجتماعية الطارئة</h2>
        <p className="loan-main-desc">{loansData.description}</p>

        {/* Use Cases */}
        <div className="loan-section-block">
          <h3 className="block-title">مجالات وحالات الانتفاع بالسلفة:</h3>
          <div className="use-cases-grid">
            <div className="use-case-item">
              <Stethoscope className="uc-icon" size={22} />
              <span>مصاريف العلاج والمرض الطارئة</span>
            </div>
            <div className="use-case-item">
              <HeartPulse className="uc-icon" size={22} />
              <span>تكاليف الولادة والخدمات الصحية</span>
            </div>
            <div className="use-case-item">
              <GraduationCap className="uc-icon" size={22} />
              <span>المصاريف الدراسية والجامعية للأبناء</span>
            </div>
          </div>
        </div>

        {/* Eligibility Conditions Box */}
        <div className="loan-eligibility-container">
          <h3 className="block-title">الشروط الأساسية المستوجبة للقبول:</h3>
          <div className="eligibility-cards-grid">
            <div className="eligibility-card">
              <div className="eligibility-icon-check">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h4 className="eligibility-card-title">شرط الأجر الصافي</h4>
                <p className="eligibility-card-text">
                  أن يكون الأجر الصافي للمنخرط <strong>أكثر من 700 د ت</strong> شهرياً.
                </p>
              </div>
            </div>

            <div className="eligibility-card">
              <div className="eligibility-icon-check">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h4 className="eligibility-card-title">وضعية التسديد</h4>
                <p className="eligibility-card-text">
                  <strong>عدم وجود سلفة سابقة</strong> قيد التسديد لدى التعاونية عند تقديم الطلب.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Required Documents List */}
        <div className="loan-section-block">
          <h3 className="block-title">الوثائق المطلوبة في الملف:</h3>
          <ul className="docs-checklist">
            {loansData.documentsRequired.map((doc, idx) => (
              <li key={idx}>
                <FileText size={16} className="doc-icon" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
