import React, { useState } from 'react';
import { Calendar, User, Phone, Mail, CheckCircle, Sparkles, Check } from 'lucide-react';

const serviceOptions = [
  'Basic Pedicure (Regular) — $38',
  'Basic Pedicure (Gel) — $50',
  'Honey Spa Pedicure (Regular) — $52',
  'Honey Spa Pedicure (Gel) — $62',
  'Deluxe Pedicure (Regular) — $55',
  'Deluxe Pedicure (Gel) — $65',
  'Oxygen Pedicure — $69/$79',
  'Collagen Pedicure — $69/$79',
  'Volcano Pedicure — $69/$79',
  'Luxury Detox Pedicure — $69/$79',
  'Premier Pedicure — $73/$83',
  'Luxury Tropical Pedicure — $79/$89',
  'VIP Honey Milk Pedicure — $85/$95',
  'Basic Manicure (Regular) — $22',
  'Basic Manicure (Gel) — $39',
  'Deluxe Manicure (Regular) — $30',
  'Deluxe Manicure (Gel) — $45',
  'Gel X — $55',
  'Acrylic Fullset / Fill',
  'Dipping Powder',
  'Eyelash Extensions',
  'Eyebrow Tinting',
  'Waxing Service',
];

const staffMembers = [
  { id: 'any', name: 'Any Available', role: 'First Available Technician', emoji: '✨', gradient: 'from-blush-300 to-blush-500' },
  { id: 'adele', name: 'Adele', role: 'Nail Specialist', emoji: '💅', gradient: 'from-pink-400 to-rose-500' },
  { id: 'lyn', name: 'Lyn', role: 'Spa & Pedicure Expert', emoji: '🌸', gradient: 'from-purple-400 to-violet-500' },
  { id: 'rachel', name: 'Rachel', role: 'Gel & Acrylic Artist', emoji: '💎', gradient: 'from-blue-400 to-indigo-500' },
  { id: 'amanda', name: 'Amanda', role: 'Nail Art Specialist', emoji: '🎨', gradient: 'from-teal-400 to-emerald-500' },
  { id: 'anna', name: 'Anna', role: 'Manicure & Waxing', emoji: '🌺', gradient: 'from-orange-400 to-amber-500' },
  { id: 'vivian', name: 'Vivian', role: 'Lash & Brow Expert', emoji: '👁️', gradient: 'from-red-400 to-rose-500' },
  { id: 'kenny', name: 'Kenny', role: 'Senior Nail Technician', emoji: '⭐', gradient: 'from-gold-400 to-gold-500' },
];

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM',
  '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM',
  '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM',
];

const steps = ['Service', 'Staff', 'Date & Time', 'Your Info', 'Confirm'];

export default function Booking() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    service: '',
    staff: 'any',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (field, val) => setForm((f) => ({ ...f, [field]: val }));

  const canNext = () => {
    if (step === 0) return form.service !== '';
    if (step === 1) return true; // staff always has default
    if (step === 2) return form.date !== '' && form.time !== '';
    if (step === 3) return form.name !== '' && form.phone !== '';
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  const selectedStaff = staffMembers.find((s) => s.id === form.staff);

  if (submitted) {
    return (
      <section id="booking" className="py-16 md:py-24 bg-blush-gradient">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center animate-scale-in">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-blush-400 to-blush-600 flex items-center justify-center mx-auto mb-6 shadow-glow">
            <CheckCircle size={36} className="text-white" />
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-gray-900 mb-3">Booking Confirmed!</h2>
          <p className="font-sans text-gray-500 mb-6 leading-relaxed text-sm md:text-base">
            Thank you, <strong>{form.name}</strong>! Your appointment has been received.
            We'll confirm via phone shortly.
          </p>
          <div className="glass rounded-2xl p-4 md:p-5 border border-blush-100 mb-6 text-left space-y-2.5">
            <div className="flex justify-between">
              <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide">Service</span>
              <span className="font-sans font-semibold text-gray-800 text-sm text-right max-w-[180px]">{form.service.split(' — ')[0]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide">Staff</span>
              <span className="font-sans font-semibold text-gray-800 text-sm">{selectedStaff?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide">Date</span>
              <span className="font-sans font-semibold text-gray-800 text-sm">{form.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide">Time</span>
              <span className="font-sans font-semibold text-gray-800 text-sm">{form.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide">Contact</span>
              <span className="font-sans font-semibold text-gray-800 text-sm">{form.phone}</span>
            </div>
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              setStep(0);
              setForm({ service: '', staff: 'any', date: '', time: '', name: '', phone: '', email: '', notes: '' });
            }}
            className="btn-luxury-outline"
          >
            Book Another
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-16 md:py-24 bg-blush-gradient relative overflow-hidden">
      <div className="absolute -top-32 right-0 w-96 h-96 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #e04d90, transparent)' }} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12 reveal">
          <p className="font-script text-blush-400 text-2xl md:text-3xl mb-2">Reserve Your Spot</p>
          <div className="divider-gold" />
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
            Book an Appointment
          </h2>
          <p className="font-sans text-gray-500 text-base md:text-lg">
            Schedule your luxury nail experience in just a few easy steps.
          </p>
        </div>

        {/* Progress steps — scrollable on mobile */}
        <div className="flex items-start justify-center mb-8 md:mb-10 overflow-x-auto pb-2 gap-0">
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className={`w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center text-xs md:text-sm font-sans font-bold transition-all duration-300 ${
                    i < step
                      ? 'bg-blush-500 text-white shadow-glow'
                      : i === step
                      ? 'bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-glow scale-110'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {i < step ? '✓' : i + 1}
                </div>
                <p className={`text-xs font-sans mt-1.5 font-medium whitespace-nowrap ${i === step ? 'text-blush-500' : 'text-gray-400'}`}>
                  {s}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-1.5 mb-4 mt-4 rounded transition-all duration-500 min-w-[16px] max-w-[40px] ${i < step ? 'bg-blush-400' : 'bg-gray-200'}`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Form card */}
        <div className="bg-white rounded-3xl shadow-luxury border border-blush-50 p-5 sm:p-8 reveal">

          {/* Step 0: Service */}
          {step === 0 && (
            <div className="animate-fade-up">
              <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <Sparkles size={20} className="text-blush-500" /> Choose Your Service
              </h3>
              <div className="grid gap-2 max-h-72 md:max-h-80 overflow-y-auto pr-1 -mr-1">
                {serviceOptions.map((svc) => (
                  <button
                    key={svc}
                    onClick={() => update('service', svc)}
                    className={`text-left px-4 py-3 rounded-2xl border font-sans text-sm transition-all duration-200 flex items-center justify-between gap-2 ${
                      form.service === svc
                        ? 'border-blush-400 bg-blush-50 text-blush-700 font-semibold'
                        : 'border-gray-100 hover:border-blush-200 hover:bg-blush-50/40 text-gray-600'
                    }`}
                  >
                    <span>{svc}</span>
                    {form.service === svc && (
                      <div className="w-5 h-5 rounded-full bg-blush-500 flex items-center justify-center flex-shrink-0">
                        <Check size={11} className="text-white" strokeWidth={3} />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Select Staff */}
          {step === 1 && (
            <div className="animate-fade-up">
              <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
                <User size={20} className="text-blush-500" /> Select Your Technician
              </h3>
              <p className="font-sans text-gray-400 text-xs mb-5">Choose a preferred staff member or let us assign the next available technician.</p>

              <div className="grid grid-cols-1 gap-3">
                {/* "Any Available" — full width hero card */}
                <button
                  onClick={() => update('staff', 'any')}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200 ${
                    form.staff === 'any'
                      ? 'border-blush-400 bg-gradient-to-r from-blush-50 to-pink-50'
                      : 'border-gray-100 hover:border-blush-200 bg-gray-50/50'
                  }`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blush-300 to-blush-500 flex items-center justify-center text-xl flex-shrink-0 shadow-sm">
                    ✨
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-sans font-bold text-gray-800 text-sm">Any Available Technician</p>
                    <p className="font-sans text-gray-400 text-xs">First available — fastest booking</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                    form.staff === 'any' ? 'border-blush-500 bg-blush-500' : 'border-gray-300'
                  }`}>
                    {form.staff === 'any' && <Check size={13} className="text-white" strokeWidth={3} />}
                  </div>
                </button>

                {/* Staff grid — 2 columns */}
                <div className="grid grid-cols-2 gap-3">
                  {staffMembers.slice(1).map((staff) => (
                    <button
                      key={staff.id}
                      onClick={() => update('staff', staff.id)}
                      className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-200 text-center ${
                        form.staff === staff.id
                          ? 'border-blush-400 bg-gradient-to-b from-blush-50 to-pink-50 shadow-sm'
                          : 'border-gray-100 hover:border-blush-200 bg-white hover:bg-blush-50/30'
                      }`}
                    >
                      {/* Avatar */}
                      <div className="relative">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${staff.gradient} flex items-center justify-center text-2xl shadow-sm`}>
                          {staff.emoji}
                        </div>
                        {form.staff === staff.id && (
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
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <div className="animate-fade-up">
              <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <Calendar size={20} className="text-blush-500" /> Select Date &amp; Time
              </h3>
              <div className="space-y-5">
                <div>
                  <label className="block font-sans font-medium text-gray-700 text-sm mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    min={minDate}
                    value={form.date}
                    onChange={(e) => update('date', e.target.value)}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label className="block font-sans font-medium text-gray-700 text-sm mb-2">
                    Preferred Time
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map((t) => (
                      <button
                        key={t}
                        onClick={() => update('time', t)}
                        className={`py-2.5 px-1 rounded-xl text-xs font-sans font-medium transition-all duration-200 border ${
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
            </div>
          )}

          {/* Step 3: Contact Info */}
          {step === 3 && (
            <div className="animate-fade-up">
              <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <User size={20} className="text-blush-500" /> Your Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block font-sans font-medium text-gray-700 text-sm mb-1.5">Full Name *</label>
                  <div className="relative">
                    <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-blush-400" />
                    <input
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      className="input-luxury pl-10"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-sans font-medium text-gray-700 text-sm mb-1.5">Phone Number *</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-blush-400" />
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      className="input-luxury pl-10"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-sans font-medium text-gray-700 text-sm mb-1.5">Email (optional)</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-blush-400" />
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className="input-luxury pl-10"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-sans font-medium text-gray-700 text-sm mb-1.5">Special Requests</label>
                  <textarea
                    placeholder="Any special requests or notes for your technician..."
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
            <div className="animate-fade-up">
              <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <CheckCircle size={20} className="text-blush-500" /> Review &amp; Confirm
              </h3>
              <div className="bg-blush-50 rounded-2xl p-4 md:p-5 space-y-3 mb-5">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide flex-shrink-0">Service</span>
                  <span className="font-sans font-semibold text-gray-800 text-sm text-right">{form.service.split(' — ')[0]}</span>
                </div>
                {form.service.includes('—') && (
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide">Price</span>
                    <span className="font-serif font-bold text-blush-600">{form.service.split('— ')[1]}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide">Staff</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm">{selectedStaff?.emoji}</span>
                    <span className="font-sans font-semibold text-gray-800 text-sm">{selectedStaff?.name}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide">Date</span>
                  <span className="font-sans font-semibold text-gray-800 text-sm">{form.date}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide">Time</span>
                  <span className="font-sans font-semibold text-gray-800 text-sm">{form.time}</span>
                </div>
                <div className="border-t border-blush-200 pt-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide">Name</span>
                    <span className="font-sans font-semibold text-gray-800 text-sm">{form.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wide">Phone</span>
                    <span className="font-sans font-semibold text-gray-800 text-sm">{form.phone}</span>
                  </div>
                </div>
              </div>
              <p className="text-xs font-sans text-gray-400 text-center">
                By confirming, you agree that we may contact you to verify your appointment.
              </p>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex gap-3 mt-6 md:mt-8">
            {step > 0 && (
              <button onClick={() => setStep((s) => s - 1)} className="btn-luxury-outline flex-1 py-3">
                Back
              </button>
            )}
            {step < 4 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                disabled={!canNext()}
                className="flex-1 btn-luxury py-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
              >
                Continue
              </button>
            ) : (
              <button onClick={handleSubmit} className="flex-1 btn-gold py-3">
                Confirm Appointment ✨
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
