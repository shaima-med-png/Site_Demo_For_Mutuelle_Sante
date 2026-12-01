import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, HeartPulse, ShieldCheck, ChevronLeft, Clock, MapPin } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: "/", label: "الرئيسية" },
    { path: "/grants", label: "المنح والمساعدات" },
    { path: "/loans", label: "السلفة" },
    { path: "/insurance", label: "التأمين" },
    { path: "/partnerships", label: "الشراكات" },
    { path: "/restaurants", label: "المطاعم" },
    { path: "/contact", label: "اتصل بنا" }
  ];

  return (
    <header className={`navbar-header ${isScrolled ? "navbar-scrolled" : ""}`}>
      {/* Top emergency contact bar */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="top-bar-left">
          </div>

          <div className="top-bar-center">
            <span className="top-bar-info">
              <Clock size={14} /> أوقات الإدارة: من الإثنين إلى الجمعة، 08:30 صباحاً – 04:30 مساءً
            </span>
            <span className="top-bar-info">
              <MapPin size={14} /> المقر الرئيسي: 7 rue de Pologne Bab Saadoun, Tunis, Tunisia, 1052
            </span>
          </div>

          <div className="top-bar-right">
            <span className="top-bar-label">الهاتف المباشر:</span>
            <a href="tel:71562064" className="top-bar-phone">71 562 064</a>
            <span className="top-bar-sep">|</span>
            <a href="tel:71564006" className="top-bar-phone">71 564 006</a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation bar */}
      <div className="main-navbar">
        <div className="container navbar-container">
          <Link to="/" className="navbar-brand">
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
          </Link>

          {/* Desktop Links */}
          <nav className="desktop-nav">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                >
                  {link.label}
                </Link>
              );
            })}
            {user ? (
              <Link
                to="/espace-adherent/profile"
                className={`nav-link ${location.pathname === "/espace-adherent/profile" ? "nav-link-active" : ""}`}
              >
                حسابي
              </Link>
            ) : (
              <Link
                to="/login"
                className={`nav-link ${location.pathname === "/login" ? "nav-link-active" : ""}`}
              >
                تسجيل الدخول
              </Link>
            )}
          </nav>

          {/* Action button */}
          <div className="navbar-action">
            <Link to="/contact" className="btn btn-primary btn-sm">
              <Phone size={16} />
              <span>تواصل معنا</span>
            </Link>
            
            {/* Hamburger button for mobile */}
            <button
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="القائمة الرئيسية"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay animate-fade-in">
          <div className="mobile-menu-content">
            <div className="mobile-menu-header">
              <div className="brand-text">
                <span className="brand-title">تعاونية الصحة العمومية</span>
                <span className="brand-subtitle">التضامن</span>
              </div>
              <button
                className="close-btn"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={24} />
              </button>
            </div>
            <nav className="mobile-nav">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`mobile-nav-link ${isActive ? "active" : ""}`}
                  >
                    <span>{link.label}</span>
                    <ChevronLeft size={18} />
                  </Link>
                );
              })}
              {user ? (
                <Link
                  to="/espace-adherent/profile"
                  className={`mobile-nav-link ${location.pathname === "/espace-adherent/profile" ? "active" : ""}`}
                >
                  <span>حسابي</span>
                  <ChevronLeft size={18} />
                </Link>
              ) : (
                <Link
                  to="/login"
                  className={`mobile-nav-link ${location.pathname === "/login" ? "active" : ""}`}
                >
                  <span>تسجيل الدخول</span>
                  <ChevronLeft size={18} />
                </Link>
              )}
            </nav>
            <div className="mobile-menu-footer">
              <p className="mobile-contact-title">أرقام المساعدة المباشرة:</p>
              <div className="mobile-phones">
                <a href="tel:71562064" className="mobile-phone-link">71 562 064</a>
                <a href="tel:71564006" className="mobile-phone-link">71 564 006</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
