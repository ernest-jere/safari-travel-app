import React, { useState } from 'react';
import { X, Calendar, Users, MapPin, ShieldCheck, CheckCircle2, Star } from 'lucide-react';

export default function BookingModal({
  attraction,
  guests,
  currency,
  fxRate,
  onClose
}) {
  const [guestCount, setGuestCount] = useState(guests || 2);
  const [travelDate, setTravelDate] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!attraction) return null;

  const formatPrice = (priceUSD) => {
    if (currency === 'ZAR') {
      return `R ${(priceUSD * fxRate).toLocaleString('en-ZA', { maximumFractionDigits: 0 })}`;
    }
    return `$${priceUSD.toLocaleString('en-US')}`;
  };

  const totalUSD = attraction.priceUSD * guestCount;

  const handleConfirm = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-obsidian-950/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg rounded-lg bg-bg-surface-glass border border-border-subtle shadow-2xl overflow-hidden">
        {/* Top Close Button */}
        <button
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-pill bg-bg-canvas/85 border border-border-subtle flex items-center justify-center text-text-heading hover:border-brand-primary transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>

        {submitted ? (
          <div className="p-8 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-pill bg-brand-primary/15 text-brand-primary flex items-center justify-center">
              <CheckCircle2 size={32} />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">
                Reservation Confirmed
              </span>
              <h3 className="font-heading text-2xl font-extrabold text-text-heading">
                Your Safari Is Locked In!
              </h3>
              <p className="font-body text-sm text-text-body max-w-sm mx-auto">
                We have sent your itinerary for{' '}
                <span className="font-semibold text-text-heading">{attraction.title}</span> (
                {guestCount} {guestCount === 1 ? 'guest' : 'guests'}) to{' '}
                <span className="font-semibold text-text-heading">{email}</span>.
              </p>
            </div>

            <div className="p-4 rounded-sm bg-bg-surface-card border border-border-subtle text-xs text-text-body flex items-center justify-between">
              <span>Total Paid ({currency})</span>
              <span className="font-heading text-base font-extrabold text-text-heading">
                {formatPrice(totalUSD)}
              </span>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 px-6 rounded-pill bg-brand-primary hover:bg-brand-primary-hover text-text-inverse text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer transition-all"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            {/* Header Banner */}
            <div className="relative h-40 w-full bg-neutral-obsidian-900">
              <img
                src={attraction.image}
                alt={attraction.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-obsidian-950/90 via-neutral-obsidian-950/40 to-transparent" />
              <div className="absolute bottom-4 left-6 right-14 space-y-1">
                <div className="flex items-center gap-3 text-xs text-neutral-white/90">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={13} className="text-brand-primary" />
                    {attraction.location}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-status-rating">
                    <Star size={13} className="fill-status-rating" />
                    {attraction.rating.toFixed(1)}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-extrabold text-neutral-white leading-snug">
                  {attraction.title}
                </h3>
              </div>
            </div>

            {/* Booking Form */}
            <form onSubmit={handleConfirm} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-sm bg-bg-surface-card border border-border-subtle">
                  <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-text-body mb-1">
                    <Calendar size={12} className="text-brand-primary" />
                    Departure Date
                  </label>
                  <input
                    type="date"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-text-heading outline-none"
                  />
                </div>

                <div className="p-3 rounded-sm bg-bg-surface-card border border-border-subtle">
                  <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-text-body mb-1">
                    <Users size={12} className="text-brand-primary" />
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    required
                    value={guestCount}
                    onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value)))}
                    className="w-full bg-transparent text-sm font-bold text-text-heading outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-sm bg-bg-surface-card border border-border-subtle">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-text-body mb-1">
                    Lead Traveler Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Thabo Mokoena"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-text-heading placeholder:text-text-body/50 outline-none"
                  />
                </div>

                <div className="p-3 rounded-sm bg-bg-surface-card border border-border-subtle">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-text-body mb-1">
                    Confirmation Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="traveler@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-text-heading placeholder:text-text-body/50 outline-none"
                  />
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="p-4 rounded-sm bg-bg-surface-card border border-border-subtle flex items-center justify-between">
                <div>
                  <p className="text-xs text-text-body">
                    {formatPrice(attraction.priceUSD)} × {guestCount}{' '}
                    {guestCount === 1 ? 'guest' : 'guests'}
                  </p>
                  <p className="inline-flex items-center gap-1 text-[11px] text-brand-primary font-semibold mt-0.5">
                    <ShieldCheck size={13} />
                    Free cancellation up to 48 hrs before departure
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-text-body">
                    Total ({currency})
                  </p>
                  <p className="font-heading text-xl font-extrabold text-text-heading">
                    {formatPrice(totalUSD)}
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-pill bg-brand-primary hover:bg-brand-primary-hover text-text-inverse text-xs font-bold uppercase tracking-wider shadow-lg cursor-pointer transition-all"
              >
                Confirm Instant Booking
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
