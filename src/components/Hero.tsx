import { Link } from 'react-router-dom';
import { Phone, Calendar, CheckCircle, Star, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900" />
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/4047091/pexels-photo-4047091.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-gray-900/60" />

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />

      <div className="relative container-narrow pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-white/10">
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <span className="text-white/90 text-sm font-medium">4.9 Rating - 199+ Reviews</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Get Rid of Pain &{' '}
              <span className="gradient-text">Live Freely</span>{' '}
              Again
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
              Lahore's #1 physiotherapy & chiropractic clinic. Expert treatment for back pain, knee pain, frozen shoulder, and sports injuries. Trusted by 199+ happy patients with a 4.9-star rating.
            </p>

            {/* Key benefits */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              {[
                'No Surgery Required',
                'Results in First Session',
                'Affordable Pricing',
              ].map(benefit => (
                <div key={benefit} className="flex items-center gap-2 text-emerald-300 text-sm font-medium">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  {benefit}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/book-appointment" className="btn-cta">
                <Calendar className="w-5 h-5 mr-2" />
                Book Free Consultation
              </Link>
              <a href="https://wa.me/923344386123" target="_blank" rel="noopener noreferrer" className="btn-secondary !border-white/30 !text-white hover:!bg-white/10">
                <Phone className="w-5 h-5 mr-2" />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Right side - Stats & Social Proof */}
          <div className="animate-fade-up delay-300">
            <div className="bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10 p-8">
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden mb-6 aspect-video bg-gradient-to-br from-emerald-800/50 to-teal-800/50">
                <img
                  src="https://images.pexels.com/photos/3865585/pexels-photo-3865585.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Physiotherapy treatment"
                  className="w-full h-full object-cover mix-blend-luminosity opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-white mb-2">4.9</div>
                    <div className="flex justify-center gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <div className="text-white/70 text-sm">Based on 199+ Reviews</div>
                  </div>
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: '5000+', label: 'Patients Treated' },
                  { value: '15+', label: 'Years Experience' },
                  { value: '98%', label: 'Success Rate' },
                ].map(stat => (
                  <div key={stat.label} className="text-center p-3 rounded-xl bg-white/5">
                    <div className="text-2xl font-bold text-emerald-400">{stat.value}</div>
                    <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowRight className="w-5 h-5 text-white/50 rotate-90" />
        </div>
      </div>
    </section>
  );
}
