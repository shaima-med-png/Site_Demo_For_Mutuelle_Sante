import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import { User, LogOut, CheckCircle, CheckCircle2, XCircle } from "lucide-react";
import "../Pages.css";
import { calculateAge } from "../../utils/dateUtils";
import { grantsData } from "../../data/grants";
import { loansData } from "../../data/loans";
import { partnersData } from "../../data/partners";
import { mainServicesList } from "../../data/services";

const getMembershipDate = (dateString) => {
  if (!dateString) return null;

  const date = new Date(`${dateString}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
};

const matchesSeniorityBracket = (bracket, years) => {
  const numbers = bracket.match(/\d+/g)?.map(Number) || [];

  if (bracket.includes("أقل من") && numbers[0] !== undefined) {
    return years < numbers[0];
  }

  if ((bracket.includes("بين") || bracket.includes("من")) && numbers.length >= 2) {
    return years >= numbers[0] && years <= numbers[1];
  }

  if (bracket.includes("أكثر من") && numbers[0] !== undefined) {
    return years > numbers[0];
  }

  return false;
};

const getGrantEligibility = (grant, years) => {
  const matchingRule = grant.seniorityRules.find((rule) =>
    matchesSeniorityBracket(rule.bracket, years)
  );

  return matchingRule?.status !== "ineligible";
};

export const Profile = () => {
  const { user, logout } = useAuth();

  // Local state for the form
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    profession: user?.work || "",
    maritalStatus: user?.maritalStatus || "",
    governorate: user?.governorate || "",
    hospital: user?.hospital || "",
    manualHospitalName: user?.manualHospitalName || "",
    membershipStartDate: user?.membershipStartDate || "",
    numberOfChildren: user?.numberOfChildren || "",
    children: user?.children || [],
    marriageDate: user?.marriageDate || "",
  });

  const [membershipYears, setMembershipYears] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [today, setToday] = useState(() => new Date());
  const [grants, setGrants] = useState(() => grantsData.map((grant) => ({ ...grant })));

  // Update membership years whenever membership start date changes
  useEffect(() => {
    const membershipDate = getMembershipDate(formData.membershipStartDate);
    if (membershipDate && membershipDate <= today) {
      setMembershipYears(calculateAge(formData.membershipStartDate));
    } else {
      setMembershipYears("");
    }
  }, [formData.membershipStartDate, today]);

  useEffect(() => {
    const refreshTimer = window.setInterval(() => setToday(new Date()), 60000);
    return () => window.clearInterval(refreshTimer);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => {
      const newData = { ...prev, [name]: value };
      
      // Reset hospital if governorate changes
      if (name === "governorate") {
        newData.hospital = "";
        newData.manualHospitalName = "";
      }
      
      if (name === "hospital" && value !== "المستشفى غير موجود") {
        newData.manualHospitalName = "";
      }

      if (name === "maritalStatus" && value !== "متزوج / متزوجة") {
        newData.numberOfChildren = "";
        newData.children = [];
      }

      if (name === "numberOfChildren") {
        const num = value === "" ? 0 : parseInt(value, 10);
        if (!isNaN(num) && num >= 0) {
          const currentChildren = [...(prev.children || [])];
          if (num > currentChildren.length) {
            for (let i = currentChildren.length; i < num; i++) {
              currentChildren.push({ name: "", dateOfBirth: "" });
            }
          } else if (num < currentChildren.length) {
            currentChildren.length = num;
          }
          newData.children = currentChildren;
        }
      }
      
      return newData;
    });
  };

  const handleChildChange = (index, field, value) => {
    setFormData(prev => {
      const newChildren = [...prev.children];
      newChildren[index] = { ...newChildren[index], [field]: value };
      return { ...prev, children: newChildren };
    });
  };

  const handleSave = () => {
    // Simulate save
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const tunisianHospitals = {
    "تونس": ["مستشفى شارل نيكول", "مستشفى الرابطة", "مستشفى الحبيب ثامر", "مستشفى البشير حمزة للأطفال", "مستشفى المنجي سليم بالمرسى", "المعهد الوطني المنجي بن حميدة لطب الأعصاب"],
    "أريانة": ["مستشفى عبد الرحمان مامي", "مستشفى محمود الماطري"],
    "بن عروس": ["مستشفى الحروق البليغة ببن عروس", "مستشفى الياسمينات"],
    "منوبة": ["مستشفى الرازي", "مستشفى القصاب"],
    "نابل": ["مستشفى محمد التلاتلي بنابل", "مستشفى الطاهر المعموري"],
    "زغوان": ["المستشفى الجهوي بزغوان"],
    "بنزرت": ["مستشفى الحبيب بوقطفة"],
    "باجة": ["المستشفى الجهوي بباجة"],
    "جندوبة": ["المستشفى الجهوي بجندوبة", "مستشفى طبرقة"],
    "الكاف": ["المستشفى الجهوي بالكاف"],
    "سليانة": ["المستشفى الجهوي بسليانة"],
    "سوسة": ["مستشفى فرحات حشاد", "مستشفى سهلول"],
    "المنستير": ["مستشفى فطومة بورقيبة"],
    "المهدية": ["مستشفى الطاهر صفر"],
    "صفاقس": ["مستشفى الحبيب بورقيبة", "مستشفى الهادي شاكر"],
    "القيروان": ["مستشفى ابن الجزار"],
    "القصرين": ["المستشفى الجهوي بالقصرين"],
    "سيدي بوزيد": ["المستشفى الجهوي بسيدي بوزيد"],
    "قابس": ["المستشفى الجهوي بقابس"],
    "مدنين": ["المستشفى الجهوي بمدنين", "مستشفى جربة الصادق المقدم"],
    "تطاوين": ["المستشفى الجهوي بتطاوين"],
    "قفصة": ["مستشفى الحسين بوزيان"],
    "توزر": ["المستشفى الجهوي بتوزر"],
    "قبلي": ["المستشفى الجهوي بقبلي"]
  };

  const formatYears = (years) => {
    if (years === 0) return 'أقل من سنة';
    if (years === 1) return 'سنة واحدة';
    if (years === 2) return 'سنتان';
    if (years >= 3 && years <= 10) return `${years} سنوات`;
    return `${years} سنة`;
  };

  // Common styling for form fields
  const fieldStyle = {
    background: '#f9f9f9',
    padding: '0.75rem',
    borderRadius: '4px',
    border: '1px solid #ddd',
    width: '100%',
    fontFamily: 'inherit',
    fontSize: '1rem',
    boxSizing: 'border-box'
  };

  const readOnlyStyle = {
    ...fieldStyle,
    background: '#f0f0f0',
    color: '#666'
  };

  const serviceById = Object.fromEntries(
    mainServicesList
      .filter((service) => ["grants", "loans", "insurance"].includes(service.id))
      .map((service) => [service.id, service])
  );

  const insurance = partnersData.find((partner) => partner.id === "assurances-takafulia");
  const serviceCards = [
    {
      ...serviceById.loans,
      id: "loans",
      status: loansData.eligibilityConditions.every((condition) => condition.met)
        ? "تستوفي الشروط المعروضة"
        : "تحتاج إلى استكمال الشروط",
      statusType: loansData.eligibilityConditions.every((condition) => condition.met)
        ? "success"
        : "error"
    },
    {
      ...serviceById.insurance,
      id: "insurance",
      status: insurance?.eligibility || "راجع شروط الخدمة",
      statusType: "neutral"
    },
    {
      ...serviceById.grants,
      id: "grants",
      status: membershipYears === "" ? "أدخل تاريخ انخراط صحيح" : "تظهر حالة كل منحة أدناه",
      statusType: "neutral"
    }
  ];

  const formatMembershipDate = (dateString) => {
    const date = getMembershipDate(dateString);
    return date ? date.toLocaleDateString("fr-FR") : "غير متوفر";
  };

  const getMarriageGrantStatus = (dateString) => {
    const date = getMembershipDate(dateString);
    if (!date) return "not_approved";

    const diffDays = Math.abs(Math.round((date.getTime() - new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()) / 86400000));
    return diffDays <= 30 ? "approved" : "not_approved";
  };

  const updateGrantStatus = (grantId, newStatus) => {
    setGrants((currentGrants) =>
      currentGrants.map((grant) =>
        grant.id === grantId ? { ...grant, status: newStatus } : grant
      )
    );
  };

  return (
    <div className="page-container container profile-page" dir="rtl">
      <div className="section-header">
        <span className="section-badge" style={{ fontSize: '19px' }}>
          فضاء المنخرطين
        </span>
        <h1 className="section-title">حسابي</h1>
      </div>

      <div className="card profile-card">
        <div className="profile-intro">
          <div className="profile-intro-icon">
             <User size={32} />
          </div>
          <div>
            <h2 style={{ margin: 0, color: '#333' , size: '19px' }}>أهلاً بك، {user?.firstName}</h2>
            <p style={{ margin: 0, color: '#666' }}>تفاصيل حسابك </p>
          </div>
        </div>

        <section className="profile-section-card profile-personal-section">
          <h3 className="profile-section-title profile-section-title-personal">
            المعلومات الشخصية
          </h3>
          <div className="profile-section-content">
            <div className="profile-form-row">
              <label style={{ color: '#555', fontWeight: 'bold',fontSize: '19px' }}>الاسم:</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                style={fieldStyle}
              />
            </div>

            <div className="profile-form-row">
              <label style={{ color: '#555', fontWeight: 'bold',fontSize: '19px' }}>اللقب:</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                style={fieldStyle}
              />
            </div>

            <div className="profile-form-row">
              <label style={{ color: '#555', fontWeight: 'bold',fontSize: '19px' }}>المهنة:</label>
              <input
                type="text"
                name="profession"
                value={formData.profession}
                onChange={handleInputChange}
                style={fieldStyle}
              />
            </div>

            <div className="profile-form-row">
              <label style={{ color: '#555', fontWeight: 'bold',fontSize: '19px' }}>الحالة المدنية:</label>
              <select
                name="maritalStatus"
                value={formData.maritalStatus}
                onChange={handleInputChange}
                style={fieldStyle}
              >
                <option value="">اختر الحالة المدنية</option>
                <option value="أعزب / عزباء">أعزب / عزباء</option>
                <option value="متزوج / متزوجة">متزوج / متزوجة</option>
                <option value="أرمل / أرملة">أرمل / أرملة</option>
                <option value="مطلق / مطلقة">مطلق / مطلقة</option>
              </select>
            </div>

            {formData.maritalStatus === "متزوج / متزوجة" && (
              <>
                <div className="profile-form-row">
                  <label style={{ color: '#555', fontWeight: 'bold', fontSize: '19px' }}>عدد الأبناء:</label>
                  <input
                    type="number"
                    name="numberOfChildren"
                    min="0"
                    value={formData.numberOfChildren}
                    onChange={handleInputChange}
                    style={fieldStyle}
                    placeholder="أدخل عدد الأبناء"
                  />
                </div>

                {formData.children && formData.children.length > 0 && (
                  <div className="profile-children-card">
                    {formData.children.map((child, index) => (
                      <div key={index} className="profile-child-row">
                        <h4 style={{ margin: '0 0 1rem 0', color: '#444' }}>الطفل {index + 1}</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          <div className="profile-form-row profile-child-form-row">
                            <label style={{ color: '#666', fontSize: '19px' }}>اسم الطفل:</label>
                            <input
                              type="text"
                              value={child.name}
                              onChange={(e) => handleChildChange(index, 'name', e.target.value)}
                              style={fieldStyle}
                              placeholder="اسم الطفل"
                            />
                          </div>
                          <div className="profile-form-row profile-child-form-row">
                            <label style={{ color: '#666', fontSize: '19px' }}>تاريخ الميلاد:</label>
                            <input
                              type="date"
                              value={child.dateOfBirth}
                              onChange={(e) => handleChildChange(index, 'dateOfBirth', e.target.value)}
                              style={fieldStyle}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            <div className="profile-form-row">
              <label style={{ color: '#555', fontWeight: 'bold', fontSize: '19px' }}>الولاية:</label>
              <select
                name="governorate"
                value={formData.governorate}
                onChange={handleInputChange}
                style={fieldStyle}
              >
                <option value="">اختر الولاية</option>
                {Object.keys(tunisianHospitals).map(gov => (
                  <option key={gov} value={gov}>{gov}</option>
                ))}
              </select>
            </div>

            <div className="profile-form-row">
              <label style={{ color: '#555', fontWeight: 'bold', fontSize: '19px' }}>المستشفى:</label>
              <select
                name="hospital"
                value={formData.hospital}
                onChange={handleInputChange}
                style={fieldStyle}
                disabled={!formData.governorate}
              >
                <option value="">اختر المستشفى</option>
                {formData.governorate && tunisianHospitals[formData.governorate].map(h => (
                  <option key={h} value={h}>{h}</option>
                ))}
                {formData.governorate && <option value="المستشفى غير موجود">المستشفى غير موجود</option>}
              </select>
            </div>

            {formData.hospital === "المستشفى غير موجود" && (
              <div className="profile-form-row">
                <label style={{ color: '#555', fontWeight: 'bold', fontSize: '19px' }}>اسم المستشفى:</label>
                <input
                  type="text"
                  name="manualHospitalName"
                  value={formData.manualHospitalName}
                  onChange={handleInputChange}
                  style={fieldStyle}
                  placeholder="أدخل اسم المستشفى"
                />
              </div>
            )}
          </div>
        </section>

        <section className="profile-section-card profile-membership-section">
          <h3 className="profile-section-title profile-section-title-membership">
            معلومات الانخراط
          </h3>
          <div className="profile-section-content">
            <div className="profile-form-row">
              <label style={{ color: '#555', fontWeight: 'bold' }}>تاريخ بداية الانخراط:</label>
              <input
                type="date"
                name="membershipStartDate"
                value={formData.membershipStartDate}
                onChange={handleInputChange}
                style={fieldStyle}
              />
            </div>

            <div className="profile-form-row">
              <strong style={{ color: '#555' }}>سنوات الانخراط:</strong>
              <div style={readOnlyStyle}>
                {membershipYears !== "" ? formatYears(membershipYears) : 'يتم حسابه تلقائياً'}
              </div>
            </div>

            <div className="profile-form-row profile-death-field">
              <label style={{ color: '#555', fontWeight: 'bold' }}>هل لديك شخص متوفي؟</label>
              <div className="profile-death-actions">
                <button
                  type="button"
                  className={`profile-death-choice ${grants.find((grant) => grant.id === "death-grant")?.status === "approved" ? "active" : ""}`}
                  onClick={() => updateGrantStatus("death-grant", "approved")}
                >
                  نعم
                </button>
                <button
                  type="button"
                  className={`profile-death-choice ${grants.find((grant) => grant.id === "death-grant")?.status === "not_approved" ? "active" : ""}`}
                  onClick={() => updateGrantStatus("death-grant", "not_approved")}
                >
                  لا
                </button>
              </div>
            </div>

            <div className="profile-form-row profile-marriage-field">
              <label style={{ color: '#555', fontWeight: 'bold' }}>هل تاريخ زواجك قريب؟</label>
              <div className="profile-marriage-control">
                <input
                  type="date"
                  name="marriageDate"
                  value={formData.marriageDate}
                  onChange={handleInputChange}
                  style={fieldStyle}
                />
                <span className={`profile-marriage-status ${getMarriageGrantStatus(formData.marriageDate) === "approved" ? "profile-marriage-status-approved" : "profile-marriage-status-not-approved"}`}>
                  {getMarriageGrantStatus(formData.marriageDate) === "approved" ? "قريب" : "بعيد"}
                </span>
              </div>
            </div>

            <div className="profile-membership-summary">
              <h4>ملخص الانخراط</h4>
              <div className="profile-summary-card">
                <div className="profile-summary-row">
                  <span className="profile-summary-label">تاريخ الانخراط:</span>
                  <span className="profile-summary-value">{formatMembershipDate(formData.membershipStartDate)}</span>
                </div>
                <div className="profile-summary-row">
                  <span className="profile-summary-label">عدد سنوات الانخراط:</span>
                  <span className="profile-summary-value">{membershipYears === "" ? "غير متوفر" : formatYears(membershipYears)}</span>
                </div>
              </div>
            </div>

            <div className="profile-services-due">
              <h4>الخدمات المستحقة</h4>
              <div className="profile-service-card-grid">
                {serviceCards.map((service) => (
                  <div key={service.id} className="profile-service-card">
                    <h5 className="profile-service-title">{service.title}</h5>
                    <div className="profile-service-card-body">
                      {service.id === "grants" ? (
                        <div className="profile-grants-list">
                          {grants.map((grant) => {
                            const hasValidMembershipYears = membershipYears !== "";
                            const eligible = hasValidMembershipYears && getGrantEligibility(grant, membershipYears);
                            const status = grant.id === "marriage-grant"
                              ? getMarriageGrantStatus(formData.marriageDate)
                              : grant.status || (hasValidMembershipYears ? (eligible ? "approved" : "not_approved") : "not_available");

                            return (
                              <div key={grant.id} className={`profile-grant-box profile-grant-box-${status}`}>
                                <div className="profile-grant-title-row">
                                  <span className="profile-grant-title">{grant.title}</span>
                                  <span className={`profile-grant-status profile-grant-status-${status}`}> 
                                    {status === "approved" ? "مقبول" : status === "not_approved" ? "غير مقبول" : "غير متاح"}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <span className={service.statusType === 'success' ? 'profile-status-ok' : service.statusType === 'error' ? 'profile-status-bad' : 'profile-status-muted'}>
                          {service.status}
                        </span>
                      )}
                    </div>
                    <Link to={service.route} className="profile-link-details">
                      التفاصيل ←
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="profile-submit-row">
            <button
              onClick={handleSave}
              className="profile-save-button"
              onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#218838'; }}
              onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#28a745'; }}
            >
              حفظ التعديلات
            </button>
            {saveSuccess && (
              <span className="profile-save-success">
                <CheckCircle size={18} /> تم الحفظ بنجاح
              </span>
            )}
          </div>
        </section>

        <div className="profile-logout">
          <button
            onClick={logout}
            className="profile-logout-button"
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#dc3545'; e.currentTarget.style.color = '#fff'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#dc3545'; }}
          >
            <LogOut size={18} />
            تسجيل الخروج
          </button>
        </div>
      </div>
    </div>
  );
};
