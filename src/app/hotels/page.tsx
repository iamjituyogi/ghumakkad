'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MapPin, Star, Mail, Phone, Wifi, Car, ArrowRight, Search, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

const HotelsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const hotels = [
    {
      id: 1,
      name: "Lake Palace Hotel",
      email: "reservations@lakepalace.com",
      phone: "+91 294 252 8800",
      address: "Lake Pichola, Udaipur, Rajasthan",
      rating: 4.9,
      reviews: 1247,
      price: "₹25,000",
      originalPrice: "₹30,000",
      category: "luxury",
      description: "Iconic 5-star luxury hotel floating on Lake Pichola. Experience royal living with stunning lake views and world-class amenities.",
      photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      amenities: ["Free WiFi", "Swimming Pool", "Spa", "Restaurant", "Room Service", "Boat Transfer"],
      roomTypes: ["Deluxe Room", "Suite", "Royal Suite"],
      availability: "Available",
      distance: "0.5 km from City Palace"
    },
    {
      id: 2,
      name: "City Palace Heritage Hotel",
      email: "bookings@citypalaceheritage.com",
      phone: "+91 294 241 9021",
      address: "City Palace Complex, Udaipur, Rajasthan",
      rating: 4.8,
      reviews: 892,
      price: "₹12,000",
      originalPrice: "₹15,000",
      category: "heritage",
      description: "Heritage hotel within the City Palace complex. Experience the grandeur of royal architecture with modern comforts.",
      photo: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      amenities: ["Free WiFi", "Restaurant", "Garden", "Heritage Tours", "Concierge"],
      roomTypes: ["Heritage Room", "Palace Suite", "Royal Chamber"],
      availability: "Available",
      distance: "0.2 km from City Palace"
    },
    {
      id: 3,
      name: "Fateh Sagar Lake Resort",
      email: "info@fatehsagarresort.com",
      phone: "+91 294 241 9022",
      address: "Fateh Sagar Lake, Udaipur, Rajasthan",
      rating: 4.6,
      reviews: 567,
      price: "₹8,000",
      originalPrice: "₹10,000",
      category: "resort",
      description: "Peaceful resort overlooking Fateh Sagar Lake. Perfect for nature lovers and families seeking tranquility.",
      photo: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      amenities: ["Free WiFi", "Swimming Pool", "Restaurant", "Boating", "Garden", "Parking"],
      roomTypes: ["Lake View Room", "Family Suite", "Cottage"],
      availability: "Available",
      distance: "3 km from City Center"
    },
    {
      id: 4,
      name: "Aravalli Hills Hotel",
      email: "reservations@aravallihills.com",
      phone: "+91 294 241 9023",
      address: "Aravalli Hills, Udaipur, Rajasthan",
      rating: 4.7,
      reviews: 423,
      price: "₹6,500",
      originalPrice: "₹8,000",
      category: "boutique",
      description: "Boutique hotel nestled in the Aravalli hills. Offers panoramic city views and personalized service.",
      photo: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      amenities: ["Free WiFi", "Restaurant", "Terrace", "Mountain Views", "Yoga Classes"],
      roomTypes: ["Hill View Room", "Deluxe Suite", "Premium Room"],
      availability: "Available",
      distance: "5 km from City Center"
    },
    {
      id: 5,
      name: "Garden Palace Hotel",
      email: "bookings@gardenpalace.com",
      phone: "+91 294 241 9024",
      address: "Saheliyon Ki Bari Road, Udaipur, Rajasthan",
      rating: 4.5,
      reviews: 345,
      price: "₹4,500",
      originalPrice: "₹6,000",
      category: "mid-range",
      description: "Comfortable mid-range hotel with beautiful gardens. Great value for money with essential amenities.",
      photo: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
      amenities: ["Free WiFi", "Restaurant", "Garden", "Parking", "Room Service"],
      roomTypes: ["Standard Room", "Deluxe Room", "Family Room"],
      availability: "Available",
      distance: "1 km from City Center"
    },
    {
      id: 6,
      name: "Budget Inn Udaipur",
      email: "info@budgetinnudaipur.com",
      phone: "+91 294 241 9025",
      address: "Station Road, Udaipur, Rajasthan",
      rating: 4.2,
      reviews: 234,
      price: "₹2,500",
      originalPrice: "₹3,500",
      category: "budget",
      description: "Clean and comfortable budget accommodation. Perfect for backpackers and budget-conscious travelers.",
      photo: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      amenities: ["Free WiFi", "Restaurant", "Parking", "24/7 Reception"],
      roomTypes: ["Dormitory", "Private Room", "Family Room"],
      availability: "Available",
      distance: "0.8 km from Railway Station"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Hotels', count: hotels.length },
    { id: 'luxury', name: 'Luxury', count: hotels.filter(h => h.category === 'luxury').length },
    { id: 'heritage', name: 'Heritage', count: hotels.filter(h => h.category === 'heritage').length },
    { id: 'resort', name: 'Resort', count: hotels.filter(h => h.category === 'resort').length },
    { id: 'boutique', name: 'Boutique', count: hotels.filter(h => h.category === 'boutique').length },
    { id: 'mid-range', name: 'Mid-Range', count: hotels.filter(h => h.category === 'mid-range').length },
    { id: 'budget', name: 'Budget', count: hotels.filter(h => h.category === 'budget').length }
  ];

  const filteredHotels = hotels.filter(hotel => {
    const matchesCategory = selectedCategory === 'all' || hotel.category === selectedCategory;
    const matchesSearch = hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hotel.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Premium Hotels & Resorts</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Discover the perfect accommodation in Udaipur. From luxury palaces to cozy budget stays, we have options for every traveler.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search hotels by name or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                    selectedCategory === category.id
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  )}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hotels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHotels.map((hotel) => (
            <div key={hotel.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              {/* Hotel Photo */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={hotel.photo}
                  alt={hotel.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-gray-800">{hotel.price}/night</span>
                </div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center">
                  <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                  <span className="text-sm font-semibold text-gray-800">{hotel.rating}</span>
                  <span className="text-xs text-gray-600 ml-1">({hotel.reviews})</span>
                </div>
              </div>

              {/* Hotel Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{hotel.name}</h3>
                
                <div className="flex items-center text-gray-600 mb-3">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="text-sm">{hotel.address}</span>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">{hotel.description}</p>

                {/* Contact Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="w-4 h-4 mr-2" />
                    <span>{hotel.email}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="w-4 h-4 mr-2" />
                    <span>{hotel.phone}</span>
                  </div>
                </div>

                {/* Distance */}
                <div className="flex items-center text-sm text-gray-600 mb-4">
                  <Car className="w-4 h-4 mr-2" />
                  <span>{hotel.distance}</span>
                </div>

                {/* Amenities */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Amenities:</h4>
                  <div className="flex flex-wrap gap-2">
                    {hotel.amenities.slice(0, 4).map((amenity, index) => (
                      <span
                        key={index}
                        className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {amenity}
                      </span>
                    ))}
                    {hotel.amenities.length > 4 && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                        +{hotel.amenities.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Room Types */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Room Types:</h4>
                  <div className="flex flex-wrap gap-2">
                    {hotel.roomTypes.map((room, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {room}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">{hotel.price}</span>
                    <span className="text-sm text-gray-500 ml-1">/night</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-gray-400 line-through">{hotel.originalPrice}</span>
                    <div className="text-xs text-green-600 font-medium">Save ₹{parseInt(hotel.originalPrice.replace(/[^\d]/g, '')) - parseInt(hotel.price.replace(/[^\d]/g, ''))}</div>
                  </div>
                </div>

                {/* CTA Button */}
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white rounded-lg transition-all duration-300 hover:scale-105"
                >
                  Book Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredHotels.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No hotels found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Special Accommodation?</h3>
            <p className="text-gray-600 mb-6">
              Looking for group bookings, long-term stays, or special requirements? Contact our hotel experts for personalized assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
              >
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
              >
                View All Services
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelsPage; 