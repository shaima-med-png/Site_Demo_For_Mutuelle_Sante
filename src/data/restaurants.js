export const restaurantBenefitsInfo = {
  title: "خدمات المطاعم المتعاقدة",
  category: "المطاعم",
  badge: "امتيازات وتخفيضات",
  description: "وجبات بأسعار مخفضة وتفضيلية للمنخرطين في مجموعة من المطاعم المتعاقد معها في عدة مناطق.",
  price: "20 - 25 د ت للوجبة",
  eligibility: "الاستظهار ببطاقة الانخراط الخاصة بالتعاونية عند الطلب.",
  provider: "شبكة المطاعم المتعاقدة مع تعاونية الصحة العمومية (التضامن)",
  contact: ["71 562 064", "71 564 006"],
  
  // Available cities/branches as listed in official Excel
  availableBranches: [
    "باردو",
    "غار الملح",
    "أريانة",
    "حلق الواد",
    "قرطاج"
  ],

  // Exact list of contracted restaurants from Excel
  restaurants: [
    {
      id: "bon-gout",
      name: "BON GOUT",
      cuisine: "أطباق تونسية متنوعة",
      offer: "وجبة كاملة بسعر تفضيلي (20 - 25 د ت)",
      requirement: "إبراز بطاقة الانخراط",
      location: "باردو",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=36.8103189,10.137626&query_place_id=ChIJO_raTKUz_RIRXqlLZPj738k"
    },
    {
      id: "le-petit-marin",
      name: "LE PETIT MARIN",
      cuisine: "مأكولات بحرية وأسماك طازجة",
      offer: "وجبة كاملة بسعر تفضيلي (20 - 25 د ت)",
      requirement: "إبراز بطاقة الانخراط",
      location: "أريانة",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=36.4371951,10.6914612&query_place_id=ChIJ8zl_OQCfAhMRu4EwST1ObAY"
    },
    {
      id: "chez-mohsen",
      name: "CHEZ MOHSEN",
      cuisine: "أطباق تقليدية مشوية و  لذيذة ",
      offer: "وجبة كاملة بسعر تفضيلي (20 - 25 د ت)",
      requirement: "إبراز بطاقة الانخراط",
      location: "حلق الواد",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=36.818965,10.3074373&query_place_id=ChIJG0w5Ax1L_RIRVGgByu0BGaI"
    },
    {
      id: "cercina",
      name: "CERCINA",
      cuisine: "مأكولات بحرية",
      offer: "وجبة كاملة بسعر تفضيلي (20 - 25 د ت)",
      requirement: "إبراز بطاقة الانخراط",
      location: "قرطاج",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=34.7288698,10.7601285&query_place_id=ChIJWypr0SgtABMRB1ax-Y9K0go"
    },
    {
      id: "le-chalet",
      name: "LE CHALET",
      cuisine: "وجبات ومأكولات خفيفة ممتازة",
      offer: "وجبة كاملة بسعر تفضيلي (20 - 25 د ت)",
      requirement: "إبراز بطاقة الانخراط",
      location: "حلق الواد",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=36.8199828,10.3084332&query_place_id=ChIJw4GZUBxL_RIRLpYBSqVG9Go"
    },
    {
      id: "la-boussole",
      name: "LA BOUSSOLE",
      cuisine: "أطباق شرقية وتونسية متكاملة",
      offer: "وجبة كاملة بسعر تفضيلي (20 - 25 د ت)",
      requirement: "إبراز بطاقة الانخراط",
      location: "غار الملح",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=37.1707092,10.201601&query_place_id=ChIJa1PFNLjB4hIRdtkKCHm_kZE"
    },
  ]
};
