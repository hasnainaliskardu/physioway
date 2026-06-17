import { PhoneCall, ClipboardList, Stethoscope, Rocket } from 'lucide-react';

const steps = [
  {
    icon: PhoneCall,
    step: '01',
    title: 'Book Your Free Consultation',
    desc: 'Call us, WhatsApp, or fill the form below. Our team will schedule your free consultation at your convenience.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: ClipboardList,
    step: '02',
    title: 'Comprehensive Assessment',
    desc: 'Dr. Abubakar personally examines your condition, identifies the root cause, and explains everything in detail.',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: Stethoscope,
    step: '03',
    title: 'Personalized Treatment',
    desc: 'Receive your custom treatment plan with hands-on therapy, exercises, and a clear timeline for recovery.',
    color: 'from-teal-500 to-teal-600',
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Recover & Thrive',
    desc: 'Experience pain relief, restored mobility, and get back to living life on your terms. No more limitations.',
    color: 'from-amber-500 to-amber-600',
  },
];

export default function Process() {
  return (
    <section className="section-padding bg-white relative">
      <div className="container-narrow">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Your Path to Recovery in{' '}
            <span className="gradient-text">4 Simple Steps</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Getting started is easy. We've made the process as simple and stress-free as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-blue-200 via-emerald-200 to-amber-200" />

          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`relative text-center animate-fade-up delay-${(i + 1) * 100}`}
            >
              <div className={`relative mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg mb-6 z-10`}>
                <step.icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Step {step.step}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
