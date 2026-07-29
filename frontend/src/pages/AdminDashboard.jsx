import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

// ─── Ikon SVG ringan ────────────────────────────────────────────────────────
const Icon = {
  dashboard: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  ),
  orders: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/>
      <rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/>
    </svg>
  ),
  services: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z"/><path d="M12 8v4l3 3"/>
    </svg>
  ),
  gallery: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>
    </svg>
  ),
  reviews: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  ),
  trash: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
    </svg>
  ),
  edit: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
    </svg>
  ),
  logout: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
    </svg>
  ),
};

// ─── Komponen kecil ──────────────────────────────────────────────────────────
function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message.text) return;
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [message.text, onClose]);
  if (!message.text) return null;
  return (
    <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-semibold transition-all
      ${message.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
      {message.text}
    </div>
  );
}

function StatCard({ label, value, color }) {
  const colors = {
    blue: 'border-blue-500',
    amber: 'border-amber-500',
    green: 'border-green-500',
    purple: 'border-purple-500',
  };
  return (
    <div className={`bg-white rounded-2xl p-5 shadow-sm border-l-4 ${colors[color]}`}>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-3xl font-black mt-2">{value}</p>
    </div>
  );
}

function SidebarItem({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-semibold transition
        ${active ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-slate-800 hover:text-white'}`}
    >
      {icon}
      {label}
    </button>
  );
}

// ─── Komponen utama ──────────────────────────────────────────────────────────
function AdminDashboard() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [orders, setOrders] = useState([]);
  const [services, setServices] = useState([]);
  const [galleryItems, setGalleryItems] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Form states
  const [serviceForm, setServiceForm] = useState({ name: '', description: '', price: '' });
  const [editingService, setEditingService] = useState(null);
  const [galleryForm, setGalleryForm] = useState({ title: '', beforeFile: null, afterFile: null, beforePreview: '', afterPreview: '' });
  const [editingGallery, setEditingGallery] = useState(null);
  const [reviewForm, setReviewForm] = useState({ name: '', comment: '', rating: '5' });

  const showMsg = (text, type = 'success') => setMessage({ text, type });

  useEffect(() => {
    const token = localStorage.getItem('auth_token') || localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }

    const fetchAll = async () => {
      try {
        const [oRes, sRes, gRes, rRes] = await Promise.all([
          api.get('/orders'),
          api.get('/services'),
          api.get('/gallery'),
          api.get('/reviews'),
        ]);
        setOrders(oRes.data || []);
        setServices(sRes.data || []);
        setGalleryItems(gRes.data || []);
        setReviews(rRes.data || []);
      } catch (err) {
        console.error('Gagal memuat data dashboard', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [navigate]);

  const stats = useMemo(() => ({
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === 'Pending').length,
    completedOrders: orders.filter(o => o.status === 'Selesai').length,
    revenue: orders.reduce((s, o) => s + Number(o.total_price || 0), 0),
  }), [orders]);

  const handleLogout = () => {
    ['auth_token', 'token', 'user_data'].forEach(k => localStorage.removeItem(k));
    navigate('/login');
  };

  // ── Pesanan ────────────────────────────────────────────────────────────────
  const handleStatusChange = async (orderId, status) => {
    try {
      const res = await api.patch(`/orders/${orderId}`, { status });
      setOrders(prev => prev.map(o => o.id === orderId ? res.data.order : o));
      showMsg('Status pesanan diperbarui.');
    } catch {
      showMsg('Gagal mengubah status pesanan.', 'error');
    }
  };

  // ── Layanan ────────────────────────────────────────────────────────────────
  const handleSaveService = async (e) => {
    e.preventDefault();
    const payload = { name: serviceForm.name, description: serviceForm.description, price: Number(serviceForm.price) };
    try {
      if (editingService) {
        const res = await api.patch(`/services/${editingService.id}`, payload);
        setServices(prev => prev.map(s => s.id === editingService.id ? res.data.data : s));
        showMsg('Layanan berhasil diperbarui.');
        setEditingService(null);
      } else {
        const res = await api.post('/services', payload);
        setServices(prev => [res.data.data, ...prev]);
        showMsg('Layanan berhasil ditambahkan.');
      }
      setServiceForm({ name: '', description: '', price: '' });
    } catch {
      showMsg('Gagal menyimpan layanan.', 'error');
    }
  };

  const handleDeleteService = async (id) => {
    if (!window.confirm('Hapus layanan ini?')) return;
    try {
      await api.delete(`/services/${id}`);
      setServices(prev => prev.filter(s => s.id !== id));
      showMsg('Layanan berhasil dihapus.');
    } catch {
      showMsg('Gagal menghapus layanan.', 'error');
    }
  };

  const startEditService = (service) => {
    setEditingService(service);
    setServiceForm({ name: service.name, description: service.description || '', price: String(service.price) });
  };

  // ── Galeri ─────────────────────────────────────────────────────────────────
  const handleGalleryFileChange = (e, field) => {
    const file = e.target.files[0];
    if (!file) return;
    const previewKey = field === 'beforeFile' ? 'beforePreview' : 'afterPreview';
    setGalleryForm(prev => ({ ...prev, [field]: file, [previewKey]: URL.createObjectURL(file) }));
  };

  const resetGalleryForm = () => {
    setGalleryForm({ title: '', beforeFile: null, afterFile: null, beforePreview: '', afterPreview: '' });
    // Reset file input elements
    ['galleryBeforeInput', 'galleryAfterInput'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
  };

  const handleSaveGallery = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', galleryForm.title);
    if (galleryForm.beforeFile) fd.append('before_image', galleryForm.beforeFile);
    if (galleryForm.afterFile)  fd.append('after_image',  galleryForm.afterFile);

    try {
      if (editingGallery) {
        const res = await api.post(`/gallery/${editingGallery.id}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setGalleryItems(prev => prev.map(g => g.id === editingGallery.id ? res.data.data : g));
        showMsg('Galeri berhasil diperbarui.');
        setEditingGallery(null);
      } else {
        const res = await api.post('/gallery', fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setGalleryItems(prev => [res.data.data, ...prev]);
        showMsg('Galeri berhasil ditambahkan.');
      }
      resetGalleryForm();
    } catch (err) {
      const msg = err?.response?.data?.message || 'Gagal menyimpan galeri.';
      showMsg(msg, 'error');
    }
  };

  const handleDeleteGallery = async (id) => {
    if (!window.confirm('Hapus foto galeri ini?')) return;
    try {
      await api.delete(`/gallery/${id}`);
      setGalleryItems(prev => prev.filter(g => g.id !== id));
      showMsg('Galeri berhasil dihapus.');
    } catch {
      showMsg('Gagal menghapus galeri.', 'error');
    }
  };

  const startEditGallery = (item) => {
    setEditingGallery(item);
    setGalleryForm({
      title: item.title,
      beforeFile: null, afterFile: null,
      beforePreview: item.before_image_url || item.before_image || '',
      afterPreview:  item.after_image_url  || item.after_image  || '',
    });
  };

  // ── Ulasan ─────────────────────────────────────────────────────────────────
  const handleAddReview = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/reviews', { name: reviewForm.name, comment: reviewForm.comment, rating: Number(reviewForm.rating) });
      setReviews(prev => [res.data.data, ...prev]);
      setReviewForm({ name: '', comment: '', rating: '5' });
      showMsg('Ulasan berhasil ditambahkan.');
    } catch {
      showMsg('Gagal menambahkan ulasan.', 'error');
    }
  };

  const handleToggleReview = async (review) => {
    try {
      const res = await api.patch(`/reviews/${review.id}`, { approved: !review.approved });
      setReviews(prev => prev.map(r => r.id === review.id ? res.data.data : r));
      showMsg('Status ulasan diperbarui.');
    } catch {
      showMsg('Gagal memperbarui ulasan.', 'error');
    }
  };

  const handleDeleteReview = async (id) => {
    if (!window.confirm('Hapus ulasan ini?')) return;
    try {
      await api.delete(`/reviews/${id}`);
      setReviews(prev => prev.filter(r => r.id !== id));
      showMsg('Ulasan berhasil dihapus.');
    } catch {
      showMsg('Gagal menghapus ulasan.', 'error');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-blue-600 font-semibold">Memuat dashboard admin...</p>
        </div>
      </div>
    );
  }

  const menus = [
    { key: 'dashboard', label: 'Dashboard', icon: Icon.dashboard },
    { key: 'orders',    label: 'Pesanan Masuk', icon: Icon.orders },
    { key: 'services',  label: 'Kelola Layanan', icon: Icon.services },
    { key: 'gallery',   label: 'Kelola Galeri', icon: Icon.gallery },
    { key: 'reviews',   label: 'Kelola Testimoni', icon: Icon.reviews },
  ];

  return (
    <div className="min-h-screen flex bg-gray-100 text-gray-800">
      <Toast message={message} onClose={() => setMessage({ text: '', type: '' })} />

      {/* ── Sidebar ──────────────────────────────────────────────────────── */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0" style={{ background: '#0f172a' }}>
        <div className="p-5 border-b border-gray-800 text-center">
          <p className="font-black text-xl tracking-tight">CRUAS <span className="text-blue-400">ADMIN</span></p>
          <p className="text-xs text-gray-500 mt-1">Panel Kontrol</p>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {menus.map(m => (
            <SidebarItem key={m.key} icon={m.icon} label={m.label} active={activeMenu === m.key} onClick={() => setActiveMenu(m.key)} />
          ))}
        </nav>

        <div className="p-3 border-t border-gray-800">
          <button onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl transition text-sm">
            {Icon.logout} Logout
          </button>
        </div>
      </aside>

      {/* ── Konten utama ─────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">

        {/* Header */}
        <header className="bg-white rounded-2xl shadow-sm p-5 flex justify-between items-center">
          <div>
            <p className="text-xs text-blue-600 font-bold uppercase tracking-widest">Panel Operasional</p>
            <h1 className="text-2xl font-black mt-0.5">{menus.find(m => m.key === activeMenu)?.label}</h1>
          </div>
          <div className="text-right text-sm text-gray-500">
            <p>Sabtu, 11 Juli 2026</p>
            <p className="font-semibold text-gray-700">Halo, Admin 👋</p>
          </div>
        </header>

        {/* ── PANEL: DASHBOARD ─────────────────────────────────────────── */}
        {activeMenu === 'dashboard' && (
          <div className="space-y-6">
            <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard label="Total Pesanan"  value={stats.totalOrders}    color="blue" />
              <StatCard label="Pending"        value={stats.pendingOrders}  color="amber" />
              <StatCard label="Selesai"        value={stats.completedOrders} color="green" />
              <StatCard label="Total Pendapatan" value={`Rp ${stats.revenue.toLocaleString('id-ID')}`} color="purple" />
            </section>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl shadow-sm p-5">
                <p className="text-sm font-semibold text-gray-500 mb-1">Layanan Aktif</p>
                <p className="text-4xl font-black text-blue-600">{services.length}</p>
              </div>
              <div className="bg-white rounded-2xl shadow-sm p-5">
                <p className="text-sm font-semibold text-gray-500 mb-1">Foto Galeri</p>
                <p className="text-4xl font-black text-cyan-600">{galleryItems.length}</p>
              </div>
              <div className="bg-white rounded-2xl shadow-sm p-5">
                <p className="text-sm font-semibold text-gray-500 mb-1">Total Ulasan</p>
                <p className="text-4xl font-black text-amber-500">{reviews.length}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="font-black text-lg mb-4">5 Pesanan Terbaru</h2>
              <div className="space-y-2">
                {orders.slice(0, 5).map(order => (
                  <div key={order.id} className="flex items-center justify-between border border-gray-100 rounded-xl px-4 py-3 text-sm">
                    <div>
                      <p className="font-semibold">{order.customer_name || 'Pelanggan'}</p>
                      <p className="text-gray-400">{order.service_name} • {order.quantity} pasang</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold
                      ${order.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                        order.status === 'Proses'  ? 'bg-blue-100 text-blue-700' :
                        'bg-green-100 text-green-700'}`}>
                      {order.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── PANEL: PESANAN ───────────────────────────────────────────── */}
        {activeMenu === 'orders' && (
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h2 className="font-black text-lg mb-1">Semua Pesanan</h2>
            <p className="text-sm text-gray-400 mb-5">Ubah status pesanan langsung dari tabel di bawah.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-left text-gray-500">
                    <th className="pb-3 pr-4">#</th>
                    <th className="pb-3 pr-4">Pelanggan</th>
                    <th className="pb-3 pr-4">Layanan</th>
                    <th className="pb-3 pr-4">Metode</th>
                    <th className="pb-3 pr-4">Total</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.map((order, i) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition">
                      <td className="py-3 pr-4 text-gray-400">{i + 1}</td>
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-gray-800">{order.customer_name || '-'}</p>
                        <p className="text-xs text-gray-400">{order.phone || ''}</p>
                      </td>
                      <td className="py-3 pr-4">{order.service_name || '-'} <span className="text-gray-400">× {order.quantity}</span></td>
                      <td className="py-3 pr-4 text-gray-500">{order.pickup_method || '-'}</td>
                      <td className="py-3 pr-4 font-semibold text-blue-600">Rp {Number(order.total_price).toLocaleString('id-ID')}</td>
                      <td className="py-3">
                        <select value={order.status} onChange={e => handleStatusChange(order.id, e.target.value)}
                          className="border border-gray-200 rounded-lg px-2 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-300">
                          <option value="Pending">Pending</option>
                          <option value="Proses">Proses</option>
                          <option value="Selesai">Selesai</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                  {orders.length === 0 && (
                    <tr><td colSpan={6} className="py-10 text-center text-gray-400">Belum ada pesanan.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── PANEL: LAYANAN ───────────────────────────────────────────── */}
        {activeMenu === 'services' && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-5">
              <h2 className="font-black text-lg mb-1">{editingService ? 'Edit Layanan' : 'Tambah Layanan'}</h2>
              <p className="text-sm text-gray-400 mb-4">Layanan akan tampil otomatis di halaman pemesanan pelanggan.</p>
              <form onSubmit={handleSaveService} className="space-y-3">
                <input type="text" placeholder="Nama layanan" required value={serviceForm.name}
                  onChange={e => setServiceForm({ ...serviceForm, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300" />
                <textarea rows={3} placeholder="Deskripsi (opsional)" value={serviceForm.description}
                  onChange={e => setServiceForm({ ...serviceForm, description: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300" />
                <input type="number" placeholder="Harga (Rp)" required min={0} value={serviceForm.price}
                  onChange={e => setServiceForm({ ...serviceForm, price: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300" />
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-bold text-sm transition">
                    {editingService ? 'Simpan Perubahan' : 'Tambah Layanan'}
                  </button>
                  {editingService && (
                    <button type="button" onClick={() => { setEditingService(null); setServiceForm({ name: '', description: '', price: '' }); }}
                      className="px-4 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl font-semibold text-sm transition">
                      Batal
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Daftar */}
            <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm p-5">
              <h2 className="font-black text-lg mb-4">Layanan Aktif ({services.length})</h2>
              <div className="space-y-3">
                {services.map(service => (
                  <div key={service.id} className="flex items-center justify-between border border-gray-100 rounded-xl px-4 py-3">
                    <div>
                      <p className="font-semibold text-gray-800">{service.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{service.description || 'Tidak ada deskripsi'}</p>
                      <p className="text-sm font-bold text-blue-600 mt-1">Rp {Number(service.price).toLocaleString('id-ID')}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button onClick={() => startEditService(service)}
                        className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition">{Icon.edit}</button>
                      <button onClick={() => handleDeleteService(service.id)}
                        className="p-2 bg-red-50 hover:bg-red-100 text-red-500 rounded-lg transition">{Icon.trash}</button>
                    </div>
                  </div>
                ))}
                {services.length === 0 && <p className="text-center text-gray-400 py-8">Belum ada layanan.</p>}
              </div>
            </div>
          </div>
        )}

        {/* ── PANEL: GALERI ────────────────────────────────────────────── */}
        {activeMenu === 'gallery' && (
          <div className="space-y-6">
            {/* Form tambah/edit */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="font-black text-lg mb-1">{editingGallery ? 'Edit Foto Galeri' : 'Tambah Foto Galeri'}</h2>
              <p className="text-sm text-gray-400 mb-4">Upload foto hasil cucian (JPG/PNG) — akan tampil otomatis di halaman utama.</p>
              <form onSubmit={handleSaveGallery} className="space-y-4">
                {/* Judul */}
                <input type="text" placeholder="Judul (contoh: Nike Air Force 1)" required value={galleryForm.title}
                  onChange={e => setGalleryForm(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-300" />

                {/* Upload area (Single Image) */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Foto Hasil Cucian</label>
                  <label htmlFor="galleryBeforeInput"
                    className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-cyan-400 hover:bg-cyan-50 transition overflow-hidden relative group">
                    {galleryForm.beforePreview ? (
                      <>
                        <img src={galleryForm.beforePreview} alt="preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                          <span className="text-white text-xs font-bold">Ganti Foto</span>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col items-center text-gray-400">
                        <svg className="w-10 h-10 mb-2" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                          <path d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"/>
                        </svg>
                        <span className="text-sm font-semibold">Klik untuk upload gambar</span>
                        <span className="text-xs mt-1">JPG, PNG, WEBP — maks 5MB</span>
                      </div>
                    )}
                  </label>
                  <input id="galleryBeforeInput" type="file" accept="image/jpeg,image/png,image/webp"
                    className="hidden" onChange={e => handleGalleryFileChange(e, 'beforeFile')} />
                </div>

                <div className="flex gap-2">
                  <button type="submit" className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition">
                    {editingGallery ? 'Simpan Perubahan' : 'Tambah ke Galeri'}
                  </button>
                  {editingGallery && (
                    <button type="button" onClick={() => { setEditingGallery(null); resetGalleryForm(); }}
                      className="px-4 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl font-semibold text-sm transition">Batal</button>
                  )}
                </div>
              </form>
            </div>

            {/* Grid galeri */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {galleryItems.map(item => (
                <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                  <div className="relative">
                    <img src={item.before_image_url || item.before_image || 'https://placehold.co/400x400/e5e7eb/9ca3af?text=No+Image'}
                      alt={item.title} className="w-full h-48 object-cover"
                      onError={e => { e.target.src = 'https://placehold.co/400x400/e5e7eb/9ca3af?text=Image+Not+Found'; }} />
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <p className="font-semibold text-sm text-gray-800 truncate">{item.title}</p>
                    <div className="flex gap-1.5 shrink-0">
                      <button onClick={() => startEditGallery(item)}
                        className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition">{Icon.edit}</button>
                      <button onClick={() => handleDeleteGallery(item.id)}
                        className="p-1.5 bg-red-50 hover:bg-red-100 text-red-500 rounded-lg transition">{Icon.trash}</button>
                    </div>
                  </div>
                </div>
              ))}
              {galleryItems.length === 0 && (
                <div className="md:col-span-2 xl:col-span-4 bg-white rounded-2xl p-12 text-center text-gray-400">
                  <p className="font-semibold">Belum ada foto galeri.</p>
                  <p className="text-sm mt-1">Upload foto hasil cucian melalui form di atas.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── PANEL: TESTIMONI ─────────────────────────────────────────── */}
        {activeMenu === 'reviews' && (
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h2 className="font-black text-lg mb-1">Semua Testimoni ({reviews.length})</h2>
            <p className="text-sm text-gray-400 mb-6">Kelola ulasan yang dikirimkan oleh pelanggan.</p>
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {reviews.map(review => (
                <div key={review.id} className={`border rounded-xl p-5 transition ${review.approved ? 'border-green-200 bg-green-50/40' : 'border-amber-200 bg-amber-50/40'}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="font-bold text-sm text-gray-800">{review.name}</p>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${review.approved ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                          {review.approved ? 'Tampil di Publik' : 'Menunggu Persetujuan'}
                        </span>
                      </div>
                      <p className="text-amber-500 text-sm mb-2">{'★'.repeat(review.rating || 5)}{'☆'.repeat(5 - (review.rating || 5))}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                    </div>
                    <div className="flex flex-col gap-2 shrink-0">
                      <button onClick={() => handleToggleReview(review)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${review.approved ? 'bg-gray-100 hover:bg-gray-200 text-gray-600' : 'bg-green-500 hover:bg-green-600 text-white shadow-md shadow-green-500/20'}`}>
                        {review.approved ? 'Sembunyikan' : 'Publikasikan'}
                      </button>
                      <button onClick={() => handleDeleteReview(review.id)}
                        className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-500 rounded-lg transition text-xs font-semibold flex items-center justify-center gap-1">
                        {Icon.trash} Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {reviews.length === 0 && (
                <div className="text-center text-gray-400 py-12 border-2 border-dashed border-gray-100 rounded-xl">
                  <p className="font-semibold">Belum ada testimoni.</p>
                  <p className="text-sm mt-1">Ulasan dari pelanggan akan muncul di sini.</p>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default AdminDashboard;
