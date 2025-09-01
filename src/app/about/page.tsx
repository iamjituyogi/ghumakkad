'use client'
import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { Globe, Users, Shield, Star, MapPin, Heart, Award, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const AboutPage = () => {
  const whyChooseUs = [
    {
      icon: Shield,
      title: "Trusted & Verified",
      description: "All our partners are thoroughly verified and certified for your safety and peace of mind."
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support to assist you anytime, anywhere during your journey."
    },
    {
      icon: Star,
      title: "Premium Quality",
      description: "Handpicked hotels, expert guides, and well-maintained vehicles for the best experience."
    },
    {
      icon: Award,
      title: "Best Price Guarantee",
      description: "Competitive pricing without compromising on quality and service standards."
    },
    {
      icon: Heart,
      title: "Personalized Service",
      description: "Customized travel experiences tailored to your preferences and requirements."
    },
    {
      icon: Globe,
      title: "Wide Coverage",
      description: "Extensive network across 500+ destinations in India and international locations."
    }
  ];

  const stats = [
    { number: "10,000+", label: "Happy Travelers" },
    { number: "500+", label: "Destinations" },
    { number: "4.9/5", label: "Customer Rating" },
    { number: "5+", label: "Years Experience" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-green-600 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
              About <span className="text-yellow-300">Ghumakkad</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-100">
              Your trusted travel companion, making every journey memorable and worry-free
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Mission */}
            <div className="animate-fade-in-up">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To provide exceptional travel experiences that inspire, connect, and transform lives. We believe every journey should be more than just a trip – it should be an adventure that creates lasting memories and meaningful connections.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We strive to make travel accessible, comfortable, and enriching for everyone, while maintaining the highest standards of service quality and customer satisfaction.
              </p>
            </div>

            {/* Vision */}
            <div className="animate-fade-in-up animation-delay-100">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To become the most trusted and preferred travel partner in India, known for innovation, reliability, and exceptional customer experiences. We envision a world where travel is seamless, enriching, and accessible to all.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Through technology, personalized service, and sustainable practices, we aim to revolutionize the travel industry and create unforgettable journeys for millions of travelers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative animate-fade-in-up">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80"
                  alt="Ghumakkad Team"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">5+</div>
                  <div className="text-gray-600">Years of Excellence</div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="animate-fade-in-up animation-delay-100">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Founded in 2019, Ghumakkad began with a simple yet powerful vision: to make travel accessible, comfortable, and enriching for everyone. What started as a small team of travel enthusiasts has grown into a trusted travel companion for thousands of travelers.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Our journey has been marked by continuous innovation, unwavering commitment to quality, and deep understanding of what travelers truly need. From solo adventurers to family vacations, corporate retreats to luxury getaways, we&apos;ve been there every step of the way.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Today, we&apos;re proud to serve travelers across 500+ destinations, with a network of verified partners and a team of dedicated professionals who share our passion for exceptional travel experiences.
              </p>
              
              <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105">
                Meet Our Team
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              Why Choose <span className="text-blue-600">Ghumakkad</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-100">
              We go above and beyond to ensure your travel experience is nothing short of extraordinary
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className={cn(
                    "group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100",
                    "animate-fade-in-up",
                    `animation-delay-${(index + 1) * 100}`
                  )}
                >
                  <div className="bg-gradient-to-r from-blue-500 to-green-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={cn(
                  "text-center text-white",
                  "animate-fade-in-up",
                  `animation-delay-${(index + 1) * 100}`
                )}
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-100">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-fade-in-up animation-delay-200">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Passion</h3>
              <p className="text-gray-600">We&apos;re passionate about travel and committed to sharing that passion with every traveler we serve.</p>
            </div>

            <div className="text-center animate-fade-in-up animation-delay-300">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Excellence</h3>
              <p className="text-gray-600">We strive for excellence in every aspect of our service, from planning to execution.</p>
            </div>

            <div className="text-center animate-fade-in-up animation-delay-400">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Integrity</h3>
              <p className="text-gray-600">We operate with honesty, transparency, and integrity in all our dealings and relationships.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed animate-fade-in-up animation-delay-100">
            Join thousands of satisfied travelers who have experienced the magic of Ghumakkad
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-200">
            <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105">
              Start Planning
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

    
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

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-500 {
          animation-delay: 0.5s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }
      `}</style>
    </div>
  );
};

export default AboutPage; 