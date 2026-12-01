import React, { useState } from "react";
import { Calculator, CheckCircle2, XCircle, Info, Sparkles, HelpCircle } from "lucide-react";
import "./SeniorityCalculator.css";

export const SeniorityCalculator = () => {
  const [years, setYears] = useState(4);

  const parsedYears = parseFloat(years) || 0;

  // Calculation Logic strictly abiding by official Excel rules:
  
  // 1. Natural Birth: Eligible if member, Range 120-300 DT depending on bracket
  const getNaturalBirthResult = (y) => {
    let bracketLabel = "";
    if (y < 5) bracketLabel = "فئة أقل من 5 سنوات أقدمية";
    else if (y <= 10) bracketLabel = "فئة بين 5 و 10 سنوات أقدمية";
    else bracketLabel = "فئة أكثر من 10 سنوات أقدمية";

    return {
      eligible: true,
      amount: "120 - 300 د ت",
      bracket: bracketLabel,
      note: "القيم الدقيقة تتحدد بصفة رسمية حسب الأقدمية والترتيب الرقمي للمولود."
    };
  };

  // 2. C-Section Birth: <3 years = Ineligible, 3-7 = 500 DT, >7 = 1000 DT
  const getCSectionResult = (y) => {
    if (y < 3) {
      return {
        eligible: false,
        amount: "غير مؤهل",
        bracket: "أقل من 3 سنوات أقدمية",
        note: "تشترط منحة القيصرية بالمصحات الخاصة أقدمية لا تقل عن 3 سنوات."
      };
    } else if (y <= 7) {
      return {
        eligible: true,
        amount: "500 د ت",
        bracket: "من 3 إلى 7 سنوات أقدمية",
        note: "استحقاق مالي محدد لولادة قيصرية بالمصحة."
      };
    } else {
      return {
        eligible: true,
        amount: "1000 د ت",
        bracket: "أكثر من 7 سنوات أقدمية",
        note: "الحد الأقصى لمنحة العملية القيصرية."
      };
    }
  };

  // 3. Marriage Grant: <5 yrs = 100 DT, 5-10 yrs = 200 DT, >10 yrs = 400 DT
  const getMarriageResult = (y) => {
    if (y < 5) {
      return {
        eligible: true,
        amount: "100 د ت",
        bracket: "أقل من 5 سنوات أقدمية",
        note: "منحة الزواج المقررة للأقدمية دون 5 سنوات."
      };
    } else if (y <= 10) {
      return {
        eligible: true,
        amount: "200 د ت",
        bracket: "من 5 إلى 10 سنوات أقدمية",
        note: "منحة الزواج المقررة للأقدمية بين 5 و 10 سنوات."
      };
    } else {
      return {
        eligible: true,
        amount: "400 د ت",
        bracket: "أكثر من 10 سنوات أقدمية",
        note: "الحد الأقصى لمنحة الزواج للأقدمية الفائقة."
      };
    }
  };

  // 4. Death Grant: 100 - 1000 DT depending on relationship and seniority (>6 yrs / <6 yrs)
  const getDeathResult = (y) => {
    const bracketLabel = y >= 6 ? "أكثر من 6 سنوات أقدمية" : "أقل من 6 سنوات أقدمية";
    return {
      eligible: true,
      amount: "100 - 1000 د ت",
      bracket: bracketLabel,
      note: "المبلغ يعتمد على صلة القرابة (المنخرط، القرين، الأبناء، الوالدين) وفترة الأقدمية."
    };
  };

  const naturalResult = getNaturalBirthResult(parsedYears);
  const cSectionResult = getCSectionResult(parsedYears);
  const marriageResult = getMarriageResult(parsedYears);
  const deathResult = getDeathResult(parsedYears);

  return (
    <div className="calculator-container card">
      <div className="calculator-header">
        <div className="calc-icon-wrapper">
          <Calculator size={26} />
        </div>
        <div>
          <h2 className="calc-title">حاسبة الاستحقاق حسب الأقدمية</h2>
          <p className="calc-subtitle">
            أدخل عدد سنوات الانخراط لمعرفة قيمة المنح والمساعدات المستحقة وفقاً لجدول التعاونية الرسمي.
          </p>
        </div>
      </div>

      {/* Input area */}
      <div className="calc-input-box">
        <label htmlFor="seniority-input" className="input-label">
          عدد سنوات الأقدمية بالتعاونية:
        </label>
        <div className="input-wrapper">
          <input
            id="seniority-input"
            type="number"
            min="0"
            max="40"
            step="0.5"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className="seniority-number-input"
            placeholder="مثال: 5"
          />
          <span className="input-unit">سنوات انخراط</span>
        </div>
      </div>

      {/* Results Matrix */}
      <div className="calc-results-matrix">
        {/* 1. Natural Birth */}
        <div className="calc-result-card">
          <div className="result-card-header">
            <span className="result-card-name">منحة الولادة (طبيعية)</span>
            <span className="result-status-badge eligible">
              <CheckCircle2 size={14} /> مؤهل
            </span>
          </div>
          <div className="result-card-body">
            <span className="result-amount">{naturalResult.amount}</span>
            <span className="result-bracket">{naturalResult.bracket}</span>
            <p className="result-note">{naturalResult.note}</p>
          </div>
        </div>

        {/* 2. C-Section Birth */}
        <div className={`calc-result-card ${!cSectionResult.eligible ? "is-ineligible" : ""}`}>
          <div className="result-card-header">
            <span className="result-card-name">منحة الولادة (عملية قيصرية)</span>
            <span className={`result-status-badge ${cSectionResult.eligible ? "eligible" : "ineligible"}`}>
              {cSectionResult.eligible ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
              {cSectionResult.eligible ? "مؤهل" : "غير مؤهل"}
            </span>
          </div>
          <div className="result-card-body">
            <span className={`result-amount ${!cSectionResult.eligible ? "text-danger" : ""}`}>
              {cSectionResult.amount}
            </span>
            <span className="result-bracket">{cSectionResult.bracket}</span>
            <p className="result-note">{cSectionResult.note}</p>
          </div>
        </div>

        {/* 3. Marriage Grant */}
        <div className="calc-result-card">
          <div className="result-card-header">
            <span className="result-card-name">منحة الزواج</span>
            <span className="result-status-badge eligible">
              <CheckCircle2 size={14} /> مؤهل
            </span>
          </div>
          <div className="result-card-body">
            <span className="result-amount">{marriageResult.amount}</span>
            <span className="result-bracket">{marriageResult.bracket}</span>
            <p className="result-note">{marriageResult.note}</p>
          </div>
        </div>

        {/* 4. Death Grant */}
        <div className="calc-result-card">
          <div className="result-card-header">
            <span className="result-card-name">منحة الوفاة</span>
            <span className="result-status-badge eligible">
              <CheckCircle2 size={14} /> مؤهل
            </span>
          </div>
          <div className="result-card-body">
            <span className="result-amount">{deathResult.amount}</span>
            <span className="result-bracket">{deathResult.bracket}</span>
            <p className="result-note">{deathResult.note}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
