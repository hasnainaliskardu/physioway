import { Link } from 'react-router-dom';
import { Timer, ArrowRight } from 'lucide-react';

export default function Countdown() {
  return (
    <section className="py-12 bg-gradient-to-r from-gray-900 to-emerald-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.2),transparent_50%)]" />
      </div>
      <div className="container-narrow relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center shrink-0">
              <Timer className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">Special Offer: First Consultation FREE</h3>
              <p className="text-gray-400 text-sm">New patients only. Limited time offer - don't miss out!</p>
            </div>
          </div>
          <Link to="/book-appointment" className="btn-cta !py-3 !px-6 text-sm shrink-0">
            Claim Your Free Session
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
