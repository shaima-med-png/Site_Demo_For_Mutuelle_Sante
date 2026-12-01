import { grantsData } from "./grants.js";
import { loansData } from "./loans.js";
import { partnersData } from "./partners.js";
import { restaurantBenefitsInfo } from "./restaurants.js";

export const allServices = [
  ...grantsData.map(grant => ({
    ...grant,
    type: "grant",
    route: "/grants"
  })),
  {
    id: loansData.id,
    title: loansData.title,
    category: loansData.category,
    badge: loansData.badge,
    description: loansData.description,
    amount: loansData.amount,
    provider: loansData.provider,
    contact: loansData.contact,
    type: "loan",
    route: "/loans",
    iconName: "Banknote"
  },
  ...partnersData.map(partner => ({
    id: partner.id,
    title: partner.title,
    category: partner.category,
    badge: partner.badge,
    description: partner.description,
    amount: partner.value,
    provider: partner.partnerName,
    contact: partner.contact,
    type: partner.id === "assurances-takafulia" ? "insurance" : "partnership",
    route: partner.id === "assurances-takafulia" ? "/insurance" : "/partnerships",
    iconName: partner.iconName
  })),
  {
    id: "restaurants-benefit",
    title: restaurantBenefitsInfo.title,
    category: restaurantBenefitsInfo.category,
    badge: restaurantBenefitsInfo.badge,
    description: restaurantBenefitsInfo.description,
    amount: restaurantBenefitsInfo.price,
    provider: restaurantBenefitsInfo.provider,
    contact: restaurantBenefitsInfo.contact,
    type: "restaurant",
    route: "/restaurants",
    iconName: "Utensils"
  }
];

export const categoriesList = [
  { key: "all", label: "الكل" },
  { key: "المنح والمساعدات", label: "المنح والمساعدات" },
  { key: "السلفة", label: "السلفة الاجتماعية" },
  { key: "التأمين", label: "التأمين" },
  { key: "الشراكات التعليمية", label: "الشراكات التعليمية" },
  { key: "المطاعم", label: "المطاعم المتعاقدة" }
];

export const mainServicesList = [
  {
    id: "grants",
    title: "المنح والمساعدات",
    category: "المنح والمساعدات",
    badge: "منح مالية",
    description: "اكتشف المنح المالية وشروط الانتفاع بها عند الولادة والزواج والوفاة.",
    route: "/grants",
    provider: "تعاونية الصحة العمومية (التضامن)",
    exactRuleNote: "يرجى زيارة صفحة الخدمة لمعرفة التفاصيل الكاملة وشروط الاستحقاق."
  },
  {
    id: "loans",
    title: "السلفة الاجتماعية",
    category: "السلفة الاجتماعية",
    badge: "تمويل ميسر",
    description: "تعرف على شروط الانتفاع بالسلفة الاجتماعية الطارئة التي تصل إلى 2000 د ت.",
    route: "/loans",
    provider: "تعاونية الصحة العمومية (التضامن)",
    exactRuleNote: "يرجى زيارة صفحة الخدمة لمعرفة التفاصيل الكاملة والوثائق المطلوبة."
  },
  {
    id: "insurance",
    title: "التأمين على السيارات",
    category: "التأمين",
    badge: "عقد تأمين تفضيلي",
    description: "استفد من عروض التأمين بأسعار تفضيلية ونظام الخصم المباشر.",
    route: "/insurance",
    provider: "تأمينات التكافلية (Assurances At-Takafulia)",
    exactRuleNote: "يرجى زيارة صفحة الخدمة لمعرفة التفاصيل الكاملة ونظام الخصم."
  },
  {
    id: "partnerships",
    title: "الشراكات التعليمية",
    category: "الشراكات التعليمية",
    badge: "شراكة تعليمية",
    description: "اكتشف تخفيضات تقي أكاديمي الموجهة لأبناء المنخرطين.",
    route: "/partnerships",
    provider: "تقي أكاديمي (Taki Academy)",
    exactRuleNote: "يرجى زيارة صفحة الخدمة لمعرفة التفاصيل الكاملة عن الشراكة."
  },
  {
    id: "restaurants",
    title: "خدمات المطاعم",
    category: "المطاعم المتعاقدة",
    badge: "امتيازات وتخفيضات",
    description: "اكتشف المطاعم المتعاقدة والأسعار التفضيلية (20 - 25 د ت للوجبة).",
    route: "/restaurants",
    provider: "شبكة المطاعم المتعاقدة",
    exactRuleNote: "يرجى زيارة صفحة الخدمة لمعرفة قائمة المطاعم الكاملة."
  }
];
