import { Shield, Clock, Heart, Award, Zap, Users } from 'lucide-react';

const reasons = [
  {
    icon: Shield,
    title: 'Evidence-Based Treatment',
    desc: 'Every technique we use is backed by clinical research. No guesswork, no trial-and-error — just proven methods that deliver results.',
  },
  {
    icon: Clock,
    title: 'Results From First Session',
    desc: 'Most patients feel significant improvement after just one visit. We don\'t waste your time or money on ineffective treatments.',
  },
  {
    icon: Heart,
    title: 'Personalized Care Plans',
    desc: 'Your treatment is designed specifically for YOUR body and YOUR condition. No cookie-cutter approaches here.',
  },
  {
    icon: Award,
    title: '4.9 Star Google Rating',
    desc: '199+ five-star reviews from verified patients. Our reputation speaks for itself — we deliver what we promise.',
  },
  {
    icon: Zap,
    title: 'Affordable Pricing',
    desc: 'Premium care doesn\'t have to cost a fortune. We offer the best value physiotherapy in Lahore with transparent pricing.',
  },
  {
    icon: Users,
    title: 'Expert Team',
    desc: 'Dr. Abubakar leads a team of skilled physiotherapists including Dr. Haseeb. Multiple experts ensuring you get the best care.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/4047091/pexels-photo-4047091.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />

      <div className="container-narrow relative">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Why Physioway?</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">
            Why 199+ Patients{' '}
            <span className="text-emerald-400">Trust Us</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            When it comes to your health, you deserve the best. Here's why Physioway is the right choice for your recovery.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              className={`group p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-emerald-500/30 transition-all duration-300 animate-fade-up delay-${(i + 1) * 100}`}
            >
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                <reason.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{reason.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
