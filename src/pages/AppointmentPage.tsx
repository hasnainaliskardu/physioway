import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Clock, User, Phone, Mail, Send, CheckCircle2, AlertCircle, Loader2, ArrowLeft } from 'lucide-react';
import { supabase } from '../lib/supabase';

const services = [
  'Chiropractic Care',
  'Physical Therapy',
  'Knee Pain Treatment',
  'Frozen Shoulder Treatment',
  'Back Pain Treatment',
  'Neck Pain & Headache Treatment',
  'Sports Rehabilitation',
  'Facial Palsy Care',
  'Post-Surgery Rehabilitation',
  'Other',
];

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
  '6:00 PM', '7:00 PM', '8:00 PM',
];

export default function AppointmentPage() {
  const location = useLocation();
  const preselectedService = (location.state as { service?: string } | null)?.service || '';

  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    email: '',
    service: preselectedService,
    preferred_date: '',
    preferred_time: '',
    notes: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const { error } = await supabase.from('appointments').insert({
        full_name: formData.full_name,
        phone: formData.phone,
        email: formData.email || null,
        service: formData.service,
        preferred_date: formData.preferred_date,
        preferred_time: formData.preferred_time,
        notes: formData.notes || null,
      });

      if (error) throw error;
      setStatus('success');
      setFormData({ full_name: '', phone: '', email: '', service: '', preferred_date: '', preferred_time: '', notes: '' });
    } catch {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again or call us directly at +92 334 4386123');
    }
  };

  const today = new Date().toISOString().split('T')[0];

  if (status === 'success') {
    return (
      <div className="pt-24 min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="container-narrow">
          <div className="max-w-xl mx-auto text-center py-20">
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-emerald-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Appointment Booked Successfully!</h1>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Thank you for choosing Physioway. Our team will contact you within 30 minutes to confirm your appointment.
            </p>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
              <h3 className="font-semibold text-gray-900 mb-3">What happens next?</h3>
              <ul className="space-y-2 text-sm text-gray-600 text-left">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> Our team will call/WhatsApp to confirm your slot</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> You'll receive appointment details and directions</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> Bring any medical reports/X-rays you have</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> Your first consultation is FREE</li>
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/" className="btn-primary">Back to Home</Link>
              <a href="https://wa.me/923344386123" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="container-narrow py-12">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-emerald-600 transition-colors mb-8 text-sm">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Book Your Appointment</h1>
              <p className="text-gray-500 text-sm mb-8">Fill out the form below and we'll confirm your appointment within 30 minutes.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="text" name="full_name" required value={formData.full_name} onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="tel" name="phone" required value={formData.phone} onChange={handleChange}
                        placeholder="+92 3XX XXXXXXX"
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm" />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email (Optional)</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="email" name="email" value={formData.email} onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm" />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Select Treatment *</label>
                    <select name="service" required value={formData.service} onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm bg-white">
                      <option value="">Choose your treatment</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Preferred Date *</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="date" name="preferred_date" required min={today} value={formData.preferred_date} onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Preferred Time *</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select name="preferred_time" required value={formData.preferred_time} onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm bg-white">
                        <option value="">Select time</option>
                        {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Additional Notes (Optional)</label>
                    <textarea name="notes" rows={4} value={formData.notes} onChange={handleChange}
                      placeholder="Describe your condition, how long you've had it, and any specific concerns..."
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm resize-none" />
                  </div>
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-4 rounded-xl">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {errorMsg}
                  </div>
                )}

                <button type="submit" disabled={status === 'loading'}
                  className="btn-cta w-full disabled:opacity-60 disabled:cursor-not-allowed">
                  {status === 'loading' ? (
                    <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Booking Your Appointment...</>
                  ) : (
                    <><Send className="w-5 h-5 mr-2" />Book Free Consultation Now</>
                  )}
                </button>

                <p className="text-center text-xs text-gray-400">
                  By booking, you agree to receive a confirmation call/WhatsApp from our team.
                </p>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Clinic Hours</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Mon - Sat</span><span className="font-medium text-gray-900">9:00 AM - 9:30 PM</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Sunday</span><span className="font-medium text-red-500">Closed</span></div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Contact Info</h3>
              <div className="space-y-3 text-sm">
                <a href="tel:+923344386123" className="flex items-center gap-2 text-gray-600 hover:text-emerald-600">
                  <Phone className="w-4 h-4" /> +92 334 4386123
                </a>
                <a href="https://wa.me/923344386123" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-600 hover:text-emerald-600">
                  <Clock className="w-4 h-4" /> WhatsApp Us
                </a>
              </div>
            </div>

            <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-amber-800 font-semibold text-sm">Limited Slots Available</p>
                  <p className="text-amber-700/70 text-xs mt-1">We accept only 20 patients per day to ensure quality care. Book early to secure your slot.</p>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
              <h3 className="font-bold text-emerald-900 mb-2 text-sm">First Consultation FREE</h3>
              <p className="text-emerald-700/70 text-xs">New patients get their first consultation absolutely free. No obligation, no hidden fees.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
