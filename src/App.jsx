import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import HeroSearch from './components/HeroSearch';
import AttractionsGrid from './components/AttractionsGrid';
import DestinationsAndReviews from './components/DestinationsAndReviews';
import BookingModal from './components/BookingModal';
import { ATTRACTIONS } from './data/travelData';

const USD_TO_ZAR_RATE = 18.25;

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [currency, setCurrency] = useState('ZAR');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [guests, setGuests] = useState(2);
  const [selectedAttraction, setSelectedAttraction] = useState(null);

  // Sync .dark class on <html> so your Tailwind v4 .dark CSS variables switch automatically
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const filteredAttractions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ATTRACTIONS.filter((item) => {
      const matchesRegion = selectedRegion === 'All' || item.region === selectedRegion;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.region.toLowerCase().includes(query);
      return matchesRegion && matchesQuery;
    });
  }, [searchQuery, selectedRegion]);

  return (
    <div className="min-h-screen bg-bg-canvas text-text-body font-body antialiased selection:bg-brand-primary selection:text-text-inverse">
      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        currency={currency}
        onToggleCurrency={() => setCurrency((prev) => (prev === 'ZAR' ? 'USD' : 'ZAR'))}
      />

      <main>
        <HeroSearch
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedRegion={selectedRegion}
          onRegionChange={setSelectedRegion}
          guests={guests}
          onGuestsChange={setGuests}
        />

        <AttractionsGrid
          attractions={filteredAttractions}
          selectedRegion={selectedRegion}
          onRegionChange={setSelectedRegion}
          currency={currency}
          fxRate={USD_TO_ZAR_RATE}
          onSelectAttraction={setSelectedAttraction}
        />

        <DestinationsAndReviews onSelectRegion={setSelectedRegion} />
      </main>

      <BookingModal
        attraction={selectedAttraction}
        guests={guests}
        currency={currency}
        fxRate={USD_TO_ZAR_RATE}
        onClose={() => setSelectedAttraction(null)}
      />
    </div>
  );
}
