import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password.length < 8) {
      setMessage({ text: '❌ Password minimal 8 karakter.', type: 'error' });
      return;
    }
    setIsLoading(true);
    setMessage({ text: '', type: '' });

    try {
      await axios.post('http://127.0.0.1:8000/api/register', formData);
      setMessage({ text: '✅ Pendaftaran berhasil! Mengarahkan ke halaman login...', type: 'success' });
      setTimeout(() => navigate('/login'), 2000);
    } catch (error) {
      setMessage({
        text: '❌ Pendaftaran gagal. Email mungkin sudah digunakan atau terjadi kesalahan server.',
        type: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", minHeight: '100vh', display: 'flex' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        
        .register-input {
          width: 100%;
          padding: 14px 16px;
          border: 2px solid #e2e8f0;
          border-radius: 14px;
          font-size: 15px;
          transition: all 0.3s ease;
          background: #f8fafc;
          outline: none;
          color: #1e293b;
        }
        
        .register-input:focus {
          border-color: #2563eb;
          background: #fff;
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
        }
        
        .register-btn {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: white;
          width: 100%;
          padding: 16px;
          border-radius: 14px;
          font-weight: 800;
          font-size: 16px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.35);
          letter-spacing: 0.5px;
        }
        
        .register-btn:hover {
          background: linear-gradient(135deg, #1d4ed8, #1e40af);
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(37, 99, 235, 0.45);
        }
        
        .register-btn:disabled {
          opacity: 0.7;
          transform: none;
          cursor: not-allowed;
        }
        
        .float {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        
        .fade-in {
          animation: fadeIn 0.5s ease forwards;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes spin { to { transform: rotate(360deg); } }
        
        .strength-bar {
          height: 4px;
          border-radius: 2px;
          transition: width 0.3s ease, background-color 0.3s ease;
        }
      `}</style>

      {/* Left Panel - Branding */}
      <div
        className="hidden lg:flex flex-col justify-between w-[45%] p-12 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #064e3b 0%, #065f46 40%, #047857 80%, #10b981 100%)' }}
      >
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '320px', height: '320px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ position: 'absolute', bottom: '-100px', left: '-60px', width: '280px', height: '280px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />

        <div className="relative z-10">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '64px', textDecoration: 'none', color: 'white' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '14px' }}>
              CR
            </div>
            <span style={{ fontSize: '20px', fontWeight: 900 }}>CRUAS <span style={{ color: '#6ee7b7' }}>CLEANING</span></span>
          </Link>

          <div className="float">
            <div style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '24px', padding: '32px', marginBottom: '24px' }}>
              <span style={{ fontSize: '48px' }}>🎉</span>
              <h2 style={{ fontSize: '28px', fontWeight: 900, marginTop: '16px', lineHeight: 1.3 }}>Bergabung Sekarang!</h2>
              <p style={{ color: '#a7f3d0', marginTop: '8px', lineHeight: 1.6 }}>Buat akun gratis dan nikmati layanan cuci sepatu premium langsung dari genggaman tangan Anda.</p>
            </div>
          </div>

          <div className="space-y-3 mt-6">
            {[
              '🚀 Daftar 100% Gratis',
              '📱 Pemesanan Online Mudah',
              '🔔 Notifikasi Status Real-time',
              '⭐ Layanan Premium Terpercaya',
            ].map((item, i) => (
              <p key={i} style={{ color: '#a7f3d0', fontSize: '14px', fontWeight: 500 }}>{item}</p>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p style={{ color: '#6ee7b7', fontSize: '13px' }}>
            © 2026 CRUAS Cleaning Shoes. Premium Shoe Care Yogyakarta.
          </p>
        </div>
      </div>

      {/* Right Panel - Register Form */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#f8fafc', padding: '32px', overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: '420px' }} className="fade-in">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8 text-center">
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, #1e3a8a, #2563eb)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 900, fontSize: '13px' }}>CR</div>
              <span style={{ fontSize: '18px', fontWeight: 900, color: '#0f172a' }}>CRUAS <span style={{ color: '#2563eb' }}>CLEANING</span></span>
            </Link>
          </div>

          {/* Header */}
          <div style={{ marginBottom: '32px' }}>
            <h1 style={{ fontSize: '32px', fontWeight: 900, color: '#0f172a', marginBottom: '8px' }}>Buat Akun Baru</h1>
            <p style={{ color: '#64748b', fontSize: '15px' }}>
              Sudah punya akun?{' '}
              <Link to="/login" style={{ color: '#2563eb', fontWeight: 700, textDecoration: 'none' }}>Masuk di sini</Link>
            </p>
          </div>

          {/* Message */}
          {message.text && (
            <div style={{
              padding: '14px 16px',
              borderRadius: '12px',
              marginBottom: '20px',
              fontSize: '14px',
              fontWeight: 600,
              background: message.type === 'success' ? '#f0fdf4' : '#fef2f2',
              color: message.type === 'success' ? '#16a34a' : '#dc2626',
              border: `1px solid ${message.type === 'success' ? '#bbf7d0' : '#fecaca'}`,
            }}>
              {message.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#374151', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Nama Lengkap
              </label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>👤</span>
                <input
                  id="register-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="register-input"
                  style={{ paddingLeft: '44px' }}
                  placeholder="Masukkan nama lengkap Anda"
                />
              </div>
            </div>

            {/* Email */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#374151', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Alamat Email
              </label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>📧</span>
                <input
                  id="register-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="register-input"
                  style={{ paddingLeft: '44px' }}
                  placeholder="contoh@email.com"
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: '8px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#374151', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px' }}>🔒</span>
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength="8"
                  className="register-input"
                  style={{ paddingLeft: '44px', paddingRight: '44px' }}
                  placeholder="Minimal 8 karakter"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Password strength */}
            {formData.password.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', gap: '4px', marginTop: '8px' }}>
                  {[1, 2, 3].map((level) => (
                    <div
                      key={level}
                      className="strength-bar"
                      style={{
                        flex: 1,
                        background: formData.password.length >= level * 4
                          ? level === 1 ? '#f87171' : level === 2 ? '#fb923c' : '#34d399'
                          : '#e2e8f0',
                        width: formData.password.length >= level * 4 ? '100%' : '0%',
                      }}
                    />
                  ))}
                </div>
                <p style={{ fontSize: '12px', marginTop: '4px', color: formData.password.length < 4 ? '#f87171' : formData.password.length < 8 ? '#fb923c' : '#16a34a', fontWeight: 600 }}>
                  {formData.password.length < 4 ? 'Terlalu Pendek' : formData.password.length < 8 ? 'Hampir Cukup' : '✓ Password Kuat'}
                </p>
              </div>
            )}
            {formData.password.length === 0 && <div style={{ marginBottom: '24px' }} />}

            {/* Submit */}
            <button
              id="register-submit"
              type="submit"
              disabled={isLoading}
              className="register-btn"
            >
              {isLoading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <span style={{ display: 'inline-block', width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                  Mendaftarkan Akun...
                </span>
              ) : '🚀 BUAT AKUN GRATIS'}
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '24px 0' }}>
            <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
            <span style={{ color: '#94a3b8', fontSize: '13px', fontWeight: 500 }}>atau</span>
            <div style={{ flex: 1, height: '1px', background: '#e2e8f0' }} />
          </div>

          {/* Back to home */}
          <Link
            to="/"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#64748b', fontSize: '14px', fontWeight: 600, textDecoration: 'none', padding: '12px', borderRadius: '12px', border: '1px solid #e2e8f0', background: 'white', transition: 'all 0.2s ease' }}
          >
            ← Kembali ke Homepage
          </Link>

          <p style={{ textAlign: 'center', fontSize: '12px', color: '#94a3b8', marginTop: '20px', lineHeight: 1.6 }}>
            Dengan mendaftar, Anda menyetujui Syarat & Ketentuan layanan Cruas Cleaning Shoes.
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;