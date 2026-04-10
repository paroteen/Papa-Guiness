import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isSolid = isScrolled || !isHome;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolid ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 z-50">
          <div className={`font-serif text-2xl font-bold tracking-tight ${isSolid ? 'text-brand-ink' : 'text-brand-ink md:text-white'}`}>
            Papa Guinness
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium uppercase tracking-widest transition-colors ${
                isSolid
                  ? 'text-brand-ink/70 hover:text-brand-gold'
                  : 'text-white/80 hover:text-white'
              } ${location.pathname === link.path ? (isSolid ? 'text-brand-gold' : 'text-white') : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://wa.me/250700000000"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 text-sm font-medium ${
              isSolid ? 'text-brand-ink hover:text-brand-green' : 'text-white hover:text-brand-gold'
            } transition-colors`}
          >
            <Phone size={16} />
            <span>+250 700 000 000</span>
          </a>
          <Link
            to="/booking"
            className={`px-6 py-2.5 rounded-full text-sm font-medium uppercase tracking-wider transition-all ${
              isSolid
                ? 'bg-brand-gold text-white hover:bg-brand-gold-dark'
                : 'bg-white text-brand-ink hover:bg-white/90'
            }`}
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`md:hidden z-50 p-2 ${isSolid || isMobileMenuOpen ? 'text-brand-ink' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center pt-20 pb-6 px-4"
          >
            <nav className="flex flex-col items-center gap-6 w-full max-w-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-2xl font-serif ${
                    location.pathname === link.path ? 'text-brand-gold' : 'text-brand-ink'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="w-full h-px bg-gray-200 my-4"></div>
              <Link
                to="/booking"
                className="w-full py-4 text-center bg-brand-gold text-white rounded-full text-lg font-medium uppercase tracking-wider"
              >
                Book Now
              </Link>
              <a
                href="https://wa.me/250700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-brand-green font-medium mt-4"
              >
                <Phone size={20} />
                <span>WhatsApp Us</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
