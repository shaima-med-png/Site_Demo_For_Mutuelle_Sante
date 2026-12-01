export const grantsData = [
  {
    id: "natural-birth",
    title: "منحة الولادة (طبيعية)",
    category: "المنح والمساعدات",
    badge: "منحة مالية",
    description: "منحة نقدية تصرف للمنخرطين عند ولادة طفل، وتتحدد قيمتها بناءً على مدة الانخراط والترتيب الرقمي للمولود.",
    amount: "120 - 300 د ت",
    amountNote: "تختلف القيمة حسب الأقدمية في الانخراط",
    provider: "تعاونية الصحة العمومية (التضامن)",
    seniorityRules: [
      { bracket: "أقل من 5 سنوات", detail: "منحة محددة ضمن السقف الرسمي" },
      { bracket: "بين 5 و 10 سنوات", detail: "منحة محددة ضمن السقف الرسمي" },
      { bracket: "أكثر من 10 سنوات", detail: "الحد الأقصى للمنحة" }
    ],
    exactRuleNote: "يتم تحديد المبلغ المضبوط عند تقديم الملف حسب جدول الأقدمية والترتيب الرقمي للمولود (من 120 إلى 300 د ت).",
    contact: ["71 562 064", "71 564 006"],
    iconName: "Baby",
    status: "approved"
  },
  {
    id: "c-section-birth",
    title: "منحة الولادة (عملية قيصرية)",
    category: "المنح والمساعدات",
    badge: "منحة خاصة للمصحات",
    description: "منحة مالية مخصصة للمنخرطات اللواتي يخضعن لعملية ولادة قيصرية في المصحات الخاصة.",
    amount: "500 - 1000 د ت",
    amountNote: "محددة بوضوح حسب سنوات الأقدمية",
    provider: "تعاونية الصحة العمومية (التضامن)",
    seniorityRules: [
      { bracket: "أقل من 3 سنوات أقدمية", value: "غير مؤهل", status: "ineligible" },
      { bracket: "من 3 إلى 7 سنوات أقدمية", value: "500 د ت", status: "eligible" },
      { bracket: "أكثر من 7 سنوات أقدمية", value: "1000 د ت", status: "eligible" }
    ],
    exactRuleNote: "يشترط إجراء العملية في مصحة خاصة مع توفر أقدمية لا تقل عن 3 سنوات.",
    contact: ["71 562 064", "71 564 006"],
    iconName: "Stethoscope",
    status: "not_approved"
  },
  {
    id: "marriage-grant",
    title: "منحة الزواج",
    category: "المنح والمساعدات",
    badge: "منحة اجتماعية",
    description: "منحة مالية تقدم للمنخرط بمناسبة الزواج وتتطور قيمتها حسب سنوات الانخراط.",
    amount: "100 - 400 د ت",
    amountNote: "تتضاعف القيمة مع زيادة سنوات الأقدمية",
    provider: "تعاونية الصحة العمومية (التضامن)",
    seniorityRules: [
      { bracket: "أقل من 5 سنوات أقدمية", value: "100 د ت", status: "eligible" },
      { bracket: "من 5 إلى 10 سنوات أقدمية", value: "200 د ت", status: "eligible" },
      { bracket: "أكثر من 10 سنوات أقدمية", value: "400 د ت", status: "eligible" }
    ],
    exactRuleNote: "تصرف المنحة مرة واحدة بمناسبة عقد الزواج للمنخرط الفعلي.",
    contact: ["71 562 064", "71 564 006"],
    iconName: "Heart",
    status: "approved"
  },
  {
    id: "death-grant",
    title: "منحة الوفاة",
    category: "المنح والمساعدات",
    badge: "إعانة اجتماعية",
    description: "منحة مالية تصرف في حالة وفاة المنخرط أو أحد أفراد عائلته المباشرين (القرين، الأبناء، الوالدين).",
    amount: "100 - 1000 د ت",
    amountNote: "تتحدد القيمة حسب صلة القرابة وفترة أقدمية المنخرط",
    provider: "تعاونية الصحة العمومية (التضامن)",
    seniorityRules: [
      { bracket: "أكثر من 6 سنوات أقدمية", detail: "وفق جدول درجة القرابة" },
      { bracket: "أقل من 6 سنوات أقدمية", detail: "وفق جدول درجة القرابة" }
    ],
    coveredPersons: ["المنخرط نفسه", "القرين (الزوج/الزوجة)", "الأبناء", "الوالدين"],
    exactRuleNote: "المبلغ المضبوط يتحدد عند تقديم مضموم الوفاة وإثبات القرابة والأقدمية.",
    contact: ["71 562 064", "71 564 006"],
    iconName: "ShieldAlert",
    status: "not_approved"
  }
];
