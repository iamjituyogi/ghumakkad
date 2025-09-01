'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MapPin, Star, Clock, Car, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const NearbySection = () => {
  const nearbyPlaces = [
    {
      id: 1,
      name: "City Palace",
      location: "Udaipur City Center",
      distance: "0.5 km",
      duration: "2-3 hours",
      rating: 4.8,
      description: "The magnificent City Palace complex overlooking Lake Pichola, featuring stunning architecture and royal heritage.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: "₹500",
      category: "Palace",
      highlights: ["Royal Architecture", "Lake View", "Museum", "Photography"],
      slug: "city-palace"
    },
    {
      id: 2,
      name: "Lake Palace",
      location: "Lake Pichola",
      distance: "1.2 km",
      duration: "3-4 hours",
      rating: 4.9,
      description: "The iconic white marble palace floating on Lake Pichola, now a luxury hotel with breathtaking views.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: "₹2000",
      category: "Palace",
      highlights: ["Floating Palace", "Luxury Hotel", "Boat Ride", "Sunset Views"],
      slug: "lake-palace"
    },
    {
      id: 3,
      name: "Jag Mandir Palace",
      location: "Lake Pichola Island",
      distance: "1.5 km",
      duration: "2-3 hours",
      rating: 4.7,
      description: "A beautiful island palace with stunning gardens and architectural marvels in the middle of Lake Pichola.",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: "₹800",
      category: "Palace",
      highlights: ["Island Palace", "Gardens", "Boat Access", "Historical"],
      slug: "jag-mandir"
    },
    {
      id: 4,
      name: "Monsoon Palace",
      location: "Sajjangarh",
      distance: "5 km",
      duration: "3-4 hours",
      rating: 4.6,
      description: "Perched on a hilltop, offering panoramic views of Udaipur city and the surrounding Aravalli hills.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: "₹300",
      category: "Palace",
      highlights: ["Hilltop Views", "Sunset Point", "Photography", "Nature"],
      slug: "monsoon-palace"
    },
    {
      id: 5,
      name: "Fateh Sagar Lake",
      location: "North Udaipur",
      distance: "3 km",
      duration: "2-3 hours",
      rating: 4.5,
      description: "A beautiful artificial lake with three islands, perfect for boating and enjoying the scenic beauty.",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      price: "₹200",
      category: "Lake",
      highlights: ["Boating", "Islands", "Sunset", "Relaxation"],
      slug: "fateh-sagar"
    },
    {
      id: 6,
      name: "Saheliyon Ki Bari",
      location: "Lake Palace Road",
      distance: "1 km",
      duration: "1-2 hours",
      rating: 4.4,
      description: "A beautiful garden built for the royal ladies, featuring fountains, lotus pools, and marble pavilions.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
      price: "₹100",
      category: "Garden",
      highlights: ["Royal Gardens", "Fountains", "Marble Work", "Peaceful"],
      slug: "saheliyon-ki-bari"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mb-6">
            <MapPin className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Let&apos;s have adventure
          </h2>
          <h3 className="text-2xl md:text-3xl font-semibold text-blue-600 mb-4">
            Near by
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Short drives. Big experiences. Discover wonders just around the corner.
          </p>
        </div>

        {/* Places Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {nearbyPlaces.map((place) => (
            <Link
              key={place.id}
              href={`/adventure/${place.slug}`}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden group block"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                    {place.category}
                  </span>
                </div>

                {/* Rating */}
                <div className="absolute top-4 right-4 flex items-center bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium text-gray-800 ml-1">
                    {place.rating}
                  </span>
                </div>

                {/* Price */}
                <div className="absolute bottom-4 right-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {place.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {place.name}
                </h3>
                
                <div className="flex items-center text-gray-600 mb-3">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{place.location}</span>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {place.description}
                </p>

                {/* Info Row */}
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Car className="w-4 h-4 mr-1" />
                    <span>{place.distance}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{place.duration}</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {place.highlights.map((highlight, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white rounded-full transition-all duration-300 hover:scale-105"
                >
                  Explore Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready for Your Udaipur Adventure?
            </h3>
            <p className="text-gray-600 mb-6">
              Let our expert guides show you the hidden gems and royal heritage of the City of Lakes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
              >
                  Book a Tour
                  <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
              >
                View All Destinations
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NearbySection; 