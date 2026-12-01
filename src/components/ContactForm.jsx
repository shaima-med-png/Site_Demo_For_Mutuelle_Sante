import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2, Info } from "lucide-react";
import { CooperativeService } from "../services/api";
import "./ContactForm.css";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "الرجاء إدخال الاسم الكامل";
    }

    if (!formData.email.trim()) {
      newErrors.email = "الرجاء إدخال البريد الإلكتروني";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "يرجى إدخال صيغة بريد إلكتروني صحيحة";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "الرجاء إدخال رقم الهاتف";
    } else if (!/^[0-9\s+-]{8,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "يرجى إدخال رقم هاتف صحيح (مثال: 71562064)";
    }

    if (!formData.message.trim()) {
      newErrors.message = "الرجاء كتابة تفاصيل الرسالة أو الاستفسار";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "الرجاء كتابة رسالة توضيحية لا تقل عن 10 أحرف";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setStatus(null);

    try {
      const response = await CooperativeService.submitContactMessage(formData);
      if (response.success) {
        setStatus({
          type: "success",
          message: response.message
        });
        setFormData({ fullName: "", email: "", phone: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: response.message || "حدث خطأ أثناء إرسال النموذج."
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message: "تعذر الاتصال بالخادم حالياً. يرجى المحاولة لاحقاً."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-form-wrapper card">
      <div className="form-header">
        <h2 className="form-title">إرسال استفسار أو مطلب</h2>
        <p className="form-subtitle">
          يسعدنا استقبال استفسارات وملاحظات المنخرطين. يرجى تعبئة الاستمارة وسيتم التفاعل معها وفق الآليات المتاحة.
        </p>
      </div>

      {status && (
        <div className={`status-banner ${status.type === "success" ? "banner-success" : "banner-error"} animate-fade-in`}>
          {status.type === "success" ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <span>{status.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="contact-form" noValidate>
        {/* Full Name */}
        <div className="form-group">
          <label htmlFor="fullName" className="form-label">
            الاسم الكامل <span className="req-star">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="مثال: محمد علي التونسي"
            className={`form-input ${errors.fullName ? "input-error" : ""}`}
          />
          {errors.fullName && <span className="error-text">{errors.fullName}</span>}
        </div>

        {/* Email & Phone grid */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              البريد الإلكتروني <span className="req-star">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.tn"
              className={`form-input ${errors.email ? "input-error" : ""}`}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              رقم الهاتف <span className="req-star">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="مثال: 98123456"
              className={`form-input ${errors.phone ? "input-error" : ""}`}
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>
        </div>

        {/* Message */}
        <div className="form-group">
          <label htmlFor="message" className="form-label">
            الرسالة أو الاستفسار <span className="req-star">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            placeholder="اكتب استفسارك أو طلبك بالتفصيل..."
            className={`form-input form-textarea ${errors.message ? "input-error" : ""}`}
          ></textarea>
          {errors.message && <span className="error-text">{errors.message}</span>}
        </div>

        {/* Action Button */}
        <button
          type="submit"
          className="btn btn-primary btn-submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              <span>جاري المعالجة...</span>
            </>
          ) : (
            <>
              <span>إرسال</span>
              <Send size={18} />
            </>
          )}
        </button>
     </form>
    </div>
  );
};
