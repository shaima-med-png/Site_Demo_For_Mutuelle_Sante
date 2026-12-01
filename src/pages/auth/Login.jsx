import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../Pages.css";

export const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(username, password);
      navigate('/espace-adherent/profile');
    } catch (err) {
      setError(err.message || "فشل تسجيل الدخول. يرجى التحقق من اسم المستخدم وكلمة المرور.");
    }
  };

  return (
    <div className="page-container container">
      <div className="section-header">
        <h1 className="section-title">فضاء المنخرطين</h1>
        <p className="section-subtitle" style={{ fontSize: '17px', fontFamily: 'Cairo, sans-serif' }}>
          تسجيل الدخول إلى حسابك
        </p>
      </div>

      <div className="card" style={{ maxWidth: '500px', margin: '0 auto', padding: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {error && <div style={{ color: '#dc3545', textAlign: 'center', background: '#f8d7da', padding: '0.75rem', borderRadius: '4px' }}>{error}</div>}
          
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
            <label htmlFor="password" style={{ fontWeight: 'bold' }}>كلمة المرور</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' }}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={isLoading}
            style={{ marginTop: '1rem', padding: '0.75rem', fontSize: '1.1rem', cursor: isLoading ? 'not-allowed' : 'pointer' }}
          >
            {isLoading ? 'جاري التحميل...' : 'دخول'}
          </button>
          <button 
            type="button" 
            className="btn btn-outline-secondary" 
            onClick={() => navigate('/register')}
            style={{ padding: '0.75rem', fontSize: '1.1rem', cursor: 'pointer', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px' }}
          >
            إنشاء حساب جديد
          </button>
        </form>
      </div>
    </div>
  );
};
