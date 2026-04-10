import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-ink text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-6 text-brand-gold">Papa Guinness</h3>
            <p className="text-white/70 mb-6 leading-relaxed">
              Your comfortable and affordable stay in the heart of Kigali. Experience Rwandan hospitality with modern amenities.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-white/70 hover:text-brand-gold transition-colors">Home</Link></li>
              <li><Link to="/rooms" className="text-white/70 hover:text-brand-gold transition-colors">Our Rooms</Link></li>
              <li><Link to="/about" className="text-white/70 hover:text-brand-gold transition-colors">About Us</Link></li>
              <li><Link to="/gallery" className="text-white/70 hover:text-brand-gold transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="text-white/70 hover:text-brand-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-brand-gold shrink-0 mt-1" />
                <span className="text-white/70">Kagarama, Kicukiro District<br />Kigali, Rwanda</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-brand-gold shrink-0" />
                <span className="text-white/70">+250 780 680 537</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-brand-gold shrink-0" />
                <span className="text-white/70">Nkurupacifique96@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Newsletter</h4>
            <p className="text-white/70 mb-4">Subscribe to receive special offers and updates.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white/10 border border-white/20 rounded-md px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-brand-gold"
                required
              />
              <button 
                type="submit"
                className="bg-brand-gold hover:bg-brand-gold-dark text-white font-medium py-3 rounded-md transition-colors uppercase tracking-wider text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} Papa Guinness Hotel Apartment. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/50">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
