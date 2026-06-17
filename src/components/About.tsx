import { Award, GraduationCap, Heart, Clock, Users, Shield } from 'lucide-react';

export default function About() {
  const credentials = [
    { icon: GraduationCap, label: 'Doctor of Physical Therapy' },
    { icon: Award, label: 'Certified Chiropractor' },
    { icon: Shield, label: 'Licensed Practitioner' },
    { icon: Clock, label: '15+ Years Experience' },
  ];

  return (
    <section id="about" className="section-padding bg-white relative">
      <div className="container-narrow">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative animate-slide-left">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-emerald-100 to-teal-50">
              <img
                src="https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Dr. Muhammad Abubakar"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating card */}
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
          </div>

          {/* Content side */}
          <div className="animate-slide-right">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Meet Your Doctor</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
              Dr. Muhammad Abubakar
            </h2>
            <p className="text-lg text-gray-500 mb-4 leading-relaxed">
              With over 15 years of clinical experience, Dr. Muhammad Abubakar has established himself as one of Lahore's most trusted physiotherapists and chiropractors. His patient-first approach combines evidence-based techniques with genuine care.
            </p>
            <p className="text-gray-500 mb-8 leading-relaxed">
              At Physioway, every patient receives personalized attention and a treatment plan designed specifically for their condition. We don't just treat symptoms — we find and fix the root cause of your pain.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {credentials.map(c => (
                <div key={c.label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <c.icon className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="text-sm font-medium text-gray-700">{c.label}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-xl border border-amber-100">
              <Heart className="w-6 h-6 text-amber-600 shrink-0" />
              <p className="text-sm text-amber-800">
                <strong>Our Promise:</strong> If we can't help you, we'll tell you honestly. No unnecessary treatments, no false promises.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
