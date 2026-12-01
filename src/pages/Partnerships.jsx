import React from "react";
import { partnersData } from "../data/partners";
import { PartnerCard } from "../components/PartnerCard";
import { GraduationCap, ExternalLink, Phone, BookOpen, Sparkles, Download } from "lucide-react";
import "./Pages.css";

export const Partnerships = () => {
  const educationalPartner = partnersData.find(p => p.id === "taki-academy");

  return (
    <div className="page-container container partnerships-page">
      <div className="section-header">
        <span className="section-badge">الشراكات التعليمية</span>
        <h1 className="section-title">الاتفاقية التعليمية — دعم مدرسي لأبناء المنخرطين</h1>
      </div>

      <div className="partnership-wrapper">
        {educationalPartner && <PartnerCard partner={educationalPartner} />}

        <div className="edu-levels-card card">
          <div className="edu-card-header">
            <BookOpen size={24} className="edu-icon" />
            <h2 className="edu-title">المستويات الدراسية المشمولة بالتخفيضات</h2>
          </div>

          <div className="levels-grid">
            <div className="level-item">
              <span className="level-badge">المرحلة الابتدائية</span>
              <p>من السنة الرابعة إلى السنة السادسة ابتدائي</p>
            </div>

            <div className="level-item">
              <span className="level-badge">المرحلة الإعدادية</span>
              <p>من السنة السابعة إلى السنة التاسعة أساسي</p>
            </div>

            <div className="level-item">
              <span className="level-badge">المرحلة الثانوية</span>
              <p>من السنة الأولى ثانوي إلى سنة البكالوريا</p>
            </div>
          </div>

          <div className="edu-activation-note">
            <Sparkles size={18} />
            <span>
              للتسجيل والاستفادة، اتصل بهاتف تقي أكاديمي <strong>73 832 000</strong> مع الاستظهار ببطاقة الانخراط الخاصة بالوالد/الوالدة بالتعاونية.
            </span>
          </div>
        </div>

        <div className="section-header" style={{ marginTop: '3rem', marginBottom: '2rem', textAlign: 'center' }}>
          <span className="section-badge">شراكات المكتبات</span>
          <h2 className="section-title" style={{ fontSize: '1.5rem', color: '#1e3a8a', marginTop: '10px' }}>الاتفاقيات المبرمة مع المكتبات</h2>
        </div>

        {partnersData.filter(p => p.badge === "شراكة مكتبات").map(partner => (
          <div style={{ marginBottom: '2rem' }} key={partner.id}>
            <PartnerCard partner={partner} />
          </div>
        ))}

        <div className="section-header" style={{ marginTop: '4rem', marginBottom: '2rem', textAlign: 'center' }}>
          <h2 className="section-title" style={{ fontSize: '1.5rem', color: '#1e3a8a' }}>تحميل البلاغات الرسمية</h2>
          <p style={{ color: '#666', marginTop: '10px' }}>يمكنك تحميل صور الإعلانات الأصلية من هنا</p>
        </div>

        <div className="libraries-images-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center', marginBottom: '3rem' }}>
          
          <div className="library-item" style={{ textAlign: 'center', backgroundColor: 'white', padding: '15px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', width: '280px' }}>
            <img src="/images/مكتبات.jpg" alt="البلاغ الأول" style={{ width: '100%', height: '180px', borderRadius: '8px', marginBottom: '15px', objectFit: 'cover' }} />
            <a href="/images/مكتبات.jpg" download="مكتبات.jpg" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: '#4338ca', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: '500', transition: 'background-color 0.2s', width: '100%', justifyContent: 'center' }}>
              <Download size={18} />
              تحميل البلاغ الأول
            </a>
          </div>

          <div className="library-item" style={{ textAlign: 'center', backgroundColor: 'white', padding: '15px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', width: '280px' }}>
            <img src="/images/مكتبات1.jpg" alt="بلاغ L'ELITE" style={{ width: '100%', height: '180px', borderRadius: '8px', marginBottom: '15px', objectFit: 'cover' }} />
            <a href="/images/مكتبات1.jpg" download="مكتبات1.jpg" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: '#4338ca', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: '500', transition: 'background-color 0.2s', width: '100%', justifyContent: 'center' }}>
              <Download size={18} />
              تحميل بلاغ L'ELITE
            </a>
          </div>

          <div className="library-item" style={{ textAlign: 'center', backgroundColor: 'white', padding: '15px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', width: '280px' }}>
            <img src="/images/مكتبات2.jpg" alt="البلاغ الثاني" style={{ width: '100%', height: '180px', borderRadius: '8px', marginBottom: '15px', objectFit: 'cover' }} />
            <a href="/images/مكتبات2.jpg" download="مكتبات2.jpg" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: '#4338ca', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: '500', transition: 'background-color 0.2s', width: '100%', justifyContent: 'center' }}>
              <Download size={18} />
              تحميل البلاغ الثاني
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};
