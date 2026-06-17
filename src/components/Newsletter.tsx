import { useState } from 'react';
import { Mail, CheckCircle2, Loader2, AlertCircle, Send } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const { error } = await supabase.from('subscribers').insert({
        email,
        phone: phone || null,
      });
      if (error) {
        if (error.code === '23505') {
          setStatus('success');
        } else {
          throw error;
        }
      } else {
        setStatus('success');
      }
      setEmail('');
      setPhone('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="py-16 bg-gray-900">
      <div className="container-narrow">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white mb-2">Get Health Tips & Exclusive Offers</h3>
            <p className="text-gray-400 text-sm">Join 500+ subscribers. Free pain relief tips every week. Unsubscribe anytime.</p>
          </div>

          {status === 'success' ? (
            <div className="flex items-center gap-2 text-emerald-400 bg-emerald-900/20 px-6 py-4 rounded-xl">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-medium text-sm">You're subscribed! Check your inbox soon.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="pl-10 pr-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm w-full sm:w-56"
                />
              </div>
              <input
                type="tel"
                placeholder="WhatsApp (optional)"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm w-full sm:w-48"
              />
              <button type="submit" disabled={status === 'loading'} className="btn-primary !py-3 !px-6 text-sm disabled:opacity-60">
                {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
              {status === 'error' && (
                <div className="flex items-center gap-1 text-red-400 text-xs">
                  <AlertCircle className="w-3 h-3" /> Error. Try again.
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
