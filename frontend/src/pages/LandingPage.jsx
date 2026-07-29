import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function LandingPage() {
  // Data asli dari Instagram Cruas sebagai cadangan (fallback) jika database kosong/mati
  const defaultServices = [
    { id: 1, name: 'Fast Clean', price: 20000, description: 'Pembersihan kilat bagian luar sepatu. Cocok untuk perawatan harian.' },
    { id: 2, name: 'Deep Clean', price: 30000, description: 'Pembersihan menyeluruh luar dan dalam hingga noda membandel hilang.' },
    { id: 3, name: 'Kids Shoes', price: 15000, description: 'Perawatan khusus untuk sepatu anak dengan bahan yang aman dan lembut.' },
    { id: 4, name: 'Express', price: 35000, description: 'Layanan cuci super cepat bagi Anda yang membutuhkan sepatu siap pakai.' },
  ];

  const [services, setServices] = useState(defaultServices);
  const [galleryItems, setGalleryItems] = useState([]);
  const [galleryLoading, setGalleryLoading] = useState(true);

  // Mengambil data pricelist dari Backend Laravel (jika menyala)
  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/services')
      .then(response => {
        if (response.data && response.data.length > 0) {
          setServices(response.data);
        }
      })
      .catch(error => {
        console.log("Menggunakan data pricelist lokal (Backend offline).");
      });
  }, []);

  // Mengambil foto galeri before/after yang diunggah admin dari dashboard admin
  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/gallery')
      .then(response => {
        if (response.data && response.data.length > 0) {
          setGalleryItems(response.data);
        }
      })
      .catch(error => {
        console.log("Galeri belum terhubung ke backend / belum ada foto dari admin.");
      })
      .finally(() => setGalleryLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-800 font-sans scroll-smooth">

      {/* NAVBAR */}
      <nav className="bg-white/90 backdrop-blur-md shadow-sm p-4 sticky top-0 z-50 border-b border-blue-100">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter text-neutral-900">
            CRUAS <span className="text-blue-600">CLEANING</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#layanan" className="text-neutral-600 hover:text-blue-600 font-semibold transition">Layanan</a>
            <a href="#galeri" className="text-neutral-600 hover:text-blue-600 font-semibold transition">Galeri</a>
            <a href="#ulasan" className="text-neutral-600 hover:text-blue-600 font-semibold transition">Ulasan</a>
            <a href="#lokasi" className="text-neutral-600 hover:text-blue-600 font-semibold transition">Lokasi</a>
          </div>
          <div className="space-x-3">
            <Link to="/login" className="text-neutral-800 font-bold hover:text-blue-600 transition">Masuk</Link>
            <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded font-black hover:bg-blue-700 transition">
              Daftar
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="relative bg-gradient-to-b from-blue-50 to-white text-center py-28 px-5 border-b border-blue-100">
        <div className="max-w-4xl mx-auto">
          <span className="text-blue-600 uppercase tracking-widest font-bold text-sm bg-blue-100 px-3 py-1 rounded-full">Premium Shoe Care</span>
          <h1 className="text-4xl md:text-6xl font-black mb-6 mt-4 leading-tight text-neutral-900">
            Kembalikan Sepatu Kesayanganmu <br />Seperti Baru Lagi!
          </h1>
          <p className="text-lg text-neutral-500 mb-8 max-w-2xl mx-auto">
            Layanan cuci sepatu premium terpercaya. Bersih, wangi, detail, dan rapi menggunakan bahan pembersih khusus.
          </p>
          <a href="#layanan" className="bg-blue-600 text-white px-8 py-3 rounded-md font-black text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200 inline-block transform hover:-translate-y-1">
            Lihat Menu Treatment
          </a>
        </div>
      </header>

      {/* SECTION 1: LAYANAN (PRICELIST ASLI) */}
      <section id="layanan" className="py-20 max-w-6xl mx-auto px-5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-neutral-900">Treatment & Price List</h2>
          <p className="text-neutral-500 mt-2">Pilih perawatan terbaik yang sesuai dengan kebutuhan sepatumu</p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div key={service.id} className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm text-center hover:border-blue-600 hover:shadow-md transition duration-300 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">{service.name}</h3>
                <p className="text-neutral-500 text-sm mb-6">{service.description}</p>
              </div>
              <p className="text-2xl font-black text-blue-600">
                Rp {service.price.toLocaleString('id-ID')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: GALERI BEFORE & AFTER */}
      <section id="galeri" className="py-20 bg-blue-50 border-t border-b border-blue-100 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-neutral-900">Galeri Before & After</h2>
            <p className="text-neutral-500 mt-2">Bukti nyata hasil pengerjaan tim profesional Cruas</p>
            <div className="w-16 h-1 bg-blue-600 mx-auto mt-4"></div>
          </div>

          {galleryLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2].map((n) => (
                <div key={n} className="bg-white p-4 rounded-xl border border-blue-100 shadow-sm animate-pulse">
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="bg-blue-100 h-48 rounded"></div>
                    <div className="bg-blue-100 h-48 rounded"></div>
                  </div>
                  <div className="h-4 bg-blue-100 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : galleryItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {galleryItems.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition">
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="relative">
                      <img
                        src={item.before_image}
                        alt={`Before - ${item.title}`}
                        className="w-full h-48 object-cover rounded"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x300/dbeafe/2563eb?text=Before'; }}
                      />
                      <span className="absolute top-2 left-2 bg-white/90 text-neutral-700 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">Before</span>
                    </div>
                    <div className="relative">
                      <img
                        src={item.after_image}
                        alt={`After - ${item.title}`}
                        className="w-full h-48 object-cover rounded"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x300/2563eb/ffffff?text=After'; }}
                      />
                      <span className="absolute top-2 left-2 bg-blue-600/90 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">After</span>
                    </div>
                  </div>
                  <h4 className="font-bold text-lg text-neutral-900">{item.title}</h4>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-dashed border-blue-200 rounded-xl py-16 px-6 text-center">
              <p className="text-neutral-500 font-semibold">Belum ada foto galeri.</p>
              <p className="text-neutral-400 text-sm mt-1">Foto before & after akan tampil otomatis di sini setelah admin mengunggahnya melalui dashboard admin.</p>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: ULASAN PELANGGAN */}
      <section id="ulasan" className="py-20 max-w-6xl mx-auto px-5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-neutral-900">Ulasan Pelanggan</h2>
          <p className="text-neutral-500 mt-2">Apa kata mereka tentang layanan Cruas Cleaning Shoes?</p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-neutral-600 italic">"Sepatu basket saya yang tadinya menguning parah kembali bersih cling seperti baru beli. Top bgt Unyellowing-nya!"</p>
            <h5 className="mt-4 font-bold text-blue-600">- Budi S.</h5>
          </div>
          <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-neutral-600 italic">"Fast clean-nya beneran cepat dan bersih banget, pas buat yang mau buru-buru pergi nongkrong."</p>
            <h5 className="mt-4 font-bold text-blue-600">- Rian A.</h5>
          </div>
          <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-neutral-600 italic">"Suka banget sama wangi parfum sepatunya, tahan lama dan pengerjaannya detail sampai ke sela-sela tali."</p>
            <h5 className="mt-4 font-bold text-blue-600">- Amalia H.</h5>
          </div>
        </div>
      </section>

      {/* SECTION 4: LOKASI & KONTAK */}
      <section id="lokasi" className="py-20 bg-blue-50 border-t border-blue-100 px-5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-black text-neutral-900 mb-4">Lokasi Workshop</h2>
            <p className="text-neutral-500 mb-6">
              Kunjungi workshop kami untuk mengantarkan sepatu Anda langsung, atau hubungi kami melalui WhatsApp untuk info pick-up.
            </p>
            <div className="space-y-4 text-sm">
              <p className="flex items-center gap-2"><span className="text-blue-600 font-bold">📍 Alamat:</span> Jl. Ringroad Utara No. 12, Sleman, Yogyakarta (Area Yogyakarta)</p>
              <p className="flex items-center gap-2"><span className="text-blue-600 font-bold">📞 WhatsApp 1:</span> 088226701629</p>
              <p className="flex items-center gap-2"><span className="text-blue-600 font-bold">📞 WhatsApp 2:</span> 089612626056</p>
              <p className="flex items-center gap-2"><span className="text-blue-600 font-bold">📸 Instagram:</span> @cruas.cleaningshoes</p>
            </div>
          </div>

          {/* Iframe Peta Google Maps ASLI */}
          <div className="w-full h-64 bg-white rounded-xl border border-blue-100 shadow-sm overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1379.7915880909366!2d110.35381433253737!3d-7.814432332458499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5704822b6ec1%3A0x72e8b89e397ab600!2sWarung%20buazir!5e0!3m2!1sid!2sid!4v1784115952609!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Cruas Cleaning Shoes"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-blue-900 text-blue-100 text-center py-8 border-t border-blue-800 text-sm">
        <p>&copy; 2026 CRUAS Cleaning Shoes. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default LandingPage;