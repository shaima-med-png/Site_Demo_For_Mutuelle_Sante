import React from "react";
import { Link } from "react-router-dom";
import { HeartPulse, Phone, MapPin, Clock, ExternalLink, ShieldCheck } from "lucide-react";
import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container footer-container">
        {/* Column 1: Brand info */}
        <div className="footer-col brand-col">
          <div className="footer-brand">
            <div className="brand-logo">
              <img
                src="/logo.png"
                alt="شعار تعاونية الصحة العمومية - التضامن"
                className="brand-logo-img"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <HeartPulse className="brand-icon" size={26} style={{ display: 'none' }} />
            </div>
            <div className="brand-text">
              <span className="brand-title">تعاونية الصحة العمومية</span>
              <span className="brand-subtitle">التضامن</span>
            </div>
          </div>
          <p className="footer-desc">
            تعاونية اجتماعية وصحية تونسية تسعى لتقديم أفضل الخدمات والمنح المالية، والسلف الاجتماعية، وعروض التأمين والشراكات الممتازة لفائدة المنخرطين وأسرهم.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col">
          <h3 className="footer-title">روابط السريعة</h3>
          <ul className="footer-links">
            <li><Link to="/">الرئيسية</Link></li>
            <li><Link to="/grants">المنح والمساعدات</Link></li>
            <li><Link to="/loans">السلفة الاجتماعية</Link></li>
            <li><Link to="/insurance">عروض التأمين</Link></li>
            <li><Link to="/partnerships">الشراكات التعليمية</Link></li>
            <li><Link to="/restaurants">المطاعم المتعاقدة</Link></li>
            <li><Link to="/contact">اتصل بنا</Link></li>
            <li><Link to="/profile">حسابي</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact & Phone Numbers */}
        <div className="footer-col contact-col">
          <h3 className="footer-title">أرقام التواصل والتوجيه</h3>
          <p className="footer-contact-note">
            يمكنكم الاتصال بنا خلال أوقات العمل الرسمية:
          </p>
          <div className="footer-phones-grid">
            <a href="tel:71562064" className="phone-badge">
              <Phone size={14} />
              <span className="phone-num">71 562 064</span>
            </a>
            <a href="tel:71564006" className="phone-badge">
              <Phone size={14} />
              <span className="phone-num">71 564 006</span>
            </a>
            <a href="tel:71562061" className="phone-badge">
              <Phone size={14} />
              <span className="phone-num">71 562 061</span>
            </a>
            <a href="tel:71562079" className="phone-badge">
              <Phone size={14} />
              <span className="phone-num">71 562 079</span>
            </a>
          </div>
          <div className="footer-location-info">
            <MapPin size={16} />
            <span>تونس العاصمة -باب سعدون</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container bottom-content">
          <p className="copyright-text">
            © 2026 تعاونية الصحة العمومية - التضامن. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};
