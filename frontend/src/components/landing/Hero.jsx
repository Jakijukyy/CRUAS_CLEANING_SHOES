export default function Hero() {
  return (
    <section id="hero" className="relative bg-white text-brand-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-24 md:py-36 text-center">
        <p className="text-brand-primary uppercase tracking-[0.3em] text-xs md:text-sm mb-4 font-semibold">
          Premium Shoe Care
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Sepatumu Layak <span className="text-brand-primary">Perawatan Terbaik</span>
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto mb-10">
          Cruas Cleaning Shoes menghadirkan layanan deep cleaning, repaint, hingga unyellowing
          dengan hasil yang membuat sepatumu terlihat seperti baru lagi.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#services"
            className="bg-brand-primary text-white font-semibold px-8 py-3 rounded-full hover:bg-brand-secondary transition shadow-md"
          >
            Lihat Layanan
          </a>
          <a
            href="#about"
            className="border border-brand-primary/30 text-brand-dark font-semibold px-8 py-3 rounded-full hover:border-brand-primary hover:text-brand-primary transition"
          >
            Tentang Kami
          </a>
        </div>
      </div>

      {/* Efek glow dekoratif */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}