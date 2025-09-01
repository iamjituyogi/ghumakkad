'use client';

import React from 'react';
import { MapPin, Car, Users, ArrowRight, Star, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const ServicesPreview = () => {
  const services = [
    {
      id: 1,
      title: "Premium Hotels",
      subtitle: "Luxury Accommodations",
      description: "Handpicked hotels that ensure your comfort and provide world-class amenities for a perfect stay.",
      icon: MapPin,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["5-Star Rated", "24/7 Support", "Best Locations"],
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
      delay: "delay-0"
    },
    {
      id: 2,
      title: "Expert Travel Guides",
      subtitle: "Local Destination Experts",
      description: "Professional guides provide insider knowledge about destinations, attractions, and hidden gems.",
      icon: Users,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["Certified Guides", "Local Knowledge", "Custom Tours"],
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50",
      textColor: "text-green-600",
      delay: "delay-100"
    },
    {
      id: 3,
      title: "Quality Vehicles",
      subtitle: "Comfortable Transportation",
      description: "Well-maintained vehicles with experienced drivers for safe and comfortable transportation.",
      icon: Car,
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      features: ["Well Maintained", "Experienced Drivers", "GPS Tracking"],
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
      delay: "delay-200"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-4 animate-fade-in-up">
            <Star className="w-4 h-4 mr-2" />
            Our Premium Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up animation-delay-100">
            Complete Travel Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
            Experience the perfect blend of luxury, comfort, and adventure with our comprehensive travel services
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className={cn(
                  "group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2",
                  "animate-fade-in-up",
                  service.delay
                )}
              >
                {/* Background Image */}
                <div className="relative h-48 overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url(${service.image})` }}
                  >
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300" />
                  </div>
                  
                  {/* Service Icon */}
                  <div className="absolute top-4 left-4">
                    <div className={cn(
                      "w-12 h-12 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center",
                      "group-hover:scale-110 transition-transform duration-300"
                    )}>
                      <IconComponent className={cn("w-6 h-6", service.textColor)} />
                    </div>
                  </div>

                  {/* Gradient Overlay */}
                  <div className={cn(
                    "absolute inset-0 bg-gradient-to-t",
                    service.color,
                    "opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                  )} />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-sm font-medium text-gray-500 mb-3">
                      {service.subtitle}
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <span
                          key={featureIndex}
                          className={cn(
                            "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium",
                            service.bgColor,
                            service.textColor
                          )}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button 
                    variant="outline" 
                    className={cn(
                      "w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600",
                      "transition-all duration-300 transform group-hover:scale-105"
                    )}
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>

                {/* Hover Effect Border */}
                <div className={cn(
                  "absolute inset-0 rounded-2xl border-2 border-transparent",
                  "group-hover:border-blue-200 transition-colors duration-300"
                )} />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-4 p-6 bg-white rounded-2xl shadow-lg animate-fade-in-up animation-delay-300">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-600">24/7 Support Available</span>
            </div>
            <div className="w-px h-6 bg-gray-300" />
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-gray-600">100% Secure Booking</span>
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

        .animation-delay-300 {
          animation-delay: 0.3s;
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

export default ServicesPreview; 