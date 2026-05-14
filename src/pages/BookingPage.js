import React, { useState, useEffect } from 'react';
import { ArrowLeft, User, Phone, Mail, CheckCircle, Sparkles, Check, Star } from 'lucide-react';
import CustomCalendar from '../components/CustomCalendar';
import { services, categories } from '../data/servicesData';

const staffMembers = [
  { id: 'any',    name: 'Any Available',  role: 'First Available Technician', emoji: '✨', gradient: 'from-blush-300 to-blush-500' },
  { id: 'adele',  name: 'Adele',          role: 'Nail Specialist',            emoji: '💅', gradient: 'from-pink-400 to-rose-500' },
  { id: 'lyn',    name: 'Lyn',            role: 'Spa & Pedicure Expert',      emoji: '🌸', gradient: 'from-purple-400 to-violet-500' },
  { id: 'rachel', name: 'Rachel',         role: 'Gel & Acrylic Artist',       emoji: '💎', gradient: 'from-blue-400 to-indigo-500' },
  { id: 'amanda', name: 'Amanda',         role: 'Nail Art Specialist',        emoji: '🎨', gradient: 'from-teal-400 to-emerald-500' },
  { id: 'anna',   name: 'Anna',           role: 'Manicure & Waxing',          emoji: '🌺', gradient: 'from-orange-400 to-amber-500' },
  { id: 'vivian', name: 'Vivian',         role: 'Lash & Brow Expert',         emoji: '👁️', gradient: 'from-red-400 to-rose-500' },
  { id: 'kenny',  name: 'Kenny',          role: 'Senior Nail Technician',     emoji: '⭐', gradient: 'from-gold-400 to-gold-500' },
];

const TIME_SLOTS = [
  '9:00 AM','9:30 AM','10:00 AM','10:30 AM','11:00 AM',
  '11:30 AM','12:00 PM','12:30 PM','1:00 PM','1:30 PM',
  '2:00 PM','2:30 PM','3:00 PM','3:30 PM','4:00 PM',
  '4:30 PM','5:00 PM','5:30 PM','6:00 PM',
];

const STEPS = ['Service', 'Staff', 'Date & Time', 'Your Info', 'Confirm'];

// Group services by category for the service picker
const BOOKING_CATS = categories.filter((c) => c.id !== 'all');

export default function BookingPage({ preselectedServiceId, onBack }) {
  const preselected = preselectedServiceId
    ? services.find((s) => s.id === preselectedServiceId)
    : null;

  const [step, setStep] = useState(preselected ? 1 : 0);
  const [searchQ, setSearchQ] = useState('');
  const [form, setForm] = useState({
    serviceId: preselected ? preselected.id : null,
    staff: 'any',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // Scroll top on mount
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);

  const update = (field, val) => setForm((f) => ({ ...f, [field]: val }));

  const canNext = () => {
    if (step === 0) return form.serviceId !== null;
    if (step === 1) return true;
    if (step === 2) return form.date !== '' && form.time !== '';
    if (step === 3) return form.name.trim() !== '' && form.phone.trim() !== '';
    return true;
  };

  const selectedService = form.serviceId ? services.find((s) => s.id === form.serviceId) : null;
  const selectedStaff   = staffMembers.find((s) => s.id === form.staff);

  const filteredServices = searchQ.trim()
    ? services.filter((s) =>
        s.name.toLowerCase().includes(searchQ.toLowerCase()) ||
        s.variant.toLowerCase().includes(searchQ.toLowerCase())
      )
    : services;

  if (submitted) {
    return (
      <div className="min-h-screen bg-blush-gradient flex flex-col">
        <BookingNav onBack={onBack} />
        <div className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="bg-white rounded-3xl shadow-luxury p-8 max-w-md w-full text-center animate-scale-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blush-400 to-blush-600 flex items-center justify-center mx-auto mb-5 shadow-glow">
              <CheckCircle size={36} className="text-white" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
            <p className="font-sans text-gray-400 text-sm mb-6 leading-relaxed">
              Thank you, <strong className="text-gray-700">{form.name}</strong>! We'll contact you at{' '}
              <strong className="text-gray-700">{form.phone}</strong> to confirm your appointment.
            </p>

            <div className="bg-blush-50 rounded-2xl p-4 text-left space-y-2.5 mb-6 border border-blush-100">
              {[
                ['Service', selectedService ? `${selectedService.name}${selectedService.variant ? ` — ${selectedService.variant}` : ''}` : ''],
                ['Price', selectedService?.price],
                ['Staff', `${selectedStaff?.emoji} ${selectedStaff?.name}`],
                ['Date', form.date ? new Date(form.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : ''],
                ['Time', form.time],
              ].map(([label, val]) => val ? (
                <div key={label} className="flex justify-between items-center gap-3">
                  <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide flex-shrink-0">{label}</span>
                  <span className="font-sans font-semibold text-gray-800 text-sm text-right">{val}</span>
                </div>
              ) : null)}
            </div>

            <div className="flex gap-3">
              <button onClick={onBack} className="btn-luxury-outline flex-1 py-3">
                Back to Home
              </button>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setStep(0);
                  setForm({ serviceId: null, staff: 'any', date: '', time: '', name: '', phone: '', email: '', notes: '' });
                }}
                className="btn-luxury flex-1 py-3"
              >
                Book Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blush-gradient flex flex-col">
      <BookingNav onBack={onBack} />

      <div className="flex-1 max-w-2xl w-full mx-auto px-4 sm:px-6 py-8">
        {/* Hero text */}
        <div className="text-center mb-8">
          <p className="font-script text-blush-500 text-2xl">Reserve Your Spot</p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mt-1 mb-2">
            Book an Appointment
          </h1>
          <p className="font-sans text-gray-400 text-sm">
            47 Broad St, Bridgewater · (508) 279-3221
          </p>
        </div>

        {/* Step progress */}
        <StepBar current={step} steps={STEPS} />

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-luxury border border-blush-50 overflow-hidden mt-6">
          {/* Step 0: Service */}
          {step === 0 && (
            <div className="animate-fade-up">
              <div className="px-5 pt-5 pb-3 border-b border-gray-50">
                <h2 className="font-serif text-xl font-bold text-gray-900 flex items-center gap-2 mb-3">
                  <Sparkles size={20} className="text-blush-500" /> Choose Your Service
                </h2>
                {/* Search */}
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-blush-400 pointer-events-none z-10 flex items-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                    </svg>
                  </span>
                  <input
                    type="text"
                    value={searchQ}
                    onChange={(e) => setSearchQ(e.target.value)}
                    placeholder="Search services..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-blush-200 bg-blush-50/60 text-sm font-sans text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blush-400 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="overflow-y-auto max-h-[50vh] divide-y divide-gray-50">
                {searchQ.trim() ? (
                  /* Flat filtered list */
                  filteredServices.length > 0 ? filteredServices.map((svc) => (
                    <ServiceRow key={svc.id} svc={svc} selected={form.serviceId === svc.id} onSelect={() => update('serviceId', svc.id)} />
                  )) : (
                    <div className="py-12 text-center text-gray-400 font-sans text-sm">No services match your search.</div>
                  )
                ) : (
                  /* Grouped by category */
                  BOOKING_CATS.map((cat) => {
                    const catServices = filteredServices.filter((s) => s.cat === cat.id);
                    if (!catServices.length) return null;
                    return (
                      <div key={cat.id}>
                        <div className="px-5 py-2.5 bg-gray-50 flex items-center gap-2 sticky top-0 z-10 border-b border-gray-100">
                          <span className="text-base">{cat.emoji}</span>
                          <span className="font-sans font-bold text-gray-600 text-xs uppercase tracking-widest">{cat.label}</span>
                        </div>
                        {catServices.map((svc) => (
                          <ServiceRow key={svc.id} svc={svc} selected={form.serviceId === svc.id} onSelect={() => update('serviceId', svc.id)} />
                        ))}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* Step 1: Staff */}
          {step === 1 && (
            <div className="p-5 animate-fade-up">
              <h2 className="font-serif text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                <User size={20} className="text-blush-500" /> Select Your Technician
              </h2>
              <p className="font-sans text-gray-400 text-xs mb-5">Choose a preferred technician or let us assign the next available.</p>

              <div className="space-y-3">
                {/* Any Available — full width */}
                <StaffCard staff={staffMembers[0]} selected={form.staff === 'any'} onSelect={() => update('staff', 'any')} fullWidth />
                {/* Others — 2 col grid */}
                <div className="grid grid-cols-2 gap-3">
                  {staffMembers.slice(1).map((s) => (
                    <StaffCard key={s.id} staff={s} selected={form.staff === s.id} onSelect={() => update('staff', s.id)} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <div className="p-5 animate-fade-up">
              <h2 className="font-serif text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-xl">📅</span> Select Date &amp; Time
              </h2>

              <CustomCalendar value={form.date} onChange={(d) => update('date', d)} />

              <div className="mt-5">
                <p className="font-sans font-semibold text-gray-700 text-sm mb-3">
                  Choose a Time {form.date && <span className="text-blush-400 font-normal">for {new Date(form.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>}
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((t) => (
                    <button
                      key={t}
                      onClick={() => update('time', t)}
                      className={`py-2.5 rounded-xl text-xs font-sans font-semibold transition-all duration-200 border ${
                        form.time === t
                          ? 'bg-blush-500 text-white border-blush-500 shadow-glow'
                          : 'bg-white border-gray-100 text-gray-600 hover:border-blush-300 hover:bg-blush-50'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Contact Info */}
          {step === 3 && (
            <div className="p-5 animate-fade-up">
              <h2 className="font-serif text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <User size={20} className="text-blush-500" /> Your Information
              </h2>
              <div className="space-y-4">
                <FormField label="Full Name *" icon={<User size={16} />}>
                  <input type="text" placeholder="Your full name" value={form.name} onChange={(e) => update('name', e.target.value)}
                    className="flex-1 py-3.5 pr-4 bg-transparent text-sm font-sans text-gray-800 placeholder-gray-400 focus:outline-none border-none" />
                </FormField>
                <FormField label="Phone Number *" icon={<Phone size={16} />}>
                  <input type="tel" placeholder="(508) 000-0000" value={form.phone} onChange={(e) => update('phone', e.target.value)}
                    className="flex-1 py-3.5 pr-4 bg-transparent text-sm font-sans text-gray-800 placeholder-gray-400 focus:outline-none border-none" />
                </FormField>
                <FormField label="Email (optional)" icon={<Mail size={16} />}>
                  <input type="email" placeholder="your@email.com" value={form.email} onChange={(e) => update('email', e.target.value)}
                    className="flex-1 py-3.5 pr-4 bg-transparent text-sm font-sans text-gray-800 placeholder-gray-400 focus:outline-none border-none" />
                </FormField>
                <div>
                  <label className="block font-sans font-semibold text-gray-600 text-xs uppercase tracking-wide mb-2">Special Requests</label>
                  <textarea
                    placeholder="Any special requests or notes..."
                    value={form.notes}
                    onChange={(e) => update('notes', e.target.value)}
                    rows={3}
                    className="input-luxury resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Confirm */}
          {step === 4 && (
            <div className="p-5 animate-fade-up">
              <h2 className="font-serif text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <CheckCircle size={20} className="text-blush-500" /> Review &amp; Confirm
              </h2>
              <div className="bg-blush-50 rounded-2xl p-4 space-y-3 border border-blush-100 mb-4">
                {[
                  ['Service', selectedService ? `${selectedService.name}${selectedService.variant ? ` — ${selectedService.variant}` : ''}` : ''],
                  ['Price', selectedService?.price],
                  ['Staff', `${selectedStaff?.emoji} ${selectedStaff?.name}`],
                  ['Date', form.date ? new Date(form.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' }) : ''],
                  ['Time', form.time],
                  ['Name', form.name],
                  ['Phone', form.phone],
                ].map(([label, val]) => val ? (
                  <div key={label} className="flex justify-between items-center gap-3">
                    <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide flex-shrink-0">{label}</span>
                    <span className="font-sans font-semibold text-gray-800 text-sm text-right">{val}</span>
                  </div>
                ) : null)}
              </div>
              <div className="flex items-center gap-2 text-xs font-sans text-gray-400 mb-1">
                <Star size={11} className="text-gold-400 fill-gold-400" />
                We'll call to confirm your appointment within 1 business hour.
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="px-5 pb-5 flex gap-3">
            {step > 0 && (
              <button onClick={() => setStep((s) => s - 1)} className="btn-luxury-outline flex-1 py-3">
                Back
              </button>
            )}
            {step < 4 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                disabled={!canNext()}
                className="flex-1 btn-luxury py-3 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
              >
                Continue
              </button>
            ) : (
              <button onClick={() => setSubmitted(true)} className="flex-1 btn-gold py-3">
                Confirm Appointment ✨
              </button>
            )}
          </div>
        </div>

        {/* Trust row */}
        <div className="flex items-center justify-center gap-6 mt-6 flex-wrap">
          {['Sanitized Tools', 'Licensed Staff', 'Walk-ins Welcome'].map((t) => (
            <div key={t} className="flex items-center gap-1.5 text-gray-400 text-xs font-sans">
              <Check size={12} className="text-blush-400" />
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Sub-components ────────────────────────────────────────────────────────────

function BookingNav({ onBack }) {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-blush-100 shadow-sm">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blush-500 hover:text-blush-700 transition-colors font-sans font-semibold text-sm"
        >
          <ArrowLeft size={18} />
          <span className="hidden sm:inline">Back to Home</span>
          <span className="sm:hidden">Back</span>
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blush-400 to-blush-600 flex items-center justify-center">
            <Sparkles size={13} className="text-white" />
          </div>
          <div>
            <p className="font-serif font-bold text-sm text-gray-900 leading-none">Stellar Nails</p>
            <p className="text-[10px] text-blush-400 tracking-widest font-sans leading-none mt-0.5">& SPA</p>
          </div>
        </div>
        <a href="tel:5082793221" className="text-xs font-sans font-semibold text-gray-500 hover:text-blush-500 transition-colors">
          (508) 279-3221
        </a>
      </div>
    </nav>
  );
}

function StepBar({ current, steps }) {
  return (
    <div className="flex items-start justify-between gap-0">
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <div className="flex flex-col items-center flex-shrink-0">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-sans transition-all duration-300 ${
              i < current ? 'bg-blush-500 text-white shadow-glow' :
              i === current ? 'bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-glow scale-110 ring-4 ring-blush-100' :
              'bg-gray-100 text-gray-400'
            }`}>
              {i < current ? '✓' : i + 1}
            </div>
            <span className={`text-center font-sans font-medium mt-1.5 leading-tight ${
              i === current ? 'text-blush-500' : 'text-gray-400'
            }`} style={{ fontSize: '10px', maxWidth: '52px' }}>
              {s}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`flex-1 h-0.5 mx-1 mt-4 rounded transition-all duration-500 ${i < current ? 'bg-blush-400' : 'bg-gray-200'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

const BADGE_STYLES = {
  Popular: 'bg-blush-100 text-blush-600',
  Luxury:  'bg-amber-50 text-amber-700',
  Premium: 'bg-purple-50 text-purple-600',
  VIP:     'bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700',
  Trending:'bg-emerald-50 text-emerald-600',
};

function ServiceRow({ svc, selected, onSelect }) {
  return (
    <button
      onClick={onSelect}
      className={`w-full flex items-center justify-between px-5 py-3.5 hover:bg-blush-50/60 transition-colors text-left group ${
        selected ? 'bg-blush-50' : ''
      }`}
    >
      <div className="flex-1 min-w-0 pr-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`font-sans font-semibold text-sm ${selected ? 'text-blush-700' : 'text-gray-800'}`}>
            {svc.name}
          </span>
          {svc.variant && (
            <span className="text-xs text-gray-400 font-sans">— {svc.variant}</span>
          )}
          {svc.badge && (
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${BADGE_STYLES[svc.badge] || 'bg-gray-100 text-gray-600'}`}>
              {svc.badge}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 mt-0.5">
          {svc.time && (
            <span className="text-xs text-gray-400 font-sans flex items-center gap-1">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              {svc.time}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        <span className="font-serif font-bold text-blush-600 text-base">{svc.price}</span>
        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          selected ? 'border-blush-500 bg-blush-500' : 'border-gray-300 group-hover:border-blush-300'
        }`}>
          {selected && <Check size={11} className="text-white" strokeWidth={3} />}
        </div>
      </div>
    </button>
  );
}

function StaffCard({ staff, selected, onSelect, fullWidth }) {
  if (fullWidth) {
    return (
      <button onClick={onSelect} className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200 text-left ${
        selected ? 'border-blush-400 bg-blush-50/80' : 'border-gray-100 hover:border-blush-200 bg-gray-50/50'
      }`}>
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${staff.gradient} flex items-center justify-center text-xl flex-shrink-0 shadow-sm`}>
          {staff.emoji}
        </div>
        <div className="flex-1">
          <p className="font-sans font-bold text-gray-800 text-sm">{staff.name}</p>
          <p className="font-sans text-gray-400 text-xs mt-0.5">{staff.role}</p>
        </div>
        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
          selected ? 'border-blush-500 bg-blush-500' : 'border-gray-300'
        }`}>
          {selected && <Check size={10} className="text-white" strokeWidth={3} />}
        </div>
      </button>
    );
  }
  return (
    <button onClick={onSelect} className={`flex flex-col items-center gap-2.5 p-4 rounded-2xl border-2 transition-all duration-200 text-center w-full ${
      selected ? 'border-blush-400 bg-blush-50/80 shadow-sm' : 'border-gray-100 hover:border-blush-200 bg-white'
    }`}>
      <div className="relative">
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${staff.gradient} flex items-center justify-center text-2xl shadow-sm`}>
          {staff.emoji}
        </div>
        {selected && (
          <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-blush-500 border-2 border-white flex items-center justify-center">
            <Check size={10} className="text-white" strokeWidth={3} />
          </div>
        )}
      </div>
      <div>
        <p className="font-sans font-bold text-gray-800 text-sm leading-tight">{staff.name}</p>
        <p className="font-sans text-gray-400 text-xs mt-0.5 leading-tight">{staff.role}</p>
      </div>
    </button>
  );
}

function FormField({ label, icon, children }) {
  return (
    <div>
      <label className="block font-sans font-semibold text-gray-600 text-xs uppercase tracking-wide mb-1.5">{label}</label>
      <div className="flex items-center border border-blush-200 rounded-2xl bg-white overflow-hidden focus-within:border-blush-400 focus-within:shadow-sm transition-all duration-200">
        <span className="pl-4 pr-2 text-blush-400 flex-shrink-0 flex items-center">{icon}</span>
        {children}
      </div>
    </div>
  );
}
