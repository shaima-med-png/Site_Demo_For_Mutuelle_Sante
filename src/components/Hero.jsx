import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, HeartPulse, ArrowLeft, Award, Users, CheckCircle2, PhoneCall } from "lucide-react";
import "./Hero.css";

export const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg-pattern"></div>
      <div className="container hero-container">
        {/* Right side content */}
        <div className="hero-text-content">
          <div className="hero-badge animate-fade-in">
            <HeartPulse size={16} />
            <span>تعاونية الصحة العمومية — التضامن</span>
          </div>

          <h1 className="hero-title animate-fade-in">
            خدمات اجتماعية وصحية متكاملة لدعم المنخرطين وأسرهم
          </h1>

          <p className="hero-description animate-fade-in">
            تقدم تعاونية الصحة العمومية التضامن مجموعة متكاملة من المنح المالية، والسلف الاجتماعية الميسرة، وعروض التأمين بأسعار تفضيلية، إضافة إلى شراكات تعليمية وتخفيضات المطاعم المتعاقد معها.
          </p>

          <div className="hero-actions animate-fade-in">
            <Link to="/services" className="btn btn-primary btn-hero">
              <span>اكتشف خدماتنا</span>
              <ArrowLeft size={18} />
            </Link>
            <Link to="/contact" className="btn btn-secondary btn-hero">
              <PhoneCall size={18} />
              <span>اتصل بنا</span>
            </Link>
          </div>

          {/* Key highlights */}
          <div className="hero-features animate-fade-in">
            <div className="feature-item">
              <CheckCircle2 size={18} className="feature-icon" />
              <span>منح الولادة والزواج والوفاة</span>
            </div>
            <div className="feature-item">
              <CheckCircle2 size={18} className="feature-icon" />
              <span>سلفة اجتماعية حتى 2000 د ت</span>
            </div>
            <div className="feature-item">
              <CheckCircle2 size={18} className="feature-icon" />
              <span>تأمين السيارات بالخصم المباشر</span>
            </div>
          </div>
        </div>

        {/* Left side visual card */}
        <div className="hero-visual">
          <div className="hero-card-stack">
            <div className="hero-main-card">
              <div className="hero-card-header">
                <div className="coop-symbol">
                  <img
                    src="/logo.png"
                    alt="شعار التعاونية"
                    className="hero-logo-img"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <ShieldCheck size={32} style={{ display: 'none' }} />
                </div>
                <div>
                  <h3 className="coop-card-name">تعاونية الصحة العمومية</h3>
                  <span className="coop-card-tag">التضامن — حماية واستقرار</span>
                </div>
              </div>

              <div className="hero-card-body">
                <div className="stat-row">
                  <div className="stat-box">
                    <span className="stat-val">120 - 1000 د ت</span>
                    <span className="stat-lbl">منح اجتماعية</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-val">2000 د ت</span>
                    <span className="stat-lbl">سلفة ميسرة</span>
                  </div>
                </div>

                <div className="benefit-highlight-box">
                  <span className="highlight-title">شراكات وحسومات تفضيلية</span>
                  <ul className="highlight-list">
                    <li>تخفيضات تقي أكاديمي لدعم أبناء المنخرطين</li>
                    <li>وجبات بـ 20-25 د ت لدى المطاعم المتعاقدة</li>
                  </ul>
                </div>
              </div>

              <div className="hero-card-footer">
                <div className="phone-strip">
                  <span className="phone-strip-title">خط المساعدة:</span>
                  <a href="tel:71562064" className="phone-strip-num">71 562 064</a>
                </div>
              </div>
            </div>

            {/* Floating decoration badge */}
            <div className="floating-badge badge-top">
              <Award size={20} />
              <div>
                <strong>أسعار تفضيلية</strong>
                <span>عقود تأمين وشراكات</span>
              </div>
            </div>

            <div className="floating-badge badge-bottom">
              <Users size={20} />
              <div>
                <strong>في خدمة المنخرط</strong>
                <span>شفافية وموثوقية</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
