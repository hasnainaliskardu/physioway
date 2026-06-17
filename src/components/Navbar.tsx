import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Activity } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const showTransparent = isHome && !scrolled;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      showTransparent ? 'bg-transparent' : 'bg-white/95 backdrop-blur-md shadow-lg'
    }`}>
      <div className="container-narrow">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
              showTransparent ? 'bg-white/20 backdrop-blur-sm' : 'bg-emerald-600'
            }`}>
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className={`text-2xl font-bold tracking-tight transition-colors ${
              showTransparent ? 'text-white' : 'text-gray-900'
            }`}>
              Physio<span className="text-emerald-500">way</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors hover:text-emerald-500 ${
                  showTransparent ? 'text-white/90' : 'text-gray-600'
                } ${location.pathname === link.href ? 'text-emerald-500' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+923344386123" className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              showTransparent ? 'text-white/90 hover:text-white' : 'text-gray-600 hover:text-emerald-600'
            }`}>
              <Phone className="w-4 h-4" />
              +92 334 4386123
            </a>
            <Link to="/book-appointment" className="btn-primary !py-3 !px-6 text-sm">
              Book Appointment
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              showTransparent ? 'text-white hover:bg-white/10' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden bg-white rounded-2xl shadow-2xl mt-2 p-6 animate-fade-up">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={`block py-3 font-medium transition-colors ${
                  location.pathname === link.href ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 mt-4 border-t border-gray-100">
              <a href="tel:+923344386123" className="flex items-center gap-2 text-gray-600 font-medium mb-4">
                <Phone className="w-4 h-4" />
                +92 334 4386123
              </a>
              <Link to="/book-appointment" className="btn-primary w-full text-center text-sm">
                Book Appointment
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
