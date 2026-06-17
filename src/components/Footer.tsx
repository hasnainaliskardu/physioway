import { Link } from 'react-router-dom';
import { Activity, Phone, Mail, MapPin, Clock, Facebook, Instagram } from 'lucide-react';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Our Services', to: '/services' },
  { label: 'Patient Reviews', to: '/reviews' },
  { label: 'About Dr. Abubakar', to: '/about' },
  { label: 'Book Appointment', to: '/book-appointment' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="container-narrow py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Physio<span className="text-emerald-500">way</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-4">
              Lahore's most trusted physiotherapy & chiropractic clinic. Expert care for back pain, knee pain, frozen shoulder, and more.
            </p>
            <div className="flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm hover:text-emerald-400 transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Our Treatments</h4>
            <ul className="space-y-2">
              {[
                'Chiropractic Care',
                'Physical Therapy',
                'Knee Pain Treatment',
                'Frozen Shoulder Treatment',
                'Sports Rehabilitation',
                'Facial Palsy Care',
                'Post-Surgery Rehab',
                'Neck Pain & Headaches',
              ].map(s => (
                <li key={s}><Link to="/services" className="text-sm hover:text-emerald-400 transition-colors">{s}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-sm">6D, Main Mohlanwal Road, Mohlanwal Housing Scheme Block D, Lahore 53801</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href="tel:+923344386123" className="text-sm hover:text-emerald-400 transition-colors">+92 334 4386123</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href="mailto:info@physioway.com" className="text-sm hover:text-emerald-400 transition-colors">info@physioway.com</a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p>Mon - Sat: 9:00 AM - 9:30 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} Physioway. All rights reserved.</p>
          <p className="text-xs text-gray-600">Best Physiotherapist & Chiropractor in Lahore</p>
        </div>
      </div>
    </footer>
  );
}
