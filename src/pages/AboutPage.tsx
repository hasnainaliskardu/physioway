import { Link } from 'react-router-dom';
import { Award, GraduationCap, Heart, Clock, Users, Shield, CheckCircle2, ArrowRight, Star } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-24">
      <section className="py-16 bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 relative">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-15" />
        <div className="container-narrow relative">
          <div className="text-center">
            <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">About Physioway</span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">Meet Dr. Muhammad Abubakar</h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Lahore's most trusted physiotherapist and chiropractor with 15+ years of clinical excellence.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] bg-gradient-to-br from-emerald-100 to-teal-50">
                <img
                  src="https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Dr. Muhammad Abubakar - Physioway"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">5000+</div>
                    <div className="text-xs text-gray-500">Patients Successfully Treated</div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-xl p-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <span className="font-bold text-gray-900 text-sm">4.9</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">199+ Google Reviews</div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Dr. Muhammad Abubakar</h2>
              <p className="text-lg text-emerald-600 font-medium mb-4">Lead Physiotherapist & Chiropractor</p>
              <p className="text-gray-500 leading-relaxed mb-4">
                With over 15 years of dedicated clinical experience, Dr. Muhammad Abubakar has established himself as one of Lahore's most trusted and results-driven physiotherapists and chiropractors.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                His patient-first philosophy combines the latest evidence-based techniques with genuine compassion. At Physioway, every patient receives personalized attention and a treatment plan designed specifically for their condition — no cookie-cutter approaches, no unnecessary sessions.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                Dr. Abubakar leads a skilled team including Dr. Haseeb, ensuring that every patient benefits from collective expertise. The clinic's 4.9-star rating across 199+ reviews is a testament to their unwavering commitment to patient outcomes.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: GraduationCap, label: 'Doctor of Physical Therapy' },
                  { icon: Award, label: 'Certified Chiropractor' },
                  { icon: Shield, label: 'Licensed Practitioner' },
                  { icon: Clock, label: '15+ Years Experience' },
                ].map(c => (
                  <div key={c.label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <c.icon className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span className="text-sm font-medium text-gray-700">{c.label}</span>
                  </div>
                ))}
              </div>

              <Link to="/book-appointment" className="btn-primary">
                Book Consultation with Dr. Abubakar
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: 'Patient First',
                desc: 'Every decision we make prioritizes your health and well-being. We never recommend unnecessary treatments or prolong care beyond what you need.',
              },
              {
                icon: Shield,
                title: 'Evidence-Based',
                desc: 'We only use treatment methods backed by clinical research. No guessing, no experimenting — just proven techniques that deliver consistent results.',
              },
              {
                icon: Award,
                title: 'Excellence',
                desc: 'We continuously update our knowledge and skills to offer you the most effective, modern treatments available. Good enough is never good enough for our patients.',
              },
            ].map(value => (
              <div key={value.title} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-narrow">
          <div className="bg-emerald-50 rounded-3xl p-8 md:p-12 border border-emerald-100">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Promise to You</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                If after your first session you don't feel any improvement and don't believe our approach can help you, we'll refer you to the right specialist at no charge. We only take on patients we genuinely believe we can help.
              </p>
              <ul className="text-left max-w-md mx-auto space-y-2 mb-8">
                {[
                  'No unnecessary treatments',
                  'No false promises',
                  'Transparent pricing always',
                  'Your trust matters more than money',
                ].map(p => (
                  <li key={p} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link to="/book-appointment" className="btn-primary">
                Experience It Yourself
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
