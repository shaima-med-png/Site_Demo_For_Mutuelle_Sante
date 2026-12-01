import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Pages.css";

export const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("كلمات المرور غير متطابقة (Passwords do not match)");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("تم إنشاء حسابك بنجاح! جاري تحويلك إلى صفحة الدخول");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setError(data.message || "فشل إنشاء الحساب");
      }
    } catch (err) {
      setError(err.message || "خطأ في الاتصال . حاول مرة أخرى ");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-container container">
      <div className="section-header">
        <h1 className="section-title">فضاء المنخرطين</h1>
        <p className="section-subtitle" style={{ fontSize: '17px', fontFamily: 'Cairo, sans-serif' }}>
          إنشاء حساب جديد
        </p>
      </div>

      <div className="card" style={{ maxWidth: '500px', margin: '0 auto', padding: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {error && <div style={{ color: '#dc3545', textAlign: 'center', background: '#f8d7da', padding: '0.75rem', borderRadius: '4px' }}>{error}</div>}
          {success && <div style={{ color: '#155724', textAlign: 'center', background: '#d4edda', padding: '0.75rem', borderRadius: '4px' }}>{success}</div>}
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="username" style={{ fontWeight: 'bold' }}>اسم المستخدم (Username)</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="password" style={{ fontWeight: 'bold' }}>كلمة المرور (Password)</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="confirmPassword" style={{ fontWeight: 'bold' }}>تأكيد كلمة المرور (Retype Password)</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' }}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-success" 
            disabled={isLoading}
            style={{ marginTop: '1rem', padding: '0.75rem', fontSize: '1.1rem', cursor: isLoading ? 'not-allowed' : 'pointer' }}
          >
            {isLoading ? 'جاري التحميل...' : 'تأكيد (Confirm)'}
          </button>
          
          <button 
            type="button" 
            className="btn btn-outline-secondary" 
            onClick={() => navigate('/login')}
            style={{ padding: '0.75rem', fontSize: '1.1rem', cursor: 'pointer', backgroundColor: 'transparent', color: '#6c757d', border: 'none', textDecoration: 'underline' }}
          >
            العودة لتسجيل الدخول
          </button>
        </form>
      </div>
    </div>
  );
};
