import React from 'react';
import { MapPin, Star, ArrowRight, Compass, CheckCircle } from 'lucide-react';

const FEATURED_DESTINATIONS = [
  {
    region: 'Southern Africa',
    title: 'Kruger & Cape Winelands',
    count: '18 Expeditions',
    image:
      'https://images.unsplash.com/photo-1546455236-4a265ccfc4d7?q=80&w=436&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  },
  {
    region: 'East Africa',
    title: 'Serengeti & Masai Mara',
    count: '14 Expeditions',
    image:
      'https://images.unsplash.com/photo-1569691106162-cfdf73228d43?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  },
  {
    region: 'Asia',
    title: 'Kyoto & Northern Thailand',
    count: '8 Expeditions',
    image:
      'https://plus.unsplash.com/premium_photo-1693149386423-2e4e264712e5?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  },
  {
    region: 'Europe',
    title: 'Amalfi Coast & Swiss Alps',
    count: '5 Expeditions',
    image:
      'https://images.unsplash.com/photo-1648230122706-4494d7e1a661?q=80&w=463&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  }
];

const TRAVELER_REVIEWS = [
  {
    id: 1,
    name: 'Lerato Ndlovu',
    location: 'Johannesburg, South Africa',
    trip: 'Sabi Sands Private Big Five Safari',
    rating: 5,
    quote:
      'Paying directly in ZAR with zero hidden conversion fees made planning effortless. Our ranger tracked a leopard within the first hour.'
  },
  {
    id: 2,
    name: 'Marcus Vance',
    location: 'London, United Kingdom',
    trip: 'Serengeti Great Migration Camp',
    rating: 5,
    quote:
      'Every transfer, bush flight, and lodge check-in ran on clockwork. Easily the highest-standard expedition operator we have booked with.'
  },
  {
    id: 3,
    name: 'Anika van der Merwe',
    location: 'Cape Town, South Africa',
    trip: 'Okavango Delta Mokoro & Sunset Cruise',
    rating: 5,
    quote:
      'The 24/7 concierge adjusted our departure date in minutes when our flight shifted. Truly bespoke service from start to finish.'
  }
];

export default function DestinationsAndReviews({ onSelectRegion }) {
  const handleExploreRegion = (region) => {
    onSelectRegion(region);
    document.getElementById('attractions')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Regional Destinations Section */}
      <section id="destinations" className="py-16 md:py-20 bg-bg-surface-card border-y border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">
                Explore By Region
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-text-heading">
                Iconic Regions &amp; Reserves
              </h2>
            </div>
            <p className="font-body text-sm text-text-body max-w-md">
              Select a region to filter our vetted lodges, private game drives, and cultural escapes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-card-gap">
            {FEATURED_DESTINATIONS.map((dest) => (
              <button
                key={dest.region}
                onClick={() => handleExploreRegion(dest.region)}
                className="group relative h-72 rounded-lg overflow-hidden border border-border-subtle text-left cursor-pointer shadow-md"
              >
                <img
                  src={dest.image}
                  alt={dest.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-obsidian-950/90 via-neutral-obsidian-950/35 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-pill bg-bg-canvas/85 text-[10px] font-bold uppercase tracking-wider text-text-heading">
                    <MapPin size={11} className="text-brand-primary" />
                    {dest.count}
                  </span>
                  <h3 className="font-heading text-lg font-extrabold text-neutral-white leading-snug">
                    {dest.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary group-hover:translate-x-1 transition-transform">
                    <span>Filter Region</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Traveler Reviews Section */}
      <section id="reviews" className="py-16 md:py-20 bg-bg-canvas">
        <div className="max-w-6xl mx-auto px-6 space-y-10">
          <div className="max-w-xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">
              Traveler Stories
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-text-heading">
              Trusted by Global Explorers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-card-gap">
            {TRAVELER_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="p-6 rounded-lg bg-bg-surface-card border border-border-subtle flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-status-rating">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} size={15} className="fill-status-rating" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-primary">
                      <CheckCircle size={12} />
                      Verified Booking
                    </span>
                  </div>

                  <p className="font-body text-sm text-text-body leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-border-subtle">
                  <p className="font-heading text-sm font-bold text-text-heading">{review.name}</p>
                  <p className="text-xs text-text-body">{review.location}</p>
                  <p className="text-[11px] font-semibold text-brand-primary mt-1">{review.trip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-bg-surface-card border-t border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-primary text-text-inverse flex items-center justify-center">
              <Compass size={18} />
            </div>
            <span className="font-heading text-lg font-extrabold text-text-heading">
              Voya<span className="text-brand-primary">Safari</span>
            </span>
          </a>

          <p className="font-body text-xs text-text-body text-center sm:text-right">
            © {new Date().getFullYear()} VoyaSafari Expeditions. Instant ZAR &amp; USD Safari Concierge.
          </p>
        </div>
      </footer>
    </>
  );
}
