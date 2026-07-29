import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

// ─── Animated Counter Hook ────────────────────────────────────────────────────
function useCounter(end, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, start]);
  return count;
}

// ─── Intersection Observer Hook ───────────────────────────────────────────────
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── Fallback Data ────────────────────────────────────────────────────────────
const fallbackServices = [
  { id: 1, name: 'Fast Clean', price: 20000, description: 'Pembersihan kilat bagian luar sepatu. Cocok untuk perawatan harian.', icon: '⚡', color: 'from-blue-500 to-cyan-400' },
  { id: 2, name: 'Deep Clean', price: 30000, description: 'Pembersihan menyeluruh luar dan dalam hingga noda membandel hilang.', icon: '🧼', color: 'from-indigo-500 to-blue-500' },
  { id: 3, name: 'Kids Shoes', price: 15000, description: 'Perawatan khusus untuk sepatu anak dengan bahan yang aman dan lembut.', icon: '👟', color: 'from-sky-400 to-blue-400' },
  { id: 4, name: 'Express', price: 35000, description: 'Layanan cuci super cepat bagi Anda yang membutuhkan sepatu siap pakai.', icon: '🚀', color: 'from-blue-600 to-indigo-600' },
];

const testimonials = [
  { name: 'Budi S.', role: 'Pelanggan Setia', avatar: 'BS', quote: 'Sepatu basket saya yang tadinya menguning parah kembali bersih cling seperti baru beli. Top banget Unyellowing-nya!', stars: 5 },
  { name: 'Rian A.', role: 'Mahasiswa UGM', avatar: 'RA', quote: 'Fast clean-nya beneran cepat dan bersih banget, pas buat yang mau buru-buru pergi nongkrong.', stars: 5 },
  { name: 'Amalia H.', role: 'Content Creator', avatar: 'AH', quote: 'Suka banget sama wangi parfum sepatunya, tahan lama dan pengerjaannya detail sampai ke sela-sela tali.', stars: 5 },
  { name: 'Dimas P.', role: 'Karyawan Swasta', avatar: 'DP', quote: 'Layanan pick-up-nya sangat membantu, tinggal duduk dan sepatu sudah bersih terkirim balik.', stars: 5 },
];

function StatusBadge({ status }) {
  const config = {
    Pending: { bg: '#fffbeb', color: '#d97706', border: '#fde68a', label: '⏳ Pending' },
    Proses: { bg: '#eff6ff', color: '#2563eb', border: '#bfdbfe', label: '🔄 Proses' },
    Selesai: { bg: '#f0fdf4', color: '#16a34a', border: '#bbf7d0', label: '✅ Selesai' },
  };
  const c = config[status] || config.Pending;
  return (
    <span style={{ background: c.bg, color: c.color, border: `1px solid ${c.border}`, fontSize: '11px', fontWeight: 700, padding: '4px 10px', borderRadius: '20px', whiteSpace: 'nowrap' }}>
      {c.label}
    </span>
  );
}

function OrderPage() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const [user, setUser] = useState(null);
  const [services, setServices] = useState([]);
  const [orders, setOrders] = useState([]);
  const [galleryItems, setGalleryItems] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });
  
  const [formData, setFormData] = useState({
    serviceName: '',
    quantity: 1,
    pickupMethod: 'Ambil Sendiri',
    customerName: '',
    phone: '',
    address: '',
    notes: '',
  });

  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewMsg, setReviewMsg] = useState({ text: '', type: '' });

  // Scroll listener
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fetch data
  useEffect(() => {
    const token = localStorage.getItem('auth_token') || localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }

    const fetchData = async () => {
      try {
        const [userRes, ordersRes, servicesRes, galleryRes, reviewsRes] = await Promise.all([
          api.get('/user'),
          api.get('/orders'),
          api.get('/services'),
          api.get('/gallery').catch(() => ({ data: [] })),
          api.get('/reviews').catch(() => ({ data: [] }))
        ]);
        
        setUser(userRes.data);
        setOrders(ordersRes.data || []);
        setGalleryItems(galleryRes.data || []);
        setReviews(reviewsRes.data || []);
        
        const serviceList = servicesRes.data?.length ? servicesRes.data : fallbackServices;
        const mappedServices = serviceList.map((s, i) => ({
          ...s,
          icon: fallbackServices[i % 4]?.icon || '✨',
          color: fallbackServices[i % 4]?.color || 'from-blue-500 to-cyan-400'
        }));
        setServices(mappedServices);
        
        if (mappedServices.length) {
          setFormData(prev => ({ ...prev, serviceName: mappedServices[0].name, customerName: userRes.data.name }));
        }
      } catch {
        localStorage.clear();
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const selectedService = services.find(s => s.name === formData.serviceName) || services[0] || fallbackServices[0];
  const totalPrice = Number(selectedService?.price || 0) * Number(formData.quantity || 1);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });
    try {
      const res = await api.post('/orders', {
        service_name: formData.serviceName || selectedService?.name,
        quantity: Number(formData.quantity || 1),
        pickup_method: formData.pickupMethod,
        total_price: totalPrice,
        customer_name: formData.customerName || user?.name || 'Pelanggan',
        phone: formData.phone || '-',
        address: formData.address || '-',
        notes: formData.notes || '-',
      });
      setMessage({ type: 'success', text: '✅ Pesanan berhasil dibuat!' });
      const refreshed = await api.get('/orders');
      setOrders(refreshed.data || []);
      setFormData(prev => ({ ...prev, quantity: 1, pickupMethod: 'Ambil Sendiri', notes: '' }));
      
      // Scroll to history
      document.getElementById('riwayat').scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
      setMessage({ type: 'error', text: '❌ Gagal membuat pesanan. Silakan coba lagi.' });
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewMsg({ text: '', type: '' });
    try {
      await api.post('/reviews', {
        name: user?.name || 'Pelanggan',
        comment: reviewForm.comment,
        rating: reviewForm.rating,
      });
      setReviewMsg({ type: 'success', text: 'Ulasan terkirim dan menunggu persetujuan admin!' });
      setReviewForm({ rating: 5, comment: '' });
    } catch (error) {
      setReviewMsg({ type: 'error', text: 'Gagal mengirim ulasan.' });
    }
  };

  const navLinks = ['layanan', 'pesan', 'riwayat', 'galeri', 'ulasan', 'lokasi'];

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4" />
        <p className="text-blue-600 font-bold">Memuat Dashboard...</p>
      </div>
    );
  }

  const displayedReviews = reviews.filter(r => r.approved);

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif" }} className="min-h-screen bg-gray-50 text-neutral-800 overflow-x-hidden">
      {/* ── STYLES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        html { scroll-behavior: smooth; }
        .hero-gradient { background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 40%, #1d4ed8 70%, #0284c7 100%); }
        .glass-card { background: rgba(255, 255, 255, 0.08); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.15); }
        .service-card { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .service-card:hover { transform: translateY(-8px); box-shadow: 0 25px 50px rgba(29, 78, 216, 0.15); }
        .btn-primary { background: linear-gradient(135deg, #2563eb, #1d4ed8); transition: all 0.3s ease; box-shadow: 0 8px 25px rgba(37, 99, 235, 0.4); }
        .btn-primary:hover { background: linear-gradient(135deg, #1d4ed8, #1e40af); transform: translateY(-2px); box-shadow: 0 12px 35px rgba(37, 99, 235, 0.5); }
        .nav-link { position: relative; font-weight: 600; transition: color 0.3s ease; }
        .nav-link::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 2px; background: #2563eb; transition: width 0.3s ease; }
        .nav-link:hover::after { width: 100%; }
        .nav-link:hover { color: #2563eb; }
        .section-title { background: linear-gradient(135deg, #1e3a8a, #2563eb); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        
        .order-input {
          width: 100%; padding: 12px 16px; border: 2px solid #e2e8f0; border-radius: 12px;
          font-size: 14px; transition: all 0.3s ease; background: #f8fafc; outline: none;
          color: #1e293b; font-family: inherit; box-sizing: border-box;
        }
        .order-input:focus { border-color: #2563eb; background: #fff; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
      `}</style>

      {/* ── NAVBAR ─────────────────────────────────────────────────────────── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-blue-100/50' : 'bg-transparent'}`} style={{ borderBottom: scrolled ? '1px solid rgba(219,234,254,0.8)' : 'none' }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm" style={{ background: 'linear-gradient(135deg, #1e3a8a, #2563eb)' }}>CR</div>
            <div><span className={`text-xl font-black tracking-tight transition-colors ${scrolled ? 'text-neutral-900' : 'text-white'}`}>CRUAS <span style={{ color: '#60a5fa' }}>CLEANING</span></span></div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a key={link} href={`#${link}`} className={`nav-link capitalize text-sm ${scrolled ? 'text-neutral-600' : 'text-blue-100'}`}>
                {link}
              </a>
            ))}
          </div>

          {/* User & Logout */}
          <div className="hidden md:flex items-center gap-4">
            <div className={`text-sm font-semibold flex items-center gap-2 ${scrolled ? 'text-neutral-700' : 'text-white'}`}>
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              Halo, {user?.name?.split(' ')[0]}
            </div>
            <button onClick={handleLogout} className={`text-sm font-bold px-4 py-2 rounded-xl transition-all border ${scrolled ? 'border-red-200 text-red-600 hover:bg-red-50' : 'border-white/30 text-white hover:bg-white/10'}`}>
              Keluar
            </button>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-neutral-700' : 'text-white'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} /></svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/98 backdrop-blur-xl border-t border-blue-100 px-6 py-4 space-y-3 shadow-xl">
            {navLinks.map((link) => (
              <a key={link} href={`#${link}`} onClick={() => setMobileMenuOpen(false)} className="block text-neutral-700 font-semibold py-2 capitalize hover:text-blue-600 transition-colors">{link}</a>
            ))}
            <div className="pt-3 border-t border-blue-100 flex flex-col gap-2">
              <p className="font-semibold text-neutral-600 py-2">Halo, {user?.name}</p>
              <button onClick={handleLogout} className="w-full text-center text-red-600 font-bold py-2.5 border border-red-200 rounded-xl hover:bg-red-50 transition">Keluar</button>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO SECTION ───────────────────────────────────────────────────── */}
      <header className="hero-gradient pt-32 pb-20 relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-blue-200 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" /> Dashboard Pelanggan
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
              Selamat Datang,<br />
              <span style={{ color: '#93c5fd' }}>{user?.name}</span> 👋
            </h1>
            <p className="text-blue-100 text-lg mb-8 max-w-xl">
              Pesan layanan cuci sepatu, pantau status cucian, dan lihat riwayat transaksi Anda semuanya dari satu tempat.
            </p>
            <div className="flex gap-4">
              <a href="#pesan" className="btn-primary text-white font-bold px-8 py-4 rounded-2xl">Buat Pesanan</a>
              <a href="#riwayat" className="flex items-center justify-center gap-2 text-white font-semibold px-8 py-4 rounded-2xl border border-white/30 hover:bg-white/10 transition-all">Lihat Riwayat</a>
            </div>
          </div>
          
          <div className="hidden lg:grid grid-cols-2 gap-4 relative">
             <div className="glass-card rounded-3xl p-6 text-white text-center transform translate-y-8">
               <span className="text-4xl block mb-2">📦</span>
               <p className="text-3xl font-black">{orders.length}</p>
               <p className="text-sm text-blue-200">Total Pesanan</p>
             </div>
             <div className="glass-card rounded-3xl p-6 text-white text-center">
               <span className="text-4xl block mb-2">⏳</span>
               <p className="text-3xl font-black">{orders.filter(o => o.status !== 'Selesai').length}</p>
               <p className="text-sm text-blue-200">Pesanan Aktif</p>
             </div>
             <div className="glass-card rounded-3xl p-6 text-white text-center col-span-2 bg-gradient-to-r from-blue-600 to-blue-800">
               <p className="text-sm text-blue-200 mb-1 uppercase tracking-widest font-bold">Total Belanja</p>
               <p className="text-4xl font-black">Rp {orders.reduce((s, o) => s + Number(o.total_price||0), 0).toLocaleString('id-ID')}</p>
             </div>
          </div>
        </div>
      </header>

      {/* ── SERVICES SECTION ───────────────────────────────────────────────── */}
      <section id="layanan" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-blue-600 bg-blue-50 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">Pricelist</span>
          <h2 className="text-4xl font-black text-neutral-900 mb-4">Layanan <span className="section-title">Terbaik</span> Kami</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(service => (
            <div key={service.id} className="service-card bg-white rounded-3xl border border-blue-100 overflow-hidden group shadow-sm">
              <div className={`h-28 bg-gradient-to-br ${service.color} flex items-center justify-center relative`}>
                <span className="text-4xl relative z-10">{service.icon}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-black text-neutral-900 mb-2">{service.name}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 h-16">{service.description}</p>
                <p className="text-2xl font-black text-blue-600 mb-4">Rp {Number(service.price).toLocaleString('id-ID')}</p>
                <a href="#pesan" onClick={() => setFormData(p => ({...p, serviceName: service.name}))} className="block w-full text-center bg-blue-50 text-blue-600 font-bold py-3 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition">
                  Pilih Layanan
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FORM PEMESANAN ─────────────────────────────────────────────────── */}
      <section id="pesan" className="py-24 bg-blue-50/50 border-y border-blue-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-blue-600 bg-blue-100 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">Form Order</span>
            <h2 className="text-4xl font-black text-neutral-900">Buat <span className="section-title">Pesanan Baru</span></h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg border border-blue-100 p-8">
              {message.text && (
                <div className={`p-4 rounded-xl mb-6 font-semibold text-sm ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                  {message.text}
                </div>
              )}
              
              <form onSubmit={handleOrderSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Layanan</label>
                  <select name="serviceName" value={formData.serviceName} onChange={handleChange} className="order-input font-bold text-blue-700">
                    {services.map(s => <option key={s.id} value={s.name}>{s.name} — Rp {Number(s.price).toLocaleString('id-ID')}</option>)}
                  </select>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Nama</label>
                    <input type="text" name="customerName" value={formData.customerName} onChange={handleChange} className="order-input" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Nomor HP</label>
                    <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="order-input" placeholder="08xx-xxxx" required />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Alamat Lengkap</label>
                  <textarea name="address" value={formData.address} onChange={handleChange} className="order-input" rows="3" required></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Jumlah Pasang</label>
                    <input type="number" min="1" name="quantity" value={formData.quantity} onChange={handleChange} className="order-input" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Metode Penyerahan</label>
                    <select name="pickupMethod" value={formData.pickupMethod} onChange={handleChange} className="order-input">
                      <option value="Ambil Sendiri">Antar & Ambil Sendiri</option>
                      <option value="Antar Jemput">Layanan Antar-Jemput</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Catatan Khusus</label>
                  <textarea name="notes" value={formData.notes} onChange={handleChange} className="order-input" rows="2" placeholder="Contoh: tolong perhatikan tali sepatu..."></textarea>
                </div>

                <button type="submit" className="w-full btn-primary text-white font-black py-4 rounded-xl text-lg mt-4">
                  🚀 Konfirmasi Pesanan
                </button>
              </form>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-blue-900 to-blue-700 rounded-3xl p-8 text-white shadow-lg mb-6 sticky top-28">
                <p className="text-blue-200 text-xs font-bold uppercase tracking-widest mb-2">Estimasi Biaya</p>
                <p className="text-4xl font-black mb-6">Rp {totalPrice.toLocaleString('id-ID')}</p>
                
                <div className="space-y-4 border-t border-white/20 pt-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-200">Layanan</span>
                    <span className="font-bold">{selectedService?.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-200">Harga per pasang</span>
                    <span className="font-bold">Rp {Number(selectedService?.price || 0).toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-200">Jumlah</span>
                    <span className="font-bold">{formData.quantity} Pasang</span>
                  </div>
                </div>
                
                <div className="mt-8 bg-white/10 rounded-xl p-4 text-xs text-blue-100 leading-relaxed">
                  * Pembayaran dilakukan saat pengambilan sepatu atau via transfer bank setelah cucian selesai.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── RIWAYAT PESANAN ────────────────────────────────────────────────── */}
      <section id="riwayat" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-blue-600 bg-blue-50 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">History</span>
          <h2 className="text-4xl font-black text-neutral-900">Riwayat <span className="section-title">Pesanan Anda</span></h2>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-blue-100 p-6 md:p-8">
          {orders.length === 0 ? (
            <div className="text-center py-16">
              <span className="text-6xl block mb-4">📭</span>
              <p className="text-xl font-bold text-neutral-800">Belum Ada Pesanan</p>
              <p className="text-neutral-500 mt-2">Buat pesanan pertama Anda melalui form di atas.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order.id} className="flex flex-col md:flex-row md:items-center justify-between p-5 border border-gray-100 rounded-2xl hover:bg-blue-50/50 transition gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl shrink-0">👟</div>
                    <div>
                      <p className="font-bold text-neutral-900 text-lg">{order.service_name}</p>
                      <p className="text-sm text-neutral-500">{order.quantity} pasang • {order.pickup_method}</p>
                      <p className="text-xs text-neutral-400 mt-1">{new Date(order.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between md:flex-col md:items-end gap-2 border-t md:border-t-0 pt-4 md:pt-0 border-gray-100">
                    <p className="font-black text-blue-600 text-lg">Rp {Number(order.total_price).toLocaleString('id-ID')}</p>
                    <StatusBadge status={order.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── GALERI SECTION ─────────────────────────────────────────────────── */}
      <section id="galeri" className="py-24 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-blue-400 bg-white/10 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">Portofolio</span>
            <h2 className="text-4xl font-black">Hasil <span className="text-blue-400">Kerja Nyata</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.map((item, i) => (
              <div key={i} className="bg-white/5 rounded-2xl overflow-hidden border border-white/10 group shadow-lg transition-transform hover:-translate-y-2">
                <img src={item.before_image_url || item.before_image || 'https://placehold.co/400x400/333/999?text=No+Image'} alt={item.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" onError={e => e.target.src='https://placehold.co/400x400/333/999?text=Image+Not+Found'} />
                <div className="p-4 bg-black/20 backdrop-blur-sm"><p className="font-bold truncate">{item.title}</p></div>
              </div>
            ))}
            {galleryItems.length === 0 && (
              <div className="lg:col-span-4 text-center py-12 text-gray-400">Belum ada foto galeri.</div>
            )}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ───────────────────────────────────────────────────── */}
      <section id="ulasan" className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f172a, #1e3a8a)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #60a5fa, transparent)' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-blue-400 bg-white/10 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">Ulasan Pelanggan</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Apa Kata Mereka?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {(displayedReviews.length > 0 ? displayedReviews : testimonials).map((t, i) => (
              <div key={i} className="glass-card rounded-3xl p-6 hover:-translate-y-2 transition-transform duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(Number(t.rating || t.stars || 5))].map((_, j) => <span key={j} className="text-yellow-400 text-lg">★</span>)}
                </div>
                <p className="text-blue-100 text-sm leading-relaxed mb-6 italic">"{t.comment || t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black text-white uppercase" style={{ background: `hsl(${220 + i * 15}, 70%, 50%)` }}>
                    {t.name?.substring(0, 2) || t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{t.name}</p>
                    <p className="text-blue-300 text-xs">{t.role || 'Pelanggan'}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Form Beri Ulasan */}
          <div className="max-w-2xl mx-auto glass-card rounded-3xl p-8 border border-white/20">
            <h3 className="text-2xl font-black text-white mb-2 text-center">Beri Ulasan Anda</h3>
            <p className="text-blue-200 text-sm text-center mb-6">Bagaimana pengalaman Anda mencuci sepatu di Cruas Cleaning?</p>
            
            {reviewMsg.text && (
              <div className={`p-4 rounded-xl mb-6 font-semibold text-sm text-center ${reviewMsg.type === 'success' ? 'bg-green-500/20 text-green-300 border border-green-500/30' : 'bg-red-500/20 text-red-300 border border-red-500/30'}`}>
                {reviewMsg.text}
              </div>
            )}

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-blue-200 uppercase mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1,2,3,4,5].map(num => (
                    <button type="button" key={num} onClick={() => setReviewForm(p => ({...p, rating: num}))} className={`text-2xl transition ${num <= reviewForm.rating ? 'text-yellow-400 scale-110' : 'text-gray-500 hover:text-yellow-200'}`}>
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-blue-200 uppercase mb-2">Ulasan</label>
                <textarea required value={reviewForm.comment} onChange={e => setReviewForm(p => ({...p, comment: e.target.value}))} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400" rows="3" placeholder="Ceritakan pengalaman Anda..."></textarea>
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-blue-600/30">
                Kirim Ulasan
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── LOCATION SECTION ───────────────────────────────────────────────── */}
      <section id="lokasi" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-blue-600 bg-blue-50 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">Temukan Kami</span>
          <h2 className="text-4xl font-black text-neutral-900 mb-4">Lokasi <span className="section-title">Workshop</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            {[
              { icon: '📍', title: 'Alamat', content: 'Jl. Ringroad Utara No. 12, Sleman, Yogyakarta', sub: 'Area Yogyakarta & Sekitarnya' },
              { icon: '📞', title: 'WhatsApp 1', content: '088226701629', sub: 'Senin - Minggu, 08.00 - 20.00' },
              { icon: '📞', title: 'WhatsApp 2', content: '089612626056', sub: 'Backup Contact' },
              { icon: '📸', title: 'Instagram', content: '@cruas.cleaningshoes', sub: 'Follow untuk update & promo!' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-blue-50 hover:border-blue-200 hover:shadow-md transition-all duration-300 group">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform bg-blue-50">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-500 uppercase tracking-wider">{item.title}</p>
                  <p className="font-bold text-neutral-900 mt-1">{item.content}</p>
                  <p className="text-neutral-400 text-xs mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl overflow-hidden border border-blue-100 h-[420px] shadow-xl shadow-blue-900/5">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126438.2854809817!2d110.29620525656531!3d-7.78280008544975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5787bd5b6bc5%3A0x21723fd4d3684f71!2sYogyakarta%2C%20Yogyakarta%20City%2C%20Special%20Region%20of%20Yogyakarta!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Cruas Cleaning Shoes"
            />
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer className="bg-white py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 text-center text-neutral-500 text-sm">
          <p>© 2026 CRUAS Cleaning Shoes. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default OrderPage;