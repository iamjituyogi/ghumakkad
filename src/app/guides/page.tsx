'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MapPin, Star, Mail, Phone, Globe, Users, Clock, Filter, Search, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const GuidesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const guides = [
    {
      id: 1,
      name: "Rajesh Kumar",
      email: "rajesh.kumar@ghumakkad.com",
      phone: "+91 98765 43210",
      address: "Lake Palace Road, Udaipur, Rajasthan",
      rating: 4.9,
      reviews: 127,
      experience: "8 years",
      languages: ["English", "Hindi", "Rajasthani"],
      specializations: ["Historical Tours", "Palace Tours", "Cultural Heritage"],
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      hourlyRate: "₹800",
      category: "historical",
      description: "Expert guide specializing in Udaipur's rich history and royal heritage. Certified by Rajasthan Tourism Board.",
      availability: "Available",
      certifications: ["Rajasthan Tourism Board", "Ministry of Tourism", "Archaeological Survey of India"]
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya.sharma@ghumakkad.com",
      phone: "+91 98765 43211",
      address: "City Palace Area, Udaipur, Rajasthan",
      rating: 4.8,
      reviews: 89,
      experience: "6 years",
      languages: ["English", "Hindi", "French"],
      specializations: ["Art & Architecture", "Photography Tours", "Women Travelers"],
      photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      hourlyRate: "₹750",
      category: "cultural",
      description: "Art historian and photography enthusiast. Specializes in architectural tours and cultural experiences.",
      availability: "Available",
      certifications: ["Art History Degree", "Photography Certification", "Tourism Board License"]
    },
    {
      id: 3,
      name: "Amit Patel",
      email: "amit.patel@ghumakkad.com",
      phone: "+91 98765 43212",
      address: "Fateh Sagar Lake, Udaipur, Rajasthan",
      rating: 4.7,
      reviews: 156,
      experience: "10 years",
      languages: ["English", "Hindi", "Gujarati"],
      specializations: ["Nature Tours", "Adventure Tours", "Wildlife"],
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      hourlyRate: "₹900",
      category: "adventure",
      description: "Adventure specialist with expertise in Aravalli hills, wildlife sanctuaries, and outdoor activities.",
      availability: "Available",
      certifications: ["Wildlife Guide License", "Adventure Sports Certification", "First Aid Certified"]
    },
    {
      id: 4,
      name: "Sunita Devi",
      email: "sunita.devi@ghumakkad.com",
      phone: "+91 98765 43213",
      address: "Saheliyon Ki Bari, Udaipur, Rajasthan",
      rating: 4.9,
      reviews: 203,
      experience: "12 years",
      languages: ["English", "Hindi", "Rajasthani", "German"],
      specializations: ["Heritage Tours", "Food Tours", "Local Culture"],
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      hourlyRate: "₹850",
      category: "cultural",
      description: "Local expert with deep knowledge of Udaipur's traditions, cuisine, and hidden gems.",
      availability: "Available",
      certifications: ["Cultural Heritage Expert", "Food Safety Certification", "Tourism Excellence Award"]
    },
    {
      id: 5,
      name: "Vikram Singh",
      email: "vikram.singh@ghumakkad.com",
      phone: "+91 98765 43214",
      address: "Monsoon Palace Road, Udaipur, Rajasthan",
      rating: 4.6,
      reviews: 78,
      experience: "5 years",
      languages: ["English", "Hindi", "Spanish"],
      specializations: ["Photography Tours", "Sunset Tours", "Panoramic Views"],
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      hourlyRate: "₹700",
      category: "photography",
      description: "Professional photographer and guide specializing in capturing Udaipur's most beautiful moments.",
      availability: "Available",
      certifications: ["Professional Photography", "Tourism Guide License", "Drone Photography Certified"]
    },
    {
      id: 6,
      name: "Meera Joshi",
      email: "meera.joshi@ghumakkad.com",
      phone: "+91 98765 43215",
      address: "Jag Mandir Area, Udaipur, Rajasthan",
      rating: 4.8,
      reviews: 134,
      experience: "9 years",
      languages: ["English", "Hindi", "Italian"],
      specializations: ["Luxury Tours", "VIP Services", "Boat Tours"],
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      hourlyRate: "₹1200",
      category: "luxury",
      description: "Premium guide for luxury travelers, offering exclusive access and personalized experiences.",
      availability: "Available",
      certifications: ["Luxury Tourism Specialist", "VIP Services Training", "International Tourism Award"]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Guides', count: guides.length },
    { id: 'historical', name: 'Historical', count: guides.filter(g => g.category === 'historical').length },
    { id: 'cultural', name: 'Cultural', count: guides.filter(g => g.category === 'cultural').length },
    { id: 'adventure', name: 'Adventure', count: guides.filter(g => g.category === 'adventure').length },
    { id: 'photography', name: 'Photography', count: guides.filter(g => g.category === 'photography').length },
    { id: 'luxury', name: 'Luxury', count: guides.filter(g => g.category === 'luxury').length }
  ];

  const filteredGuides = guides.filter(guide => {
    const matchesCategory = selectedCategory === 'all' || guide.category === selectedCategory;
    const matchesSearch = guide.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guide.specializations.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Expert Travel Guides</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Discover Udaipur with our certified local guides. Each guide brings unique expertise and passion to make your journey unforgettable.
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
                  placeholder="Search guides by name or specialization..."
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

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGuides.map((guide) => (
            <div key={guide.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              {/* Guide Photo */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={guide.photo}
                  alt={guide.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-gray-800">{guide.hourlyRate}/hr</span>
                </div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center">
                  <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                  <span className="text-sm font-semibold text-gray-800">{guide.rating}</span>
                  <span className="text-xs text-gray-600 ml-1">({guide.reviews})</span>
                </div>
              </div>

              {/* Guide Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{guide.name}</h3>
                
                <div className="flex items-center text-gray-600 mb-3">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="text-sm">{guide.address}</span>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">{guide.description}</p>

                {/* Contact Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="w-4 h-4 mr-2" />
                    <span>{guide.email}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="w-4 h-4 mr-2" />
                    <span>{guide.phone}</span>
                  </div>
                </div>

                {/* Experience & Languages */}
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{guide.experience} exp</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-1" />
                    <span>{guide.languages.length} languages</span>
                  </div>
                </div>

                {/* Specializations */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Specializations:</h4>
                  <div className="flex flex-wrap gap-2">
                    {guide.specializations.map((spec, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white rounded-lg transition-all duration-300 hover:scale-105"
                >
                  Hire Guide
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredGuides.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No guides found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Need a Custom Guide?</h3>
            <p className="text-gray-600 mb-6">
              Can&apos;t find the perfect guide? Contact us to arrange a custom guide for your specific needs.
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

export default GuidesPage; 