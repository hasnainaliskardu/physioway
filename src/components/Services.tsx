import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';

const services = [
  {
    title: 'Chiropractic Care',
    desc: 'Expert spinal adjustments to realign your body, relieve nerve pressure, and restore natural healing. Safe, drug-free, and incredibly effective.',
    features: ['Spinal Adjustments', 'Posture Correction', 'Nerve Decompression', 'Pain Relief Without Drugs'],
    image: 'https://images.pexels.com/photos/6739186/pexels-photo-6739186.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'Most Popular',
  },
  {
    title: 'Physical Therapy',
    desc: 'Comprehensive rehabilitation programs designed to restore mobility, strength, and function. From post-surgery recovery to chronic pain management.',
    features: ['Manual Therapy', 'Exercise Programs', 'Electrotherapy', 'Ultrasound Therapy'],
    image: 'https://images.pexels.com/photos/4047091/pexels-photo-4047091.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: null,
  },
  {
    title: 'Knee Pain Treatment',
    desc: 'Specialized programs for knee osteoarthritis, ligament injuries, and post-surgical rehabilitation. Walk pain-free again.',
    features: ['Joint Mobilization', 'Strengthening Programs', 'Balance Training', 'Pain Management'],
    image: 'https://images.pexels.com/photos/4225358/pexels-photo-4225358.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'High Demand',
  },
  {
    title: 'Frozen Shoulder Treatment',
    desc: 'Break through the stiffness and pain of frozen shoulder with our proven 3-phase treatment approach. Dramatically faster recovery.',
    features: ['Capsular Stretching', 'Joint Manipulation', 'Progressive Mobilization', 'Home Exercise Plan'],
    image: 'https://images.pexels.com/photos/3865585/pexels-photo-3865585.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: null,
  },
  {
    title: 'Sports Rehabilitation',
    desc: 'Get back to peak performance after sports injuries. Our athletes return stronger and more resilient than before their injury.',
    features: ['Injury Assessment', 'Performance Recovery', 'Prevention Training', 'Sport-Specific Rehab'],
    image: 'https://images.pexels.com/photos/4664915/pexels-photo-4664915.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: null,
  },
  {
    title: 'Facial Palsy Care',
    desc: 'Specialized facial nerve rehabilitation to restore facial movement and expression. Early treatment leads to the best outcomes.',
    features: ['Facial Exercise Therapy', 'Neuromuscular Retraining', 'Electrical Stimulation', 'Progressive Recovery'],
    image: 'https://images.pexels.com/photos/6129902/pexels-photo-6129902.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'Specialist',
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-gray-50 relative">
      <div className="container-narrow">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Our Expertise</span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Specialized Treatments That{' '}
            <span className="gradient-text">Actually Work</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Every treatment is personalized. We don't use cookie-cutter approaches — your body is unique, and your treatment should be too.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-up delay-${(i + 1) * 100}`}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {service.tag && (
                  <div className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {service.tag}
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{service.desc}</p>
                <ul className="space-y-2">
                  {service.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/book-appointment" state={{ service: service.title }} className="mt-4 inline-flex items-center gap-1 text-emerald-600 font-semibold text-sm hover:text-emerald-700 transition-colors">
                  Book This Treatment
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-up">
          <Link to="/services" className="btn-secondary">
            View All Treatments
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
