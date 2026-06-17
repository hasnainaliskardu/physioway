import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How much does a session cost?',
    a: 'Our treatments are very affordable compared to other clinics in Lahore. We offer transparent pricing with no hidden costs. The exact cost depends on your condition and treatment plan, which will be discussed during your free consultation. We also offer package deals for multiple sessions.',
  },
  {
    q: 'How many sessions will I need?',
    a: 'This depends entirely on your condition. Acute problems may need just 3-5 sessions, while chronic conditions might need 8-12 sessions. Dr. Abubakar will give you a clear timeline during your first visit. Most patients feel significant improvement after the very first session.',
  },
  {
    q: 'Do I need a doctor\'s referral?',
    a: 'No, you don\'t need a referral to visit Physioway. You can book directly with us. However, if you have medical reports or imaging (X-rays, MRI), please bring them along as they help us provide better care.',
  },
  {
    q: 'Is chiropractic treatment safe?',
    a: 'Absolutely. Chiropractic care is one of the safest non-invasive treatments available when performed by a qualified professional. Dr. Abubakar is a certified chiropractor with years of experience. We conduct thorough assessments before any adjustment to ensure it\'s appropriate for your condition.',
  },
  {
    q: 'What should I bring to my first appointment?',
    a: 'Please bring any medical reports, X-rays, or MRI scans related to your condition. Wear comfortable, loose-fitting clothes that allow easy movement. Also bring a list of medications you\'re currently taking, if any.',
  },
  {
    q: 'Do you treat patients after surgery?',
    a: 'Yes, post-surgical rehabilitation is one of our specialties. Whether you\'ve had knee surgery, back surgery, or any other orthopedic procedure, we create personalized rehab programs to get you back to full function as quickly and safely as possible.',
  },
  {
    q: 'Can I come without an appointment?',
    a: 'While we accept walk-ins, we strongly recommend booking an appointment to guarantee your slot and avoid waiting. We limit daily patients to ensure quality care for everyone. You can easily book through our website, WhatsApp, or phone.',
  },
  {
    q: 'What makes Physioway different from other clinics?',
    a: 'Three things set us apart: 1) Dr. Abubakar personally oversees every treatment plan, 2) We focus on finding and treating the root cause rather than just symptoms, and 3) Our 4.9-star rating from 199+ reviews speaks to our consistent results. We also offer the best value pricing in Lahore.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-gray-50">
      <div className="container-narrow">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Got questions? We've got answers. If you don't find what you're looking for, feel free to contact us directly.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 ${
                openIndex === i ? 'shadow-md' : 'shadow-sm'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
                  openIndex === i ? 'rotate-180' : ''
                }`} />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${
                openIndex === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <p className="px-6 pb-6 text-gray-500 leading-relaxed text-sm">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
