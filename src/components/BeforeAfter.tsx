import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, CheckCircle2 } from 'lucide-react';

const results = [
  {
    condition: 'Chronic Lower Back Pain',
    before: ['Constant pain 8/10', 'Could not bend over', 'Sleep disturbed nightly', 'Dependent on painkillers', 'Unable to work'],
    after: ['Pain reduced to 1/10', 'Full range of motion', 'Sleeping through the night', 'Drug-free & natural', 'Back to full duties'],
    duration: '6 Sessions',
    patient: 'Ahmed K., 45',
  },
  {
    condition: 'Frozen Shoulder',
    before: ['Could not lift arm', 'Struggling to dress', 'Severe pain at night', '6 months of suffering', 'Told surgery needed'],
    after: ['Full arm elevation', 'Normal daily activities', 'Pain-free sleeping', 'Resolved in 8 weeks', 'Avoided surgery completely'],
    duration: '8 Sessions',
    patient: 'Fatima S., 52',
  },
  {
    condition: 'Post-Surgery Knee Rehab',
    before: ['Could not walk unaided', 'Severe swelling', 'No confidence in knee', 'Told 6+ month recovery', 'Struggling with stairs'],
    after: ['Walking independently', 'Swelling eliminated', 'Full confidence restored', 'Recovered in 4 weeks', 'Climbing stairs normally'],
    duration: '4 Weeks',
    patient: 'Waqas S., 55',
  },
  {
    condition: 'Neck Pain & Migraines',
    before: ['Daily migraines', 'Neck stiffness 24/7', 'Constant muscle tension', 'On strong medication', 'Missing work regularly'],
    after: ['Migraines eliminated', 'Full neck mobility', 'Muscles relaxed naturally', 'Medication reduced 90%', 'No missed work days'],
    duration: '5 Sessions',
    patient: 'Usman A., 38',
  },
];

export default function BeforeAfter() {
  return (
    <section id="results" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-emerald-50/50 to-transparent" />

      <div className="container-narrow relative">
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 rounded-full px-4 py-2 text-sm font-semibold mb-4">
            <TrendingUp className="w-4 h-4" />
            Real Results, Real People
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Before & After:{' '}
            <span className="gradient-text">See the Transformation</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            These aren't exaggerated claims. These are real results from real patients who walked through our doors in pain and walked out with their lives back.
          </p>
        </div>

        <div className="space-y-8">
          {results.map((result, i) => (
            <div
              key={result.condition}
              className={`bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden animate-fade-up delay-${(i + 1) * 100}`}
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{result.condition}</h3>
                    <p className="text-gray-500 text-sm">{result.patient} - Recovered in {result.duration}</p>
                  </div>
                  <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    Successfully Treated
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Before */}
                  <div className="bg-red-50 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-3 h-3 bg-red-500 rounded-full" />
                      <span className="text-red-700 font-bold text-sm uppercase tracking-wider">Before Treatment</span>
                    </div>
                    <ul className="space-y-3">
                      {result.before.map(item => (
                        <li key={item} className="flex items-start gap-2 text-red-800/80 text-sm">
                          <span className="text-red-400 mt-0.5">&#x2717;</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* After */}
                  <div className="bg-emerald-50 rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                      <span className="text-emerald-700 font-bold text-sm uppercase tracking-wider">After Treatment</span>
                    </div>
                    <ul className="space-y-3">
                      {result.after.map(item => (
                        <li key={item} className="flex items-start gap-2 text-emerald-800 text-sm font-medium">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-up">
          <p className="text-gray-500 mb-6">You could be our next success story.</p>
          <Link to="/book-appointment" className="btn-cta">
            Start Your Recovery Today
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
