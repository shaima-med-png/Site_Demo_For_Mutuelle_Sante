import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Leaflet default marker icon override for Vite/Webpack bundlers
const markerIconUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const markerIconRetinaUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
const markerShadowUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIconRetinaUrl,
  iconUrl: markerIconUrl,
  shadowUrl: markerShadowUrl,
});

export default function PartnershipCard({
  badge,
  title,
  partnerName,
  discountRange,
  description,
  targetAudience,
  benefits = [],
  condition,
  address,
  lat,
  lng,
  mapId,
}) {
  const position = [lat, lng];

  return (
    <article className="partnership-card rounded-4 shadow-sm border-0 bg-white" dir="rtl" style={{ fontFamily: 'Tajawal, Cairo, Arial, sans-serif' }}>
      <div className="partnership-card-body p-4">
        <div className="partnership-card-head d-flex align-items-center justify-content-between">
          <div className="partnership-card-head-left">
            <span className="partnership-card-icon rounded-circle d-inline-flex align-items-center justify-content-center">📖</span>
          </div>

          <div className="partnership-card-title-wrap flex-grow-1 text-end">
            <span className="partnership-badge badge rounded-pill px-3 py-2 mb-2">
              {badge}
            </span>
            <h3 className="partnership-card-title mb-1 text-navy">{title}</h3>
            <p className="partnership-partner-name mb-0 text-muted">{partnerName}</p>
          </div>
        </div>

        <section className="partnership-discount-banner px-3 py-3 my-3 rounded-3 d-flex align-items-center justify-content-between">
          <span className="discount-label fw-bold">الامتياز الممنوح:</span>
          <strong className="discount-range">{discountRange}</strong>
        </section>

        <p className="partnership-description my-3 text-end">
          {description}
        </p>

        <section className="partnership-target-row row-section d-flex align-items-center justify-content-between">
          <span className="row-label fw-bold">الفئة المستهدفة:</span>
          <span className="row-value">{targetAudience}</span>
        </section>

        <section className="partnership-benefits">
          <div className="row-header fw-bold text-end mb-2">أبرز الامتيازات والمزايا:</div>
          <ul className="benefit-list list-unstyled mb-3">
            {benefits.map((benefit, index) => (
              <li className="benefit-item d-flex align-items-center justify-content-end gap-2" key={`${benefit}-${index}`}>
                <span className="benefit-check">✓</span>
                <span className="benefit-text text-end">{benefit}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="partnership-condition-row row-section d-flex align-items-center justify-content-between">
          <span className="condition-icon">✓</span>
          <span className="row-label fw-bold">شرط الانتفاع:</span>
          <span className="row-value">{condition}</span>
        </section>

        <section className="partnership-address-row row-section d-flex align-items-center justify-content-between">
          <span className="address-pin">📍</span>
          <span className="row-label fw-bold">مقر الشريك:</span>
          <span className="row-value">{address}</span>
        </section>

        <section className="partnership-map-wrapper mt-3">
          <MapContainer
            key={mapId}
            className="partnership-map"
            center={position}
            zoom={14}
            scrollWheelZoom={false}
            dragging={true}
            style={{ height: 200, width: "100%", borderRadius: 12 }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position}>
              <Popup>{partnerName}</Popup>
            </Marker>
          </MapContainer>
        </section>

        <a
          className="btn partnership-map-link mt-3 w-100"
          href={`https://www.google.com/maps?q=${lat},${lng}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          عرض على الخريطة
        </a>
      </div>
    </article>
  );
}
