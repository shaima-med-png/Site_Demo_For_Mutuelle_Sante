import React, { useState } from "react";
import { mainServicesList, categoriesList } from "../data/services";
import { ServiceCard } from "../components/ServiceCard";
import { SearchBar } from "../components/SearchBar";
import { FilterDropdown } from "../components/FilterDropdown";
import { Accordion } from "../components/Accordion";
import { ShieldCheck, Info } from "lucide-react";
import "./Pages.css";

export const Services = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");

  const filteredServices = mainServicesList.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (service.provider && service.provider.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory =
      selectedCategory === "الكل" || service.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page-container container">
      <div className="section-header">
        <span className="section-badge">دليل الخدمات</span>
        <h1 className="section-title">الخدمات والامتيازات المتاحة</h1>
        <p className="section-subtitle">
          عرض شامل لكافة الخدمات والمنح والاتفاقيات المتاحة للمنخرطين في تعاونية الصحة العمومية التضامن.
        </p>
      </div>

      {/* Control Bar: Search & Category Filter */}
      <div className="services-filter-bar">
        <div className="filter-item flex-2">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="ابحث عن خدمة، منحة، شريك، أو رقم اتصال..."
          />
        </div>
        <div className="filter-item flex-1">
          <FilterDropdown
            options={categoriesList.map(c => c.label)}
            selected={selectedCategory}
            onChange={setSelectedCategory}
            label="التصنيف"
          />
        </div>
      </div>

      {/* Services List / Grid */}
      {filteredServices.length > 0 ? (
        <div className="grid-2" style={{ marginTop: "2rem" }}>
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <div className="empty-state-box">
          <Info size={32} />
          <h3>لم يتم العثور على نتائج</h3>
          <p>يرجى التأكد من تغيير كلمات البحث أو إعادة ضبط تصنيف الفلترة.</p>
          <button
            className="btn btn-secondary"
            onClick={() => { setSearchTerm(""); setSelectedCategory("الكل"); }}
          >
            إعادة ضبط البحث
          </button>
        </div>
      )}

      {/* FAQ Accordion Section for Members */}
      <div className="services-faq-section">
        <h2 className="faq-title">أسئلة وإرشادات تهم المنخرطين</h2>
        
        <Accordion title="كيف يمكنني الانتفاع بالمنح المالية (الولادة، الزواج، الوفاة)؟">
          يتوجب إيداع ملف كامل بمقر التعاونية يحتوي على بطاقة الانخراط، كشف حساب بانكي أو بريدي، إضافة إلى الوثائق الرسمية المعنية (مضمون ولادة، عقد زواج، مضمون وفاة) مع مراعاة الأقدمية المحددة في الجدول الرسمي.
        </Accordion>

        <Accordion title="ما هي شروط للحصول على السلفة الاجتماعية؟">
          تشترط التعاونية أن يكون الأجر الصافي للمنخرط أكثر من 700 د ت، وعدم وجود سلفة سابقة قيد التسديد لدى التعاونية، وتتراوح قيمة السلفة بين 1000 و2000 د ت للحالات الطارئة.
        </Accordion>

        <Accordion title="كيف يمكن الاستفادة من الخصم المباشر في تأمين السيارات؟">
          يتم الاستظهار بشهادة خصم صادرة لفائدة التعاونية والاتصال بمقر شركة تأمينات التكافلية (15 نهج النفوس، تونس).
        </Accordion>

        <Accordion title="كيف أتحصل على تخفيضات المطاعم وتقي أكاديمي؟">
          يكفي الاستظهار ببطاقة الانخراط الخاصة بالتعاونية لإثبات صفة المنخرط للحصول على الأسعار التفضيلية مباشرة لدى الجهة الموفرة.
        </Accordion>
      </div>
    </div>
  );
};
