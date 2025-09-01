'use client';

import React, { useEffect, useState } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { MapPin, Shield, Car, Globe, ArrowRight, Play, Pause, Calendar, Users, MapPin as LocationIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const Banner = () => {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [bookingForm, setBookingForm] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    plan: 'premium'
  });

  const bannerData = [
    {
      id: 1,
      title: "Discover Amazing Destinations",
      subtitle: "Your journey begins with Ghumakkad",
      description: "Experience luxury hotels, professional guides, and premium vehicles for unforgettable adventures.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
      cta: "Explore Destinations",
      icon: Globe,
      color: "from-blue-600 to-cyan-600"
    },
    {
      id: 2,
      title: "Premium Hotel Accommodations",
      subtitle: "Comfort meets luxury",
      description: "Handpicked hotels that ensure your comfort and provide world-class amenities for a perfect stay.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      cta: "Book Hotels",
      icon: MapPin,
      color: "from-purple-600 to-pink-600"
    },
    {
      id: 3,
      title: "Expert Travel Guides",
      subtitle: "Your local destination experts",
      description: "Professional guides provide insider knowledge about destinations, attractions, and hidden gems for the perfect travel experience.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      cta: "Hire Guides",
      icon: Shield,
      color: "from-green-600 to-emerald-600"
    },
    {
      id: 4,
      title: "Quality Vehicle Fleet",
      subtitle: "Travel in style and comfort",
      description: "Well-maintained vehicles with experienced drivers for safe and comfortable transportation.",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
      cta: "Rent Vehicles",
      icon: Car,
      color: "from-orange-600 to-red-600"
    }
  ];

  const plans = [
    {
      id: 'basic',
      name: 'Basic Plan',
      price: '₹9,999',
      features: ['3-Star Hotel', 'Local Guide', 'Economy Vehicle'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      price: '₹19,999',
      features: ['4-Star Hotel', 'Expert Guide', 'Premium Vehicle'],
      color: 'from-purple-500 to-pink-500',
      popular: true
    },
    {
      id: 'vip',
      name: 'VIP Plan',
      price: '₹39,999',
      features: ['5-Star Hotel', 'Personal Guide', 'Luxury Vehicle'],
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  useEffect(() => {
    if (!api) return;

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  useEffect(() => {
    if (!api || !isPlaying) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [api, isPlaying]);

  const toggleAutoplay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', bookingForm);
    // Handle booking submission
  };

  return (
    <section className="relative w-full">
      <Carousel
        setApi={setApi}
        className="w-full"
        opts={{
          align: "start",
          loop: true,
        }}
      >
        <CarouselContent className="-ml-0">
          {bannerData.map((slide, index) => {
            const IconComponent = slide.icon;
            return (
              <CarouselItem key={slide.id} className="pl-0">
                <div className="relative h-screen overflow-hidden">
                  {/* Background Image */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                      backgroundImage: `url(${slide.image})`,
                    }}
                  >
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/40" />
                    
                    {/* Gradient Overlay */}
                    <div className={cn(
                      "absolute inset-0 bg-gradient-to-r",
                      slide.color,
                      "opacity-20"
                    )} />
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex items-center justify-center h-full">
                    <div className="text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                      {/* Icon */}
                      <div className="flex justify-center mb-6">
                        <div className={cn(
                          "w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center",
                          "border border-white/30"
                        )}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                      </div>

                      {/* Subtitle */}
                      <p className="text-lg md:text-xl font-medium text-white/90 mb-4">
                        {slide.subtitle}
                      </p>

                      {/* Title */}
                      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                        {slide.title}
                      </h1>

                      {/* Description */}
                      <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
                        {slide.description}
                      </p>

                      {/* CTA Button */}
                      <Button 
                        size="lg" 
                        className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105"
                      >
                        {slide.cta}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>

     

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex space-x-2">
            {bannerData.map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={cn("w-3 h-3 rounded-full transition-all duration-300", current === index ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75")}
              />
            ))}
          </div>
        </div>
      </Carousel>

      {/* Scroll Indicator */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 z-20">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner; 