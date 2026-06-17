import { useState } from 'react';
import { Gift, Download, CheckCircle2, Loader2, AlertCircle, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function LeadMagnet() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ full_name: '', phone: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const { error } = await supabase.from('leads').insert({
        full_name: formData.full_name,
        phone: formData.phone,
        email: formData.email || null,
        service_interest: 'Free Guide Download',
        source: 'lead_magnet',
        message: 'Downloaded free pain relief guide',
      });

      if (error) throw error;
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      {/* Floating trigger */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 text-white p-4 rounded-full shadow-xl hover:bg-emerald-700 hover:scale-105 transition-all duration-200 animate-pulse-subtle group"
      >
        <Gift className="w-6 h-6" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-sm font-medium px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Get Free Pain Relief Guide!
        </span>
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-fade-up">
            <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-5 h-5" />
            </button>

            {status === 'success' ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Check Your WhatsApp!</h3>
                <p className="text-gray-500 text-sm mb-4">
                  We've sent your free "5 Secrets to Pain-Free Living" guide. Our team will reach out within 30 minutes.
                </p>
                <button onClick={() => { setIsOpen(false); setStatus('idle'); }} className="btn-primary text-sm">
                  Got It, Thanks!
                </button>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Download className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Free Pain Relief Guide</h3>
                  <p className="text-gray-500 text-sm">
                    Download our exclusive guide: <strong>"5 Secrets to Pain-Free Living That Doctors Don't Tell You"</strong>
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    value={formData.full_name}
                    onChange={e => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp number"
                    value={formData.phone}
                    onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm"
                  />
                  <input
                    type="email"
                    placeholder="Email (optional)"
                    value={formData.email}
                    onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm"
                  />

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      Something went wrong. Please try again.
                    </div>
                  )}

                  <button type="submit" disabled={status === 'loading'} className="btn-cta w-full text-base disabled:opacity-60">
                    {status === 'loading' ? (
                      <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Sending...</>
                    ) : (
                      <><Download className="w-5 h-5 mr-2" />Get My Free Guide Now</>
                    )}
                  </button>
                </form>

                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" />100% Free</span>
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" />No Spam</span>
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" />Instant Access</span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
