import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';

const painPoints = [
  {
    icon: '🦴',
    title: 'Chronic Back Pain',
    desc: 'Tired of living with constant back pain that keeps you from enjoying life? Medicines only mask the problem — we fix the root cause.',
  },
  {
    icon: '🦵',
    title: 'Knee Pain & Stiffness',
    desc: 'Struggling to walk, climb stairs, or sit comfortably? Don\'t let knee pain steal your mobility and independence.',
  },
  {
    icon: '💪',
    title: 'Frozen Shoulder',
    desc: 'Can\'t lift your arm or reach behind your back? Frozen shoulder can take years to heal naturally — we accelerate recovery dramatically.',
  },
  {
    icon: '🧠',
    title: 'Neck Pain & Headaches',
    desc: 'Persistent neck pain and headaches destroying your focus and sleep? Our chiropractic adjustments provide lasting relief.',
  },
  {
    icon: '🏃',
    title: 'Sports Injuries',
    desc: 'Injury keeping you off the field? Our sports rehabilitation gets you back to peak performance faster than rest alone.',
  },
  {
    icon: '🤕',
    title: 'Post-Surgery Recovery',
    desc: 'Recovering from surgery but not making progress? Our expert post-op rehab gets you back to full function quickly.',
  },
];

export default function PainPoints() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-amber-500 to-emerald-500" />

      <div className="container-narrow">
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 rounded-full px-4 py-2 text-sm font-semibold mb-4">
            <AlertTriangle className="w-4 h-4" />
            Don't Ignore These Signs
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Are You Suffering From{' '}
            <span className="text-red-500">These Problems?</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            If any of these sound familiar, you're not alone. The good news? We've helped thousands of patients just like you find lasting relief.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((point, i) => (
            <div
              key={point.title}
              className={`group p-6 rounded-2xl border-2 border-gray-100 hover:border-red-200 hover:bg-red-50/30 transition-all duration-300 animate-fade-up delay-${(i + 1) * 100}`}
            >
              <div className="text-4xl mb-4">{point.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{point.title}</h3>
              <p className="text-gray-500 leading-relaxed">{point.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-up">
          <Link to="/book-appointment" className="btn-cta">
            Get Relief Now - Book Free Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
