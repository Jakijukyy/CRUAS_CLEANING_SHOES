import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react'; // jika belum ada: npm install lucide-react

const navLinks = [
  { label: 'Beranda', href: '#hero' },
  { label: 'Layanan', href: '#services' },
  { label: 'Tentang Kami', href: '#about' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="text-xl font-bold tracking-wide text-brand-dark">
          CRUAS <span className="text-brand-primary">CLEANING SHOES</span>
        </a>

        {/* Menu Desktop */}
        <ul className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="hover:text-brand-primary transition-colors font-medium">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Tombol Login Desktop */}
        <Link
          to="/login"
          className="hidden md:inline-block bg-brand-primary text-white font-semibold px-5 py-2 rounded-full hover:bg-brand-secondary transition shadow-sm"
        >
          Login
        </Link>

        {/* Hamburger Mobile */}
        <button
          className="md:hidden text-brand-dark"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-5 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-600 hover:text-brand-primary transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
          <Link
            to="/login"
            onClick={() => setIsOpen(false)}
            className="bg-brand-primary text-white text-center font-semibold px-5 py-2 rounded-full"
          >
            Login
          </Link>
        </div>
      )}
    </header>
  );
}