import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function ContactPage() {
  const [formData, setFormData] = useState({ full_name: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const { error } = await supabase.from('leads').insert({
        full_name: formData.full_name,
        phone: formData.phone,
        email: formData.email || null,
        source: 'contact_page',
        message: formData.message,
      });
      if (error) throw error;
      setStatus('success');
      setFormData({ full_name: '', phone: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="pt-24 min-h-screen">
      <section className="py-16 bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 relative">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/4047091/pexels-photo-4047091.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-15" />
        <div className="container-narrow relative text-center">
          <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
          <h1 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">Contact Physioway</h1>
          <p className="text-lg text-gray-400 max-w-xl mx-auto">We're here to help. Reach out through any channel and we'll respond quickly.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Reach Us Directly</h2>
              <div className="space-y-4 mb-8">
                {[
                  { icon: Phone, label: 'Phone', value: '+92 334 4386123', href: 'tel:+923344386123' },
                  { icon: MessageCircle, label: 'WhatsApp', value: '+92 334 4386123', href: 'https://wa.me/923344386123' },
                  { icon: Mail, label: 'Email', value: 'info@physioway.com', href: 'mailto:info@physioway.com' },
                  { icon: MapPin, label: 'Address', value: '6D, Main Mohlanwal Road, Mohlanwal Housing Scheme Block D, Lahore 53801, Pakistan', href: '' },
                  { icon: Clock, label: 'Hours', value: 'Mon-Sat: 9:00 AM - 9:30 PM | Sunday: Closed', href: '' },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-gray-900 font-medium hover:text-emerald-600 transition-colors text-sm">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-gray-900 font-medium text-sm">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl overflow-hidden h-64 bg-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3400!2d74.169862!3d31.4056665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391907aebc4960f3%3A0x5b475b42cf5ab81d!2sPhysioway!5e0!3m2!1sen!2s!4v1"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" title="Physioway Location"
                />
              </div>
            </div>

            <div>
              <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Send Us a Message</h2>
                <p className="text-gray-500 text-sm mb-6">We'll get back to you within a few hours.</p>

                {status === 'success' ? (
                  <div className="text-center py-8">
                    <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                    <p className="text-gray-500 text-sm mb-4">We'll respond shortly. You can also reach us on WhatsApp for faster response.</p>
                    <button onClick={() => setStatus('idle')} className="btn-secondary text-sm">Send Another Message</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                      <input type="text" required value={formData.full_name}
                        onChange={e => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm" />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone *</label>
                        <input type="tel" required value={formData.phone}
                          onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="+92 3XX XXXXXXX"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                        <input type="email" value={formData.email}
                          onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                      <textarea required rows={5} value={formData.message}
                        onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="How can we help you?"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm resize-none" />
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        Something went wrong. Please try again or call us directly.
                      </div>
                    )}

                    <button type="submit" disabled={status === 'loading'} className="btn-primary w-full disabled:opacity-60">
                      {status === 'loading' ? (
                        <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Sending...</>
                      ) : (
                        <><Send className="w-5 h-5 mr-2" />Send Message</>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
