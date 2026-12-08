export const REGIONS = ['All', 'Southern Africa', 'East Africa', 'Europe', 'Asia'];

export const ATTRACTIONS = [
  {
    id: 1,
    title: 'Kruger Private Reserve Big 5 Safari',
    location: 'Mpumalanga, South Africa',
    region: 'Southern Africa',
    duration: '4 Days / 3 Nights',
    rating: 4.9,
    reviewsCount: 318,
    priceUSD: 680,
    badge: 'Top Rated Safari',
    image: 'https://images.unsplash.com/photo-1667903717737-912ad0faeccf?q=80&w=492&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  },
  {
    id: 2,Serengeti, Tanzania,
    title: 'Serengeti Great Migration Luxury Camp',
    location: '',
    region: 'East Africa',
    duration: '5 Days / 4 Nights',
    rating: 4.9,
    reviewsCount: 245,
    priceUSD: 1150,
    badge: 'Seasonal Highlight',
    image: 'https://images.unsplash.com/photo-1707410463046-50994d863cb7?q=80&w=884&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  },
  {
    id: 3,
    title: 'Cape Peninsula & Winelands Private Tour',
    location: 'Cape Town, South Africa',
    region: 'Southern Africa',
    duration: '3 Days / 2 Nights',
    rating: 4.8,
    reviewsCount: 412,
    priceUSD: 420,
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1581596326467-be575967dbfa?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  },
  {
    id: 4,
    title: 'Amalfi Coast & Capri Cliffside Escape',
    location: 'Positano, Italy',
    region: 'Europe',
    duration: '6 Days / 5 Nights',
    rating: 4.8,
    reviewsCount: 189,
    priceUSD: 1390,
    badge: 'Coastal Luxury',
    image: 'https://plus.unsplash.com/premium_photo-1677359734743-231e33b5c7d3?q=80&w=460&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  },
  {
    id: 5,
    title: 'Kyoto Bamboo Forest & Ryokan Retreat',
    location: 'Kyoto, Japan',
    region: 'Asia',
    duration: '5 Days / 4 Nights',
    rating: 4.9,
    reviewsCount: 274,
    priceUSD: 1240,
    badge: 'Cultural Gem',
    image: 'https://images.unsplash.com/photo-1558870832-c8db4b5b47d1?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  },
  {
    id: 6,
    title: 'Okavango Delta Mokoro & Sunset Expedition',
    location: 'Maun, Botswana',
    region: 'Southern Africa',
    duration: '4 Days / 3 Nights',
    rating: 5.0,
    reviewsCount: 162,
    priceUSD: 980,
    badge: 'Eco-Luxury',
    image: 'https://images.unsplash.com/photo-1590214780567-b48c7c927b7c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  }
];

export const REGIONAL_DESTINATIONS = [
  {
    id: 'sa',
    name: 'South Africa',
    toursCount: '24 Expeditions',
    image: 'https://images.unsplash.com/photo-1552937075-967cf58b74a4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  },
  {
    id: 'tz',
    name: 'Tanzania & Kenya',
    toursCount: '18 Expeditions',
    image: 'https://images.unsplash.com/photo-1532199286643-4b8e3f4a2fd9?q=80&w=856&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  },
  {
    id: 'it',
    name: 'Mediterranean Europe',
    toursCount: '31 Expeditions',
    image: 'https://images.unsplash.com/photo-1731036081455-aa2f310b5fd1?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  },
  {
    id: 'jp',
    name: 'East Asia',
    toursCount: '15 Expeditions',
    image: 'https://images.unsplash.com/photo-1779388948356-0ab6d969f71b?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  }
];

export const TRAVELER_REVIEWS = [
  {
    id: 1,
    author: 'Thabo Mokoena',
    trip: 'Kruger Private Reserve Big 5 Safari',
    rating: 5.0,
    comment: 'Seamless booking from start to finish. Our ranger tracked all Big 5 within the first 24 hours and the lodge hospitality was world-class.'
  },
  {
    id: 2,
    author: 'Claire van der Merwe',
    trip: 'Amalfi Coast & Capri Cliffside Escape',
    rating: 4.9,
    comment: 'Every private transfer and coastal boat excursion ran right on schedule. Worth every cent for a stress-free international getaway.'
  },
  {
    id: 3,
    author: 'David Jenkins',
    trip: 'Okavango Delta Mokoro Expedition',
    rating: 5.0,
    comment: 'Gliding through the delta channels at sunrise was unforgettable. Transparent ZAR pricing with zero hidden fees.'
  }
];
