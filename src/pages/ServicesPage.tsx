import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';

const allServices = [
  {
    title: 'Chiropractic Care',
    desc: 'Expert spinal adjustments to realign your body, relieve nerve pressure, and restore natural healing. Safe, drug-free, and incredibly effective for back pain, neck pain, and headaches.',
    features: ['Spinal Adjustments', 'Posture Correction', 'Nerve Decompression', 'Pain Relief Without Drugs', 'Improved Mobility', 'Better Sleep Quality'],
    image: 'https://images.pexels.com/photos/6739186/pexels-photo-6739186.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Most Popular',
    price: 'Starting from Rs. 2,000/session',
  },
  {
    title: 'Physical Therapy',
    desc: 'Comprehensive rehabilitation programs designed to restore mobility, strength, and function. From post-surgery recovery to chronic pain management, we use the latest evidence-based techniques.',
    features: ['Manual Therapy', 'Exercise Programs', 'Electrotherapy', 'Ultrasound Therapy', 'Heat & Cold Therapy', 'Progressive Rehabilitation'],
    image: 'https://images.pexels.com/photos/4047091/pexels-photo-4047091.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: null,
    price: 'Starting from Rs. 1,500/session',
  },
  {
    title: 'Knee Pain Treatment',
    desc: 'Specialized programs for knee osteoarthritis, ligament injuries, meniscus problems, and post-surgical rehabilitation. Our patients walk pain-free again — even after being told surgery was the only option.',
    features: ['Joint Mobilization', 'Strengthening Programs', 'Balance Training', 'Pain Management', 'Gait Analysis', 'Home Exercise Plan'],
    image: 'https://images.pexels.com/photos/4225358/pexels-photo-4225358.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'High Demand',
    price: 'Starting from Rs. 1,500/session',
  },
  {
    title: 'Frozen Shoulder Treatment',
    desc: 'Break through the stiffness and pain of frozen shoulder with our proven 3-phase treatment approach. What normally takes 2-3 years to heal naturally, we can resolve in weeks.',
    features: ['Capsular Stretching', 'Joint Manipulation', 'Progressive Mobilization', 'Pain-Free Range Restoration', 'Home Exercise Plan', 'Prevention Strategy'],
    image: 'https://images.pexels.com/photos/3865585/pexels-photo-3865585.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: null,
    price: 'Starting from Rs. 2,000/session',
  },
  {
    title: 'Back Pain Treatment',
    desc: 'Whether it\'s lower back pain, upper back pain, or sciatica — our comprehensive approach addresses the root cause, not just symptoms. 95% of our back pain patients avoid surgery.',
    features: ['Spinal Decompression', 'Core Strengthening', 'Postural Correction', 'Manual Manipulation', 'Ergonomic Advice', 'Pain-Free Movement Training'],
    image: 'https://images.pexels.com/photos/4225358/pexels-photo-4225358.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Most Common',
    price: 'Starting from Rs. 1,500/session',
  },
  {
    title: 'Neck Pain & Headache Treatment',
    desc: 'Persistent neck pain and headaches destroying your focus and sleep? Our chiropractic adjustments and soft tissue therapy provide lasting relief where medication fails.',
    features: ['Cervical Adjustments', 'Soft Tissue Therapy', 'Tension Release', 'Posture Rehabilitation', 'Migraine Management', 'Stress Reduction'],
    image: 'https://images.pexels.com/photos/6129902/pexels-photo-6129902.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: null,
    price: 'Starting from Rs. 1,500/session',
  },
  {
    title: 'Sports Rehabilitation',
    desc: 'Get back to peak performance after sports injuries. Our athletes return stronger and more resilient than before their injury. From ankle sprains to shoulder dislocations.',
    features: ['Injury Assessment', 'Performance Recovery', 'Prevention Training', 'Sport-Specific Rehab', 'Return-to-Play Protocol', 'Strength & Conditioning'],
    image: 'https://images.pexels.com/photos/4664915/pexels-photo-4664915.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: null,
    price: 'Starting from Rs. 2,000/session',
  },
  {
    title: 'Facial Palsy Care',
    desc: 'Specialized facial nerve rehabilitation to restore facial movement and expression. Early treatment leads to the best outcomes — don\'t delay if you notice facial weakness.',
    features: ['Facial Exercise Therapy', 'Neuromuscular Retraining', 'Electrical Stimulation', 'Mirror Therapy', 'Progressive Recovery', 'Emotional Support'],
    image: 'https://images.pexels.com/photos/6129902/pexels-photo-6129902.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Specialist',
    price: 'Starting from Rs. 2,500/session',
  },
  {
    title: 'Post-Surgery Rehabilitation',
    desc: 'Recovering from surgery but not making the progress you expected? Our expert post-op rehabilitation gets you back to full function quickly and safely.',
    features: ['Post-Op Assessment', 'Progressive Exercise', 'Scar Tissue Management', 'Pain Control', 'Functional Training', 'Full Recovery Program'],
    image: 'https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: null,
    price: 'Starting from Rs. 1,500/session',
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-24">
      <section className="py-16 bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 relative">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/4047091/pexels-photo-4047091.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-15" />
        <div className="container-narrow relative">
          <div className="text-center">
            <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Our Expertise</span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">All Treatments & Services</h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Browse our complete range of specialized treatments. Every treatment plan is personalized to your unique condition.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow">
          <div className="space-y-12">
            {allServices.map((service, i) => (
              <div
                key={service.title}
                className={`flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 items-center bg-gray-50 rounded-3xl overflow-hidden`}
              >
                <div className="lg:w-1/2">
                  <div className="relative h-64 lg:h-80 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    {service.tag && (
                      <div className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                        {service.tag}
                      </div>
                    )}
                  </div>
                </div>
                <div className="lg:w-1/2 p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h2>
                  <p className="text-gray-500 leading-relaxed mb-4">{service.desc}</p>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {service.features.map(f => (
                      <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold mb-4">
                    {service.price}
                  </div>
                  <Link to="/book-appointment" state={{ service: service.title }} className="btn-primary text-sm">
                    Book This Treatment
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-600 text-white text-center">
        <div className="container-narrow">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Not Sure Which Treatment You Need?</h2>
          <p className="text-emerald-100 mb-6 max-w-lg mx-auto">
            Book a free consultation and Dr. Abubakar will assess your condition and recommend the best treatment plan for you.
          </p>
          <Link to="/book-appointment" className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-700 font-bold rounded-xl hover:bg-gray-50 transition-all shadow-lg">
            Book Free Consultation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
