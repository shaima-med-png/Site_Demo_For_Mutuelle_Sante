import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, PhoneCall, ArrowDown } from "lucide-react";
import "./HeroSection.css";

export const HeroSection = () => {
  const scrollToMembers = () => {
    document.getElementById("members")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="hero-section">
      <div className="hero-animated-bg"></div>
      <div className="hero-watermark" aria-hidden="true"></div>
      <div className="hero-bg-pattern"></div>

      <div className="container hero-container">
        <div className="hero-content-row">
          <div className="hero-text-content">
            <div className="hero-badge animate-fade-in">
              <img
                src="/logo.png"
                alt="شعار التعاونية"
                className="hero-badge-logo"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
              <span>تعاونية الصحة العمومية — التضامن</span>
            </div>

            <h1 className="hero-title animate-fade-in">
              خدمات اجتماعية وصحية متكاملة لدعم المنخرطين وأسرهم
            </h1>

            <p className="hero-description animate-fade-in">
              تقدم تعاونية الصحة العمومية التضامن مجموعة متكاملة من المنح الاجتماعية، والسلفة، وكراء السيارات والمطاعم والرحلات.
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

            <div className="hero-features animate-fade-in">
              <div className="feature-item">
                <CheckCircle2 size={18} className="feature-icon" />
                <span>منح اجتماعية</span>
              </div>
              <div className="feature-item">
                <CheckCircle2 size={18} className="feature-icon" />
                <span>سلفة</span>
              </div>
              <div className="feature-item">
                <CheckCircle2 size={18} className="feature-icon" />
                <span>كراء سيارات</span>
              </div>
              <div className="feature-item">
                <CheckCircle2 size={18} className="feature-icon" />
                <span>رحلات</span>
              </div>
              <div className="feature-item">
                <CheckCircle2 size={18} className="feature-icon" />
                <span>Restaurants</span>
              </div>
            </div>
          </div>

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
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                    <span className="coop-fallback" aria-hidden="true">A</span>
                  </div>
                  <div>
                    <h3 className="coop-card-name">تعاونية الصحة العمومية</h3>
                    <span className="coop-card-tag">التضامن — حماية واستقرار</span>
                  </div>
                </div>

                <div className="hero-card-body">
                  <div className="stat-row">
                    <div className="stat-box">
                      <span className="stat-lbl">منح اجتماعية</span>
                      <span className="stat-val">أكثر من 10 + منح</span>
                    </div>
                    <div className="stat-box">
                      <span className="stat-lbl">سلفة</span>
                      <span className="stat-val">تصل حتى 2000 دت</span>
                    </div>
                    <div className="stat-box">
                      <span className="stat-lbl">المصايف العائلية</span>
                      <span className="stat-val">بأسعار متناولة</span>
                    </div>
                    <div className="stat-box">
                      <span className="stat-lbl">مطاعم ورحلات</span>
                      <span className="stat-val">و المزيد</span>
                    </div>
                  </div>

                  <div className="benefit-highlight-box">
                    <span className="highlight-title">شراكات وخصومات</span>
                    <ul className="highlight-list">
                      <li>تخفيضات TakiAcademy لدعم أبناء المنخرطين</li>
                      <li>خصومات على المطاعم و الرحلات</li>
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
            </div>
          </div>
        </div>

        <button type="button" className="scroll-down-btn" onClick={scrollToMembers} aria-label="Scroll to members section">
          <ArrowDown size={18} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
