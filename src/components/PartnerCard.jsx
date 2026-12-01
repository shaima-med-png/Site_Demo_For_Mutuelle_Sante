import React from "react";
import { GraduationCap, Car, ExternalLink, Phone, MapPin, CheckCircle2, ShieldCheck, BookOpen } from "lucide-react";
import "./PartnerCard.css";

export const PartnerCard = ({ partner }) => {
  const {
    title,
    partnerName,
    badge,
    description,
    targetGroup,
    value,
    eligibility,
    contact = [],
    website,
    websiteLabel,
    address,
    mapLink,
    services = [],
    benefitsList = [],
    iconName
  } = partner;

  const renderIcon = () => {
    if (iconName === "Car") return <Car size={28} />;
    if (iconName === "BookOpen") return <BookOpen size={28} />;
    return <GraduationCap size={28} />;
  };

  return (
    <div className="partner-card card">
      <div className="partner-card-header">
        <div className="partner-icon-badge">
          {renderIcon()}
        </div>
        <div>
          <span className="badge badge-blue">{badge}</span>
          <h3 className="partner-title">{title}</h3>
          <span className="partner-name">{partnerName}</span>
        </div>
      </div>

      <div className="partner-value-banner">
        <span className="value-label">الامتياز الممنوح:</span>
        <span className="value-highlight">{value}</span>
      </div>

      <p className="partner-desc">{description}</p>

      {targetGroup && (
        <div className="partner-detail-box">
          <span className="detail-lbl">الفئة المستهدفة:</span>
          <strong className="detail-val">{targetGroup}</strong>
        </div>
      )}

      {/* Services or benefits bullet points */}
      {(services.length > 0 || benefitsList.length > 0) && (
        <div className="partner-benefits-section">
          <h4 className="benefits-title">أبرز الامتيازات والمزايا:</h4>
          <ul className="benefits-list">
            {(services.length > 0 ? services : benefitsList).map((item, idx) => (
              <li key={idx}>
                <CheckCircle2 size={15} className="benefit-check" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Eligibility box */}
      <div className="partner-eligibility-box">
        <ShieldCheck size={16} />
        <div>
          <strong>شرط الانتفاع:</strong> {eligibility}
        </div>
      </div>

      {/* Address if present */}
      {address && (
        <div className="partner-address-row">
          <MapPin size={16} />
          <span><strong>مقر الشريك:</strong> {address}</span>
        </div>
      )}

      {/* Contact & Website Actions */}
      <div className="partner-card-footer">
        {contact.length > 0 && (
          <div className="partner-phones">
            {contact.map((phone, idx) => (
              <a key={idx} href={`tel:${phone.replace(/\s+/g, '')}`} className="partner-phone-btn">
                <Phone size={14} />
                <span>{phone}</span>
              </a>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {mapLink && (
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm partner-web-btn"
              style={{ backgroundColor: '#10b981', color: 'white', borderColor: '#10b981' }}
            >
              <span>عرض على الخريطة</span>
              <MapPin size={15} />
            </a>
          )}

          {website && (
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm partner-web-btn"
            >
              <span>زيارة الموقع</span>
              <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
