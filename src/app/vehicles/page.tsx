'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MapPin, Star, Mail, Phone, Car, Users, Fuel, ArrowRight, Search, Filter, Shield, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

const VehiclesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const vehicles = [
    {
      id: 1,
      name: "Toyota Innova Crysta",
      email: "bookings@ghumakkad.com",
      phone: "+91 98765 43210",
      address: "Udaipur City Center, Rajasthan",
      rating: 4.8,
      reviews: 156,
      price: "₹2,500",
      originalPrice: "₹3,000",
      category: "suv",
      description: "Premium SUV perfect for family trips and group tours. Spacious interior with modern amenities and comfortable seating.",
      photo: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["AC", "GPS Navigation", "Bluetooth", "Power Windows", "Airbags", "Music System"],
      capacity: "7 passengers",
      fuelType: "Diesel",
      transmission: "Automatic",
      availability: "Available",
      driver: "Professional driver included"
    },
    {
      id: 2,
      name: "Mercedes-Benz E-Class",
      email: "luxury@ghumakkad.com",
      phone: "+91 98765 43211",
      address: "Lake Palace Area, Udaipur, Rajasthan",
      rating: 4.9,
      reviews: 89,
      price: "₹8,000",
      originalPrice: "₹10,000",
      category: "luxury",
      description: "Luxury sedan for premium travel experience. Elegant design with top-notch comfort and advanced features.",
      photo: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["Premium AC", "GPS Navigation", "Bluetooth", "Leather Seats", "Airbags", "Premium Audio"],
      capacity: "5 passengers",
      fuelType: "Petrol",
      transmission: "Automatic",
      availability: "Available",
      driver: "Professional chauffeur included"
    },
    {
      id: 3,
      name: "Mahindra Scorpio",
      email: "adventure@ghumakkad.com",
      phone: "+91 98765 43212",
      address: "Fateh Sagar Lake, Udaipur, Rajasthan",
      rating: 4.6,
      reviews: 234,
      price: "₹3,500",
      originalPrice: "₹4,200",
      category: "adventure",
      description: "Rugged SUV perfect for adventure tours and off-road experiences. Built for challenging terrains.",
      photo: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["AC", "GPS Navigation", "4x4 Drive", "High Ground Clearance", "Airbags", "Music System"],
      capacity: "7 passengers",
      fuelType: "Diesel",
      transmission: "Manual",
      availability: "Available",
      driver: "Experienced driver included"
    },
    {
      id: 4,
      name: "Honda City",
      email: "comfort@ghumakkad.com",
      phone: "+91 98765 43213",
      address: "City Palace Road, Udaipur, Rajasthan",
      rating: 4.7,
      reviews: 178,
      price: "₹1,800",
      originalPrice: "₹2,200",
      category: "sedan",
      description: "Comfortable sedan ideal for city tours and business travel. Fuel-efficient with smooth ride quality.",
      photo: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["AC", "GPS Navigation", "Bluetooth", "Power Windows", "Airbags", "Music System"],
      capacity: "5 passengers",
      fuelType: "Petrol",
      transmission: "Automatic",
      availability: "Available",
      driver: "Professional driver included"
    },
    {
      id: 5,
      name: "Tempo Traveller",
      email: "groups@ghumakkad.com",
      phone: "+91 98765 43214",
      address: "Station Road, Udaipur, Rajasthan",
      rating: 4.5,
      reviews: 92,
      price: "₹4,500",
      originalPrice: "₹5,500",
      category: "group",
      description: "Large capacity vehicle perfect for group tours, corporate events, and family gatherings.",
      photo: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      features: ["AC", "GPS Navigation", "Bluetooth", "Comfortable Seating", "Airbags", "Music System"],
      capacity: "12 passengers",
      fuelType: "Diesel",
      transmission: "Manual",
      availability: "Available",
      driver: "Experienced driver included"
    },
    {
      id: 6,
      name: "Royal Enfield Bullet",
      email: "bikes@ghumakkad.com",
      phone: "+91 98765 43215",
      address: "Aravalli Hills, Udaipur, Rajasthan",
      rating: 4.4,
      reviews: 67,
      price: "₹800",
      originalPrice: "₹1,000",
      category: "bike",
      description: "Classic motorcycle for adventurous solo travelers. Perfect for exploring Udaipur's scenic routes.",
      photo: "https://images.unsplash.com/photo-1558981806-ec527fa84a39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["Helmet Provided", "GPS Navigation", "Fuel Efficient", "Easy Handling", "Classic Design"],
      capacity: "2 passengers",
      fuelType: "Petrol",
      transmission: "Manual",
      availability: "Available",
      driver: "Self-drive available"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Vehicles', count: vehicles.length },
    { id: 'suv', name: 'SUV', count: vehicles.filter(v => v.category === 'suv').length },
    { id: 'luxury', name: 'Luxury', count: vehicles.filter(v => v.category === 'luxury').length },
    { id: 'adventure', name: 'Adventure', count: vehicles.filter(v => v.category === 'adventure').length },
    { id: 'sedan', name: 'Sedan', count: vehicles.filter(v => v.category === 'sedan').length },
    { id: 'group', name: 'Group', count: vehicles.filter(v => v.category === 'group').length },
    { id: 'bike', name: 'Bike', count: vehicles.filter(v => v.category === 'bike').length }
  ];

  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesCategory = selectedCategory === 'all' || vehicle.category === selectedCategory;
    const matchesSearch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Premium Vehicle Fleet</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Choose from our diverse fleet of vehicles. From luxury sedans to adventure SUVs, we have the perfect ride for your journey.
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
                  placeholder="Search vehicles by name or description..."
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

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle) => (
            <div key={vehicle.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              {/* Vehicle Photo */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={vehicle.photo}
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-gray-800">{vehicle.price}/day</span>
                </div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center">
                  <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                  <span className="text-sm font-semibold text-gray-800">{vehicle.rating}</span>
                  <span className="text-xs text-gray-600 ml-1">({vehicle.reviews})</span>
                </div>
              </div>

              {/* Vehicle Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{vehicle.name}</h3>
                
                <div className="flex items-center text-gray-600 mb-3">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="text-sm">{vehicle.address}</span>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">{vehicle.description}</p>

                {/* Contact Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="w-4 h-4 mr-2" />
                    <span>{vehicle.email}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="w-4 h-4 mr-2" />
                    <span>{vehicle.phone}</span>
                  </div>
                </div>

                {/* Vehicle Specs */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-2" />
                    <span>{vehicle.capacity}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Fuel className="w-4 h-4 mr-2" />
                    <span>{vehicle.fuelType}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Car className="w-4 h-4 mr-2" />
                    <span>{vehicle.transmission}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Shield className="w-4 h-4 mr-2" />
                    <span>{vehicle.driver}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {vehicle.features.slice(0, 4).map((feature, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                    {vehicle.features.length > 4 && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                        +{vehicle.features.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">{vehicle.price}</span>
                    <span className="text-sm text-gray-500 ml-1">/day</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-gray-400 line-through">{vehicle.originalPrice}</span>
                    <div className="text-xs text-green-600 font-medium">Save ₹{parseInt(vehicle.originalPrice.replace(/[^\d]/g, '')) - parseInt(vehicle.price.replace(/[^\d]/g, ''))}</div>
                  </div>
                </div>

                {/* CTA Button */}
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white rounded-lg transition-all duration-300 hover:scale-105"
                >
                  Rent Vehicle
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredVehicles.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No vehicles found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Special Vehicle Arrangements?</h3>
            <p className="text-gray-600 mb-6">
              Looking for fleet bookings, long-term rentals, or special vehicle requirements? Contact our vehicle experts for personalized assistance.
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

export default VehiclesPage; 