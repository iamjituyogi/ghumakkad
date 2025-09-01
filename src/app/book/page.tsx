'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, Users, Baby, Car, MapPin, Shield, Globe, Clock, Star, Check, Plus, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

const BookPage = () => {
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    adults: 1,
    children: 0,
    selectedPlan: '',
    customServices: {
      hotels: false,
      guides: false,
      vehicles: false,
      packages: false
    },
    totalPrice: 0
  });

  const plans = [
    {
      id: 'basic',
      name: 'Basic Plan',
      price: 9999,
      originalPrice: 12999,
      features: [
        '3-Star Hotel Accommodation',
        'Local Travel Guide',
        'Economy Vehicle with Driver',
        'Basic Sightseeing Tour',
        'Hotel Pickup & Drop'
      ],
      icon: Car,
      color: 'from-blue-500 to-cyan-500',
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      price: 19999,
      originalPrice: 24999,
      features: [
        '4-Star Hotel Accommodation',
        'Expert Travel Guide',
        'Premium Vehicle with Driver',
        'Comprehensive Sightseeing',
        'Hotel Pickup & Drop',
        'Welcome Dinner',
        'Photography Session'
      ],
      icon: Shield,
      color: 'from-purple-500 to-pink-500',
      popular: true
    },
    {
      id: 'vip',
      name: 'VIP Plan',
      price: 39999,
      originalPrice: 49999,
      features: [
        '5-Star Luxury Hotel',
        'Personal Travel Guide',
        'Luxury Vehicle with Driver',
        'Exclusive Sightseeing',
        'Airport Pickup & Drop',
        'Welcome Dinner & Breakfast',
        'Professional Photography',
        'Spa & Wellness Access'
      ],
      icon: Globe,
      color: 'from-yellow-500 to-orange-500',
      popular: false
    }
  ];

  const customServices = [
    {
      id: 'hotels',
      name: 'Hotel Accommodation',
      description: 'Premium hotels with world-class amenities',
      price: 3000,
      icon: MapPin
    },
    {
      id: 'guides',
      name: 'Travel Guides',
      description: 'Expert local guides for authentic experiences',
      price: 1500,
      icon: Users
    },
    {
      id: 'vehicles',
      name: 'Vehicle Services',
      description: 'Comfortable vehicles with experienced drivers',
      price: 2000,
      icon: Car
    },
    {
      id: 'packages',
      name: 'Travel Packages',
      description: 'Curated travel experiences and tours',
      price: 2500,
      icon: Globe
    }
  ];

  const handleDateChange = (field: 'checkIn' | 'checkOut', value: string) => {
    setBookingData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGuestChange = (type: 'adults' | 'children', operation: 'add' | 'subtract') => {
    setBookingData(prev => ({
      ...prev,
      [type]: operation === 'add' 
        ? (type === 'adults' ? Math.min(prev[type] + 1, 10) : Math.min(prev[type] + 1, 8))
        : Math.max(prev[type] - 1, type === 'adults' ? 1 : 0)
    }));
  };

  const handlePlanSelect = (planId: string) => {
    setBookingData(prev => ({
      ...prev,
      selectedPlan: planId
    }));
  };

  const handleCustomServiceToggle = (serviceId: string) => {
    setBookingData(prev => ({
      ...prev,
      customServices: {
        ...prev.customServices,
        [serviceId]: !prev.customServices[serviceId as keyof typeof prev.customServices]
      }
    }));
  };

  const calculateTotalPrice = () => {
    let total = 0;
    
    // Add plan price
    if (bookingData.selectedPlan) {
      const selectedPlan = plans.find(plan => plan.id === bookingData.selectedPlan);
      if (selectedPlan) {
        total += selectedPlan.price;
      }
    }

    // Add custom services
    Object.entries(bookingData.customServices).forEach(([serviceId, isSelected]) => {
      if (isSelected) {
        const service = customServices.find(s => s.id === serviceId);
        if (service) {
          total += service.price;
        }
      }
    });

    // Multiply by number of guests
    const totalGuests = bookingData.adults + bookingData.children;
    total *= totalGuests;

    return total;
  };

  const totalPrice = calculateTotalPrice();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mb-6">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Book Your Adventure
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Plan your perfect trip with Ghumakkad. Choose your dates, guests, and services to create an unforgettable experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Booking Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Date Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-3 text-blue-600" />
                Select Your Dates
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    value={bookingData.checkIn}
                    onChange={(e) => handleDateChange('checkIn', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    value={bookingData.checkOut}
                    onChange={(e) => handleDateChange('checkOut', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>
            </div>

            {/* Guest Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Users className="w-6 h-6 mr-3 text-blue-600" />
                Number of Guests
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Adults (18+ years)
                  </label>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleGuestChange('adults', 'subtract')}
                      disabled={bookingData.adults <= 1}
                      className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-2xl font-bold text-gray-900 min-w-[3rem] text-center">
                      {bookingData.adults}
                    </span>
                    <button
                      onClick={() => handleGuestChange('adults', 'add')}
                      disabled={bookingData.adults >= 10}
                      className="w-10 h-10 rounded-full bg-blue-100 hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Children (0-17 years)
                  </label>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleGuestChange('children', 'subtract')}
                      disabled={bookingData.children <= 0}
                      className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-2xl font-bold text-gray-900 min-w-[3rem] text-center">
                      {bookingData.children}
                    </span>
                    <button
                      onClick={() => handleGuestChange('children', 'add')}
                      disabled={bookingData.children >= 8}
                      className="w-10 h-10 rounded-full bg-green-100 hover:bg-green-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Plan Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Star className="w-6 h-6 mr-3 text-blue-600" />
                Choose Your Plan
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => {
                  const IconComponent = plan.icon;
                  return (
                    <div
                      key={plan.id}
                      className={cn(
                        "relative border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-lg",
                        bookingData.selectedPlan === plan.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      )}
                      onClick={() => handlePlanSelect(plan.id)}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                            Most Popular
                          </span>
                        </div>
                      )}
                      
                      <div className="text-center mb-4">
                        <div className={cn(
                          "w-12 h-12 rounded-full bg-gradient-to-r mx-auto mb-3 flex items-center justify-center",
                          plan.color
                        )}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                        <div className="flex items-center justify-center space-x-2 mb-2">
                          <span className="text-3xl font-bold text-gray-900">₹{plan.price.toLocaleString()}</span>
                          <span className="text-lg text-gray-500 line-through">₹{plan.originalPrice.toLocaleString()}</span>
                        </div>
                        <p className="text-sm text-gray-600">per person</p>
                      </div>

                      <ul className="space-y-3">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <Check className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {bookingData.selectedPlan === plan.id && (
                        <div className="absolute top-4 right-4">
                          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Custom Services */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Plus className="w-6 h-6 mr-3 text-blue-600" />
                Custom Services (Optional)
              </h2>
              <p className="text-gray-600 mb-6">
                Don&apos;t need a full plan? Choose individual services that suit your needs.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {customServices.map((service) => {
                  const IconComponent = service.icon;
                  return (
                    <div
                      key={service.id}
                      className={cn(
                        "border-2 rounded-lg p-4 cursor-pointer transition-all duration-300",
                        bookingData.customServices[service.id as keyof typeof bookingData.customServices]
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      )}
                      onClick={() => handleCustomServiceToggle(service.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <IconComponent className="w-6 h-6 text-blue-600" />
                          <div>
                            <h3 className="font-semibold text-gray-900">{service.name}</h3>
                            <p className="text-sm text-gray-600">{service.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-gray-900">₹{service.price.toLocaleString()}</div>
                          <div className="text-sm text-gray-500">per person</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column - Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Booking Summary</h2>
              
              {/* Dates */}
              {bookingData.checkIn && bookingData.checkOut && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Travel Dates</h3>
                  <div className="text-sm text-gray-600">
                    <div>Check-in: {new Date(bookingData.checkIn).toLocaleDateString()}</div>
                    <div>Check-out: {new Date(bookingData.checkOut).toLocaleDateString()}</div>
                  </div>
                </div>
              )}

              {/* Guests */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Guests</h3>
                <div className="text-sm text-gray-600">
                  <div>{bookingData.adults} Adults</div>
                  {bookingData.children > 0 && <div>{bookingData.children} Children</div>}
                </div>
              </div>

              {/* Selected Plan */}
              {bookingData.selectedPlan && (
                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Selected Plan</h3>
                  <div className="text-sm text-gray-600">
                    {plans.find(p => p.id === bookingData.selectedPlan)?.name}
                  </div>
                </div>
              )}

              {/* Custom Services */}
              {Object.values(bookingData.customServices).some(Boolean) && (
                <div className="mb-6 p-4 bg-green-50 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Custom Services</h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    {Object.entries(bookingData.customServices).map(([serviceId, isSelected]) => {
                      if (isSelected) {
                        const service = customServices.find(s => s.id === serviceId);
                        return <div key={serviceId}>{service?.name}</div>;
                      }
                      return null;
                    })}
                  </div>
                </div>
              )}

              {/* Total */}
              <div className="border-t pt-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold text-gray-900">Total Price</span>
                  <span className="text-2xl font-bold text-blue-600">₹{totalPrice.toLocaleString()}</span>
                </div>
                <p className="text-sm text-gray-600 mb-6">
                  *Price includes all selected services for {bookingData.adults + bookingData.children} guests
                </p>
                
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                  disabled={!bookingData.checkIn || !bookingData.checkOut || (!bookingData.selectedPlan && !Object.values(bookingData.customServices).some(Boolean))}
                >
                  Proceed to Payment
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookPage; 