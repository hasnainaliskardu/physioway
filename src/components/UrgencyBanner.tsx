import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Clock } from 'lucide-react';

export default function UrgencyBanner() {
  return (
    <section className="relative py-16 bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/4047091/pexels-photo-4047091.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10" />

      <div className="container-narrow relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-medium text-white mb-4">
              <Clock className="w-4 h-4" />
              Limited Availability
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Only 5 Slots Left This Week!
            </h2>
            <p className="text-white/80 max-w-lg">
              We limit appointments to ensure every patient gets quality time with our doctors. Don't wait until your pain gets worse — book now.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/book-appointment" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-amber-700 font-bold rounded-xl hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Book Your Slot Now
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="tel:+923344386123" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border border-white/30 hover:bg-white/20 transition-all">
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
