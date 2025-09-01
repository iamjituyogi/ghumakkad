'use client';

import React, { useState } from 'react';
import { Star, Quote, ArrowLeft, ArrowRight, MapPin, Users, Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Business Executive",
      location: "Mumbai, India",
      rating: 5,
      service: "Premium Plan",
      serviceIcon: Users,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
      review: "Ghumakkad transformed our family vacation into an unforgettable experience. The premium plan exceeded all expectations - from the luxurious 4-star hotel to our expert guide who showed us hidden gems we never knew existed. The attention to detail was impeccable!",
      highlight: "Exceeded all expectations",
      trip: "Goa Family Vacation"
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      role: "Tech Entrepreneur",
      location: "Bangalore, India",
      rating: 5,
      service: "VIP Plan",
      serviceIcon: Car,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
      review: "The VIP experience with Ghumakkad was absolutely phenomenal. Personal concierge, luxury vehicle, and exclusive access to premium attractions made our honeymoon truly special. Every moment was perfectly orchestrated.",
      highlight: "Absolutely phenomenal",
      trip: "Kerala Honeymoon"
    },
    {
      id: 3,
      name: "Anjali Patel",
      role: "Travel Blogger",
      location: "Delhi, India",
      rating: 5,
      service: "Basic Plan",
      serviceIcon: MapPin,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
      review: "As a solo traveler, I was initially hesitant, but Ghumakkad's basic plan was perfect! The local guide was incredibly knowledgeable, and the 3-star hotel was clean and comfortable. Great value for money!",
      highlight: "Perfect for solo travelers",
      trip: "Rajasthan Solo Adventure"
    },
    {
      id: 4,
      name: "Vikram Singh",
      role: "Corporate Director",
      location: "Chennai, India",
      rating: 5,
      service: "Premium Plan",
      serviceIcon: Users,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
      review: "Our corporate team retreat with Ghumakkad was flawlessly executed. The premium accommodations, expert guides, and seamless coordination made it stress-free for everyone. Highly recommended for group travel!",
      highlight: "Flawlessly executed",
      trip: "Corporate Team Retreat"
    },
    {
      id: 5,
      name: "Meera Reddy",
      role: "Medical Professional",
      location: "Hyderabad, India",
      rating: 5,
      service: "VIP Plan",
      serviceIcon: Car,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
      review: "The VIP treatment was worth every penny! From the moment we landed, everything was taken care of. The luxury vehicle, personal guide, and exclusive experiences made our anniversary celebration truly magical.",
      highlight: "Worth every penny",
      trip: "Anniversary Celebration"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];
  const ServiceIcon = currentTestimonial.serviceIcon;

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-4 animate-fade-in-up">
            <Quote className="w-4 h-4 mr-2" />
            Customer Stories
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up animation-delay-100">
            What Our Travelers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
            Discover why thousands of travelers choose Ghumakkad for their perfect journey
          </p>
        </div>

        {/* Main Testimonial Card */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-50 -translate-y-16 translate-x-16"></div>
            
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 text-blue-200">
              <Quote className="w-16 h-16" />
            </div>

            <div className="relative z-10">
              {/* Rating */}
              <div className="flex items-center justify-center mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-2xl md:text-3xl text-gray-800 text-center leading-relaxed mb-8 font-medium">
                &ldquo;{currentTestimonial.review}&rdquo;
              </blockquote>

              {/* Highlight */}
              <div className="text-center mb-8">
                <span className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-lg font-semibold">
                  {currentTestimonial.highlight}
                </span>
              </div>

              {/* Customer Info */}
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                  <div className="relative">
                    <img
                      src={currentTestimonial.image}
                      alt={currentTestimonial.name}
                      className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-100"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <ServiceIcon className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">{currentTestimonial.name}</h4>
                    <p className="text-gray-600">{currentTestimonial.role}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="w-4 h-4 mr-1" />
                      {currentTestimonial.location}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium">
                    <ServiceIcon className="w-4 h-4 mr-2" />
                    {currentTestimonial.service}
                  </div>
                  <p className="text-sm text-gray-500 mt-2">{currentTestimonial.trip}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center space-x-6 mb-12">
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            className="w-12 h-12 rounded-full border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "w-3 h-3 rounded-full transition-all duration-300",
                  currentIndex === index 
                    ? "bg-blue-600 scale-125" 
                    : "bg-gray-300 hover:bg-gray-400"
                )}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            className="w-12 h-12 rounded-full border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
          >
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">10,000+</div>
            <div className="text-gray-600">Happy Travelers</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">4.9/5</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
            <div className="text-gray-600">Destinations</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
            <div className="text-gray-600">Support Available</div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Create Your Story?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join thousands of satisfied travelers who have experienced the magic of Ghumakkad
            </p>
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
            >
              Start Your Journey
            </Button>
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
      `}</style>
    </section>
  );
};

export default Testimonials; 