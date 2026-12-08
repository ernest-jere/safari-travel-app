import React from 'react';
import { MapPin, Users, Search, ShieldCheck, Star } from 'lucide-react';
import { REGIONS } from '../data/travelData';

export default function HeroSearch({
  searchQuery,
  onSearchChange,
  selectedRegion,
  onRegionChange,
  guests,
  onGuestsChange
}) {
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    document.getElementById('attractions')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative py-16 md:py-24 overflow-hidden">
      {/* Safari Sunset Backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1709402606682-400133d92ab2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-canvas/60 via-bg-canvas/85 to-bg-canvas pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 space-y-10">
        {/* Headline & Trust Pill */}
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-bg-surface-card border border-border-subtle text-xs font-semibold text-text-heading">
            <Star size={14} className="text-status-rating fill-status-rating" />
            <span>4.9/5 Rated Across 1,400+ Verified Expeditions</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-heading tracking-tight leading-tight">
            Discover Untamed Safaris &amp; <span className="text-brand-primary">Global Escapes</span>
          </h1>

          <p className="font-body text-sm sm:text-base text-text-body leading-relaxed max-w-xl">
            Curated luxury game reserves, private coastal tours, and cultural expeditions with
            instant ZAR or USD booking confirmation.
          </p>
        </div>

        {/* Floating Destination Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="p-3 sm:p-4 rounded-lg bg-bg-surface-glass border border-border-subtle shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
        >
          {/* Destination Input */}
          <div className="md:col-span-5 flex items-center gap-3 px-3 py-2 rounded-sm bg-bg-canvas/50 border border-border-subtle">
            <MapPin size={18} className="text-brand-primary shrink-0" />
            <div className="w-full">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-text-body">
                Destination or Lodge
              </label>
              <input
                type="text"
                placeholder="Kruger, Serengeti, Kyoto, Italy..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-transparent text-sm font-medium text-text-heading placeholder:text-text-body/60 outline-none"
              />
            </div>
          </div>

          {/* Region Filter Select */}
          <div className="md:col-span-4 flex items-center gap-3 px-3 py-2 rounded-sm bg-bg-canvas/50 border border-border-subtle">
            <ShieldCheck size={18} className="text-brand-primary shrink-0" />
            <div className="w-full">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-text-body">
                Region
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => onRegionChange(e.target.value)}
                className="w-full bg-transparent text-sm font-medium text-text-heading outline-none cursor-pointer"
              >
                {REGIONS.map((reg) => (
                  <option key={reg} value={reg} className="bg-bg-surface-card text-text-heading">
                    {reg}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Guests Counter */}
          <div className="md:col-span-1 flex items-center gap-2 px-3 py-2 rounded-sm bg-bg-canvas/50 border border-border-subtle">
            <Users size={16} className="text-brand-primary shrink-0" />
            <div className="w-full">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-text-body">
                Guests
              </label>
              <input
                type="number"
                min="1"
                max="12"
                value={guests}
                onChange={(e) => onGuestsChange(Math.max(1, Number(e.target.value)))}
                className="w-full bg-transparent text-sm font-bold text-text-heading outline-none"
              />
            </div>
          </div>

          {/* Search CTA */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-pill bg-brand-primary hover:bg-brand-primary-hover text-text-inverse text-xs font-bold uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Search size={16} />
              <span>Explore</span>
            </button>
          </div>
        </form>

        {/* Platform Trust Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 border-t border-border-subtle">
          <div>
            <p className="font-heading text-2xl font-extrabold text-text-heading">45+</p>
            <p className="text-xs text-text-body">Private Reserves &amp; Destinations</p>
          </div>
          <div>
            <p className="font-heading text-2xl font-extrabold text-text-heading">12,500+</p>
            <p className="text-xs text-text-body">Global Travelers Hosted</p>
          </div>
          <div>
            <p className="font-heading text-2xl font-extrabold text-status-rating">4.9 ★</p>
            <p className="text-xs text-text-body">Verified Google Review Score</p>
          </div>
          <div>
            <p className="font-heading text-2xl font-extrabold text-brand-primary">24/7</p>
            <p className="text-xs text-text-body">Dedicated Safari Concierge</p>
          </div>
        </div>
      </div>
    </section>
  );
}
