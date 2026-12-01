import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { HeroSection } from "../components/HeroSection";
import { SeniorityCalculator } from "../components/SeniorityCalculator";
import {
  Gift,
  Banknote,
  Shield,
  GraduationCap,
  Utensils,
  Phone,
  ArrowLeft,
  CheckCircle2,
  FileSpreadsheet,
  Building2,
  HelpCircle
} from "lucide-react";
import "./Pages.css";

function MembersSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = sectionRef.current;

    if (!section || prefersReducedMotion) {
      if (section) {
        section.classList.add("is-visible");
      }
      return;
    }

    const title = section.querySelector(".members-title");
    const photo = section.querySelector(".members-photo-card");

    if (!title || !photo) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            section.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="members" ref={sectionRef} className="members-section">
      <div className="container members-container">
        <div className="members-header" >
          <h2 className="members-title">أعضاء تعاونية الصحة العمومية - التضامن</h2>
          <p className="members-subtitle" style={{ maxWidth: "650px" , fontSize: "20px", fontFamily: "Cairo, sans-serif", textAlign : "center" }}>
          </p>
        </div>

        <div className="members-photo-card">
          <img
            src="/images/mutuelle1.jpg"
            alt="أعضاء تعاونية الصحة العمومية - التضامن"
            className="members-photo"
          />
        </div>
      </div>
    </section>
  );
}

// Helper hook for scroll animations
function useScrollReveal() {
  const revealRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            // Optional: unobserve after revealing if you want it to happen only once
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    revealRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  return addToRefs;
}

export const Home = () => {
  const addToRefs = useScrollReveal();

  const quickAccessServices = [
    {
      id: "grants",
      title: "المنح والمساعدات",
      desc: "اكتشف المنح المالية وشروط الانتفاع بها عند الولادة والزواج والوفاة.",
      icon: Gift,
      route: "/grants",
      colorClass: "card-blue"
    },
    {
      id: "loans",
      title: "السلفة الاجتماعية",
      desc: "تعرف على شروط الانتفاع بالسلفة الاجتماعية الطارئة التي تصل إلى 2000 د ت.",
      icon: Banknote,
      route: "/loans",
      colorClass: "card-emerald"
    },
    {
      id: "insurance",
      title: "التأمين على السيارات",
      desc: "استفد من عروض التأمين بأسعار تفضيلية ونظام الخصم المباشر.",
      icon: Shield,
      route: "/insurance",
      colorClass: "card-indigo"
    },
    {
      id: "partnerships",
      title: "الشراكات التعليمية",
      desc: "اكتشف تخفيضات تقي أكاديمي الموجهة لأبناء المنخرطين.",
      icon: GraduationCap,
      route: "/partnerships",
      colorClass: "card-amber"
    },
    {
      id: "restaurants",
      title: "خدمات المطاعم",
      desc: "اكتشف المطاعم المتعاقدة والأسعار التفضيلية (20 - 25 د ت للوجبة).",
      icon: Utensils,
      route: "/restaurants",
      colorClass: "card-teal"
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <HeroSection />

      <MembersSection />

      {/* Quick Access Services Section */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header reveal-on-scroll" ref={addToRefs}>
            <span className="section-badge">خدماتنا الرئيسية</span>
            <h2 className="section-title">ماذا تقدم تعاونية الصحة؟</h2>
          </div>

          <div className="grid-3">
            {quickAccessServices.map((service, index) => {
              const IconComp = service.icon;
              return (
                <div 
                  key={service.id} 
                  className={`quick-service-card card ${service.colorClass} reveal-on-scroll`} 
                  ref={addToRefs}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="quick-card-header">
                    <div className="quick-icon-box">
                      <IconComp size={24} />
                    </div>
                    <h3 className="quick-card-title">{service.title}</h3>
                  </div>
                  <p className="quick-card-desc">{service.desc}</p>
                  <Link to={service.route} className="quick-card-link">
                    <span>اكتشف المزيد</span>
                    <ArrowLeft size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header reveal-on-scroll" ref={addToRefs}>
            <span className="section-badge">موقعنا</span>
            <h2 className="section-title">هذا موقعنا</h2>
            <p className="section-subtitle">
              7 شارع بولونيا، باب سعدون، تونس 1052
            </p>
          </div>
          <div className="card reveal-on-scroll" ref={addToRefs} style={{ padding: "0.5rem" }}>
            <iframe
              title="موقعنا"
              src="https://maps.google.com/maps?q=36.803664,10.165789&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="350"
              style={{ border: 0, borderRadius: "var(--radius-sm)" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Seniority Calculator Section */}
      <section className="section-padding bg-soft">
        <div className="container reveal-on-scroll" ref={addToRefs}>
          <SeniorityCalculator />
        </div>
      </section>

      {/* Home Page Contact Banner (Section 20) */}
      <section className="home-contact-banner">
        <div className="container reveal-on-scroll" ref={addToRefs}>
          <div className="home-contact-card">
            <div className="contact-banner-text">
              <span className="banner-small-tag">تواصل مباشر</span>
              <h2 className="banner-main-title">هل لديك استفسار؟ تواصل معنا.</h2>
              <p className="banner-sub-text">
                فريق التعاونية في خدمتكم للإجابة عن تساؤلاتكم حول التقديم وتجهيز الملفات.
              </p>
            </div>

            <div className="contact-banner-phones">
              <div className="phones-grid-compact">
                <a href="tel:71562064" className="banner-phone-btn">
                  <Phone size={15} />
                  <span>71 562 064</span>
                </a>
                <a href="tel:71564006" className="banner-phone-btn">
                  <Phone size={15} />
                  <span>71 564 006</span>
                </a>
                <a href="tel:71562061" className="banner-phone-btn">
                  <Phone size={15} />
                  <span>71 562 061</span>
                </a>
                <a href="tel:71562079" className="banner-phone-btn">
                  <Phone size={15} />
                  <span>71 562 079</span>
                </a>
              </div>
              <Link to="/contact" className="btn btn-primary btn-banner-action">
                <span>اتصل بنا</span>
                <ArrowLeft size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

