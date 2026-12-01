import React from "react";
import { ContactForm } from "../components/ContactForm";
import { Phone, MapPin, Clock, ShieldCheck, Mail, Headphones } from "lucide-react";
import "./Pages.css";

export const Contact = () => {
  const phoneNumbers = [
    { num: "71 562 064", raw: "71562064", label: "مصلحة المنح والمساعدات" },
    { num: "71 564 006", raw: "71564006", label: "مصلحة القروض والسلف" },
    { num: "71 562 061", raw: "71562061", label: "مصلحة التأمين والشراكات" },
    { num: "71 562 079", raw: "71562079", label: "المكتب الإداري والتوجيه" }
  ];

  return (
    <div className="page-container container">
      <div className="section-header">
        <span className="section-badge">التواصل المباشر</span>
        <h1 className="section-title">اتصل بنا وتواصل مع إدارة التعاونية</h1>
        <p className="section-subtitle">
          فريق التعاونية متاح للإجابة عن جميع استفساراتكم حول الملفات، المنح، السلف والعقود الإدارية.
        </p>
      </div>

      <div className="contact-page-grid">
        {/* Left Column: Direct Phone numbers & Info */}
        <div className="contact-info-col">
          <div className="contact-card-box card">
            <div className="box-header">
              <Headphones size={24} className="box-icon" />
              <h3>أرقام الهاتف المباشرة</h3>
            </div>
            <p className="box-desc">
              اضغط على الرقم للتصال المباشر عبر الهاتف الجوال:
            </p>

            <div className="contact-phones-list">
              {phoneNumbers.map((p, idx) => (
                <a key={idx} href={`tel:${p.raw}`} className="phone-contact-item">
                  <div className="phone-icon-circle">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="phone-item-label">{p.label}</span>
                    <strong className="phone-item-num">{p.num}</strong>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="contact-card-box card">
            <div className="box-header">
              <MapPin size={24} className="box-icon" />
              <h3>مقر التعاونية وأوقات العمل</h3>
            </div>
            
            <div className="info-detail-row">
              <Clock size={18} className="idr-icon" />
              <div>
                <strong>أوقات الإدارة:</strong>
                <p>من الإثنين إلى الجمعة: 08:30 صباحاً - 04:30 مساءً</p>
              </div>
            </div>

            <div className="info-detail-row">
              <MapPin size={18} className="idr-icon" />
              <div>
                <strong>المقر الرئيسي:</strong>
                <p>7 شارع بولونيا، باب سعدون، تونس 1052</p>
                <p dir="ltr" style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginTop: "0.2rem" }}>7 rue de pologne bab saadoun, Tunis, 1052</p>
              </div>
            </div>
          </div>

          <div className="contact-card-box card" style={{ marginTop: "1.5rem" }}>
            <div className="box-header">
              <MapPin size={24} className="box-icon" />
              <h3>هذا موقعنا</h3>
            </div>
            <iframe
              title="موقعنا"
              src="https://maps.google.com/maps?q=36.803664,10.165789&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="250"
              style={{ border: 0, borderRadius: "var(--radius-md)", marginTop: "1rem" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="contact-form-col">
          <ContactForm />
        </div>
      </div>
    </div>
  );
};
