import { Link } from 'react-router-dom';
import { Shield, ArrowRight } from 'lucide-react';

export default function Guarantee() {
  return (
    <section className="py-20 bg-white">
      <div className="container-narrow">
        <div className="relative bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 md:p-12 overflow-hidden border border-emerald-100">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          <div className="relative flex flex-col lg:flex-row items-center gap-10">
            <div className="shrink-0">
              <div className="w-28 h-28 bg-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-600/30">
                <Shield className="w-14 h-14 text-white" />
              </div>
            </div>

            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                Our Satisfaction Guarantee
              </h2>
              <p className="text-gray-600 leading-relaxed mb-2">
                We're so confident in our treatment that we offer a <strong className="text-emerald-700">satisfaction guarantee</strong>. If after your first session you don't feel any improvement and don't believe our approach can help you, we'll refer you to the right specialist at no charge.
              </p>
              <p className="text-gray-500 text-sm">
                We only take on patients we genuinely believe we can help. Your trust matters more to us than money.
              </p>
            </div>

            <div className="shrink-0">
              <Link to="/book-appointment" className="btn-primary">
                Try Risk-Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
