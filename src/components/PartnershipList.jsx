import React from "react";
import PartnershipCard from "./PartnershipCard";

const partnerships = [
  {
    badge: "شراكة مكتبات",
    title: "مكتبات الرؤية",
    partnerName: "دار الكتب السعودية",
    discountRange: "تخفيضات من 10% إلى 25%",
    description: "تقدم المكتبة امتيازات مميزة للطلاب وأعضاء المؤسسة على مجموعات مختارة من الكتب والمواد الدراسية.",
    targetAudience: "طلاب وأعضاء المؤسسة",
    benefits: ["خصم على كتب أكاديمية", "تجهيز كتب مجانية للطلاب", "مزايا إضافية على الاشتراكات"],
    condition: "الحضور الشخصي أو عبر بطاقة المؤسسة",
    address: "الرياض، شارع الملك فهد، مبنى المكتبة",
    lat: 24.7136,
    lng: 46.6753,
    mapId: "library-vision-map",
  },
  {
    badge: "شراكة مكتبات",
    title: "مكتبات النور",
    partnerName: "مكتبة النور",
    discountRange: "تخفيضات من 15% إلى 30%",
    description: "تتيح المكتبة فرص شراء مريحة للكتب والمنتجات الرقمية مع دعم خاص للباحثين والمهتمين بالتعلم.",
    targetAudience: "الباحثون والطلاب والمعلمون",
    benefits: ["خصم على الكتب العلمية", "إمكانية الحجز عبر الإنترنت", "استقبال مجاني للكتب الجديدة"],
    condition: "تقديم بطاقة الأعضاء خلال الشراء",
    address: "جدة، شارع التحلية، المجمع الثقافي",
    lat: 21.4858,
    lng: 39.1925,
    mapId: "library-noor-map",
  },
];

export default function PartnershipList() {
  return (
    <section className="partnership-list-wrapper" dir="rtl">
      <div className="container">
        <div className="row g-4">
          {partnerships.map((item) => (
            <div className="col-12 col-md-6" key={item.mapId}>
              <PartnershipCard {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
