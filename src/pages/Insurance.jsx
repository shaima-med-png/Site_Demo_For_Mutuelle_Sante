import React from "react";
import { partnersData } from "../data/partners";
import { PartnerCard } from "../components/PartnerCard";
import { Car, ShieldCheck, FileCheck, MapPin, Phone } from "lucide-react";
import "./Pages.css";

export const Insurance = () => {
  const insurancePartner = partnersData.find(p => p.id === "assurances-takafulia");

  return (
    <div className="page-container container insurance-page">
      <div className="section-header">
        <span className="section-badge">خدمات التأمين</span>
        <h1 className="section-title">عروض التأمين على السيارات</h1>
        <p className="section-subtitle">
          اتفاقية شراكة حصرية توفر تعريفات تفضيلية ونظام الخصم المباشر لفائدة منخرطي التعاونية.
        </p>
      </div>

      <div className="insurance-wrapper">
        {insurancePartner && <PartnerCard partner={insurancePartner} />}

        {/* Steps to benefit from insurance */}
        <div className="insurance-steps-card card">
          <h2 className="steps-main-title">مراحل الانتفاع بعرض التأمين والخصم المباشر:</h2>
          
          <div className="steps-timeline">
            <div className="timeline-step">
              <div className="step-number">1</div>
              <div className="step-info">
                <h4>استخراج شهادة الخصم</h4>
                <p>الحصول على شهادة خصم رسمية صادرة لفائدة التعاونية تثبت صفة الانخراط وتسمح بالاقتطاع المباشر.</p>
              </div>
            </div>

            <div className="timeline-step">
              <div className="step-number">2</div>
              <div className="step-info">
                <h4>الاتصال بمقر الشريك</h4>
                <p>التوجه إلى مقر شركة تأمينات التكافلية الكائن بـ: <strong>15 نهج النفوس، تونس</strong>.</p>
              </div>
            </div>

            <div className="timeline-step">
              <div className="step-number">3</div>
              <div className="step-info">
                <h4>إبرام عقد التأمين التفضيلية</h4>
                <p>اختيار العقد المناسب والاستفادة المباشرة من التعاريف المخفضة وجدولة الاقتطاع مع التعاونية.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
