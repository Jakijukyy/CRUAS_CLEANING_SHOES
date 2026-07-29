import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif" }} className="min-h-screen bg-white text-neutral-800 flex flex-col">
      {/* Google Fonts & Custom CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        
        .hero-gradient {
          background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 40%, #1d4ed8 70%, #0284c7 100%);
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.4);
        }
        
        .btn-primary:hover {
          background: linear-gradient(135deg, #1d4ed8, #1e40af);
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(37, 99, 235, 0.5);
        }
      `}</style>

      {/* ── NAVBAR ─────────────────────────────────────────────────────────── */}
      <nav className="absolute top-0 left-0 right-0 z-50 bg-transparent py-6">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm" style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)' }}>
              CR
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-white">
                CRUAS <span style={{ color: '#60a5fa' }}>CLEANING</span>
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* ── HERO SECTION ───────────────────────────────────────────────────── */}
      <main className="hero-gradient flex-1 flex items-center relative overflow-hidden pt-20">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #60a5fa, transparent)' }} />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-15" style={{ background: 'radial-gradient(circle, #818cf8, transparent)' }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-blue-200 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Premium Shoe Care — Yogyakarta
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
            Kembalikan{' '}
            <span style={{ background: 'linear-gradient(135deg, #60a5fa, #a5f3fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Kilau
            </span>
            <br />
            Sepatu Kesayanganmu
          </h1>

          <p className="text-blue-100 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            Layanan cuci sepatu premium terpercaya. Bersih, wangi, detail, dan rapi menggunakan bahan pembersih khusus berkualitas tinggi.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/register" className="btn-primary text-white font-bold px-8 py-4 rounded-2xl text-center text-base w-full sm:w-auto">
              🚀 Mulai Sekarang — Daftar
            </Link>
            <Link to="/login" className="flex items-center justify-center gap-2 text-white font-semibold px-8 py-4 rounded-2xl border border-white/30 hover:bg-white/10 transition-all text-base w-full sm:w-auto">
              Sudah Punya Akun? Masuk
            </Link>
          </div>
        </div>
      </main>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer style={{ background: '#0f172a' }} className="text-white py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-blue-300">
          <p>© 2026 CRUAS Cleaning Shoes. All rights reserved.</p>
          <div className="flex gap-4">
            <span>📍 Yogyakarta</span>
            <span>📞 088226701629</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
