export default function Footer() {
  return (
    <footer className="bg-brand-dark py-10 px-5 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white font-bold">
          CRUAS <span className="text-brand-secondary">CLEANING SHOES</span>
        </p>
        <p className="text-gray-400 text-sm text-center">
          {'\u00A9'} {new Date().getFullYear()} Cruas Cleaning Shoes. All rights reserved.
        </p>
        <div className="flex gap-4 text-gray-400 text-sm">
          <a href="#" className="hover:text-brand-secondary transition">Instagram</a>
          <a href="#" className="hover:text-brand-secondary transition">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}