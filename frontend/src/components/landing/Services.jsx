import { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/services')
      .then((res) => setServices(res.data))
      .catch((err) => {
        console.error('Error fetching services:', err);
        setError('Gagal memuat layanan. Coba lagi nanti.');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="services" className="bg-brand-light py-20 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-brand-primary uppercase tracking-[0.3em] text-xs mb-3 font-semibold">Layanan Kami</p>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">Pilihan Perawatan Sepatu</h2>
        </div>

        {loading && <p className="text-center text-gray-500">Memuat layanan...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-brand-primary hover:shadow-lg transition group"
              >
                <h3 className="text-lg font-semibold text-brand-dark mb-2 group-hover:text-brand-primary transition">
                  {service.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4">{service.description}</p>
                <span className="text-brand-primary font-bold">
                  Rp {Number(service.price).toLocaleString('id-ID')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}