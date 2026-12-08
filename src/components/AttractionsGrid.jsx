import React from 'react';
import { Star, Clock, MapPin, ArrowUpRight } from 'lucide-react';
import { REGIONS } from '../data/travelData';

export default function AttractionsGrid({
  attractions,
  selectedRegion,
  onRegionChange,
  currency,
  fxRate,
  onSelectAttraction
}) {
  const formatPrice = (priceUSD) => {
    if (currency === 'ZAR') {
      return `R ${(priceUSD * fxRate).toLocaleString('en-ZA', { maximumFractionDigits: 0 })}`;
    }
    return `$${priceUSD.toLocaleString('en-US')}`;
  };

  return (
    <section id="attractions" className="py-16 md:py-20 bg-bg-canvas">
      <div className="max-w-6xl mx-auto px-6 space-y-10">
        {/* Section Header & Region Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">
              Curated Expeditions
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-text-heading">
              Featured Safaris &amp; Attractions
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {REGIONS.map((region) => {
              const active = selectedRegion === region;
              return (
                <button
                  key={region}
                  onClick={() => onRegionChange(region)}
                  className={`px-4 py-2 rounded-pill text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-brand-primary text-text-inverse shadow-md'
                      : 'bg-bg-surface-card text-text-body border border-border-subtle hover:text-text-heading'
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Attraction Cards Grid */}
        {attractions.length === 0 ? (
          <div className="p-12 rounded-lg bg-bg-surface-card border border-border-subtle text-center space-y-2">
            <p className="font-heading text-lg font-bold text-text-heading">
              No expeditions match your search
            </p>
            <p className="text-sm text-text-body">
              Try clearing your destination filter or selecting &ldquo;All&rdquo; regions.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-card-gap">
            {attractions.map((item) => (
              <div
                key={item.id}
                className="group rounded-lg bg-bg-surface-card border border-border-subtle overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                {/* Card Image & Floating Badge */}
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-neutral-obsidian-900">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-pill bg-bg-canvas/85 backdrop-blur-xs text-[11px] font-bold text-text-heading border border-border-subtle">
                      {item.badge}
                    </span>
                  </div>

                  {/* Card Details */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs text-text-body">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} className="text-brand-primary" />
                        {item.location}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-status-rating">
                        <Star size={13} className="fill-status-rating" />
                        {item.rating.toFixed(1)} ({item.reviewsCount})
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-bold text-text-heading leading-snug">
                      {item.title}
                    </h3>

                    <div className="inline-flex items-center gap-1.5 text-xs text-text-body">
                      <Clock size={13} className="text-brand-primary" />
                      <span>{item.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Price & Book CTA Footer */}
                <div className="px-5 py-4 border-t border-border-subtle flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-text-body">From</p>
                    <p className="font-heading text-lg font-extrabold text-text-heading">
                      {formatPrice(item.priceUSD)}{' '}
                      <span className="text-xs font-normal text-text-body">/ person</span>
                    </p>
                  </div>

                  <button
                    onClick={() => onSelectAttraction(item)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-pill bg-brand-primary hover:bg-brand-primary-hover text-text-inverse text-xs font-bold uppercase tracking-wider shadow-sm cursor-pointer transition-all"
                  >
                    <span>Book Now</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
