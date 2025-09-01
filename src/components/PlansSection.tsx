'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Star, Crown, Zap, MapPin, Users, Car, Shield, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const PlansSection = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      id: 1,
      name: "Basic Plan",
      subtitle: "Perfect for solo travelers",
      price: isAnnual ? "₹8,999" : "₹9,999",
      originalPrice: "₹12,999",
      duration: isAnnual ? "/year" : "/trip",
      icon: MapPin,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
      borderColor: "border-blue-200",
      features: [
        "3-Star Hotel Accommodation",
        "Local Guide for 1 Day",
        "Economy Vehicle (4 hours)",
        "Basic Travel Insurance",
        "24/7 Customer Support",
        "Trip Planning Assistance"
      ],
      notIncluded: [
        "Airport Transfers",
        "Meal Plans",
        "Premium Attractions"
      ],
      popular: false,
      delay: "delay-0"
    },
    {
      id: 2,
      name: "Premium Plan",
      subtitle: "Ideal for couples & families",
      price: isAnnual ? "₹18,999" : "₹19,999",
      originalPrice: "₹24,999",
      duration: isAnnual ? "/year" : "/trip",
      icon: Star,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
      borderColor: "border-purple-200",
      features: [
        "4-Star Hotel Accommodation",
        "Expert Guide for 3 Days",
        "Premium Vehicle (8 hours/day)",
        "Comprehensive Travel Insurance",
        "Airport Pickup & Drop",
        "Half Board Meal Plan",
        "Priority Customer Support",
        "Customized Itinerary",
        "Premium Attractions Entry"
      ],
      notIncluded: [
        "Luxury Transportation",
        "Personal Concierge"
      ],
      popular: true,
      delay: "delay-100"
    },
    {
      id: 3,
      name: "VIP Plan",
      subtitle: "Ultimate luxury experience",
      price: isAnnual ? "₹38,999" : "₹39,999",
      originalPrice: "₹49,999",
      duration: isAnnual ? "/year" : "/trip",
      icon: Crown,
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-600",
      borderColor: "border-yellow-200",
      features: [
        "5-Star Luxury Hotel",
        "Personal Travel Guide",
        "Luxury Vehicle (24/7)",
        "Premium Travel Insurance",
        "VIP Airport Services",
        "Full Board Meal Plan",
        "Personal Concierge",
        "Exclusive Attractions Access",
        "Helicopter Tours (Optional)",
        "Spa & Wellness Packages",
        "Private Photography Session"
      ],
      notIncluded: [],
      popular: false,
      delay: "delay-200"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fill-rule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23ffffff&quot; fill-opacity=&quot;0.1&quot;%3E%3Ccircle cx=&quot;30&quot; cy=&quot;30&quot; r=&quot;2&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-4 animate-fade-in-up">
            <Zap className="w-4 h-4 mr-2" />
            Choose Your Adventure
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in-up animation-delay-100">
            Trip Plans & Packages
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
            Select the perfect plan that matches your travel style and budget
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-800 rounded-full p-1 flex items-center">
            <button
              onClick={() => setIsAnnual(false)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                !isAnnual 
                  ? "bg-blue-600 text-white shadow-lg" 
                  : "text-gray-300 hover:text-white"
              )}
            >
              Per Trip
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                isAnnual 
                  ? "bg-blue-600 text-white shadow-lg" 
                  : "text-gray-300 hover:text-white"
              )}
            >
              Annual
              <span className="ml-1 text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">Save 10%</span>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan) => {
            const IconComponent = plan.icon;
            return (
              <div
                key={plan.id}
                className={cn(
                  "relative group",
                  plan.popular && "lg:-mt-4 lg:mb-4"
                )}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}

                <div
                  className={cn(
                    "relative bg-white rounded-2xl p-8 h-full transition-all duration-500 transform hover:-translate-y-2",
                    plan.popular 
                      ? "ring-2 ring-purple-500 shadow-2xl" 
                      : "shadow-xl hover:shadow-2xl",
                    "animate-fade-in-up",
                    plan.delay
                  )}
                >
                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <div className={cn(
                      "w-16 h-16 rounded-2xl bg-gradient-to-r mx-auto mb-4 flex items-center justify-center",
                      plan.color
                    )}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-6">{plan.subtitle}</p>
                    
                    {/* Pricing */}
                    <div className="mb-6">
                      <div className="flex items-center justify-center space-x-2 mb-2">
                        <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                        <span className="text-gray-500">{plan.duration}</span>
                      </div>
                      <div className="flex items-center justify-center">
                        <span className="text-lg text-gray-400 line-through mr-2">{plan.originalPrice}</span>
                        <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
                          Save ₹{isAnnual ? "4,000" : "3,000"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    <h4 className="font-semibold text-gray-900 mb-3">What&apos;s Included:</h4>
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Not Included */}
                  {plan.notIncluded.length > 0 && (
                    <div className="space-y-4 mb-8">
                      <h4 className="font-semibold text-gray-900 mb-3">Not Included:</h4>
                      {plan.notIncluded.map((item, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="w-5 h-5 rounded-full border-2 border-gray-300 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-500">{item}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* CTA Button */}
                  <Button 
                    asChild
                    className={cn(
                      "w-full py-3 text-lg font-semibold transition-all duration-300 transform hover:scale-105",
                      plan.popular 
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700" 
                        : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
                    )}
                  >
                    <Link href="/book">
                      Choose {plan.name}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">Need a Custom Plan?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Contact our travel experts to create a personalized package that perfectly matches your requirements and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="outline" 
                asChild
                className="border-white text-black hover:bg-white hover:text-gray-900 px-8 py-3"
              >
                <Link href="/contact">
                  Contact Expert
                </Link>
              </Button>
              <Button 
                asChild
                className="bg-blue-600 hover:bg-blue-700 px-8 py-3"
              >
                <Link href="/book">
                  Get Free Quote
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }

        .animation-delay-100 {
          animation-delay: 0.1s;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .delay-0 {
          animation-delay: 0s;
        }

        .delay-100 {
          animation-delay: 0.1s;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </section>
  );
};

export default PlansSection; 