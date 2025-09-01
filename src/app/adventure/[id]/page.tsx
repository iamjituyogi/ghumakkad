'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MapPin, Star, Clock, Car, ArrowLeft, Users, Calendar, Phone, Mail, Globe, Shield, Heart, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const AdventurePage = ({ params }: { params: { id: string } }) => {
  const adventureData = {
    'city-palace': {
      id: 'city-palace',
      name: "City Palace",
      location: "Udaipur City Center",
      distance: "0.5 km",
      duration: "2-3 hours",
      rating: 4.8,
      reviews: 1247,
      description: "The magnificent City Palace complex overlooking Lake Pichola is a stunning example of Rajasthani architecture. Built over 400 years, this palace complex features a blend of Rajasthani, Mughal, Medieval, European, and Chinese architecture. The palace is still the residence of the royal family and houses a museum with royal artifacts, paintings, and historical items.",
      longDescription: "The City Palace of Udaipur is one of the most beautiful and well-preserved palaces in Rajasthan. Built by Maharana Udai Singh II in 1559, this architectural marvel stands on the east bank of Lake Pichola. The palace complex consists of 11 palaces, each built by different rulers over centuries, creating a unique blend of architectural styles. The palace offers breathtaking views of the lake and the city, making it a photographer's paradise. Inside, visitors can explore the Crystal Gallery, the Vintage Car Collection, and various courtyards and gardens that showcase the opulence of the Mewar dynasty.",
      price: "₹500",
      category: "Palace",
      highlights: ["Royal Architecture", "Lake View", "Museum", "Photography", "Historical Significance", "Crystal Gallery"],
      images: [
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
      ],
      openingHours: "9:00 AM - 5:30 PM",
      bestTime: "October to March",
      contact: "+91 294 241 9021",
      email: "info@citypalaceudaipur.com",
      website: "www.citypalaceudaipur.com",
      facilities: ["Parking", "Restrooms", "Gift Shop", "Café", "Guided Tours", "Wheelchair Access"],
      tips: [
        "Visit early morning to avoid crowds",
        "Don't miss the sunset view from the terrace",
        "Photography is allowed but may require additional fees",
        "Wear comfortable shoes as there's lots of walking",
        "Book guided tours for better understanding of history"
      ]
    },
    'lake-palace': {
      id: 'lake-palace',
      name: "Lake Palace",
      location: "Lake Pichola",
      distance: "1.2 km",
      duration: "3-4 hours",
      rating: 4.9,
      reviews: 892,
      description: "The iconic white marble palace floating on Lake Pichola is one of the most photographed landmarks in Udaipur. Originally built as a summer palace, it's now a luxury hotel that offers an unforgettable experience with its stunning architecture and breathtaking lake views.",
      longDescription: "The Lake Palace, also known as Jag Niwas, is a stunning white marble palace that appears to float on the serene waters of Lake Pichola. Built in 1746 by Maharana Jagat Singh II, this architectural marvel was originally designed as a summer palace for the royal family. Today, it's one of the most luxurious hotels in the world, offering guests an experience of royal living. The palace features intricate marble work, beautiful courtyards, and stunning views of the surrounding lake and city. The boat ride to reach the palace is an experience in itself, offering spectacular views of the palace from the water.",
      price: "₹2000",
      category: "Palace",
      highlights: ["Floating Palace", "Luxury Hotel", "Boat Ride", "Sunset Views", "Marble Architecture", "Royal Experience"],
      images: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
      ],
      openingHours: "24/7 (Hotel)",
      bestTime: "October to March",
      contact: "+91 294 252 8800",
      email: "reservations@tajhotels.com",
      website: "www.tajhotels.com",
      facilities: ["Luxury Accommodation", "Fine Dining", "Spa", "Swimming Pool", "Boat Service", "Concierge"],
      tips: [
        "Book boat rides in advance",
        "Sunset views are spectacular",
        "Dress appropriately for luxury dining",
        "Photography is allowed in public areas",
        "Consider staying overnight for the full experience"
      ]
    },
    'jag-mandir': {
      id: 'jag-mandir',
      name: "Jag Mandir Palace",
      location: "Lake Pichola Island",
      distance: "1.5 km",
      duration: "2-3 hours",
      rating: 4.7,
      reviews: 567,
      description: "A beautiful island palace with stunning gardens and architectural marvels in the middle of Lake Pichola. This palace offers a peaceful retreat with its beautiful courtyards and lake views.",
      longDescription: "Jag Mandir Palace, also known as the 'Lake Garden Palace', is a stunning island palace located in the middle of Lake Pichola. Built in the 17th century by Maharana Karan Singh, this palace served as a refuge for Prince Khurram (later Emperor Shah Jahan) during his rebellion against his father. The palace features beautiful gardens, marble pavilions, and stunning architecture that reflects the grandeur of the Mewar dynasty. The palace is accessible by boat and offers visitors a peaceful escape from the city with its serene atmosphere and beautiful lake views.",
      price: "₹800",
      category: "Palace",
      highlights: ["Island Palace", "Gardens", "Boat Access", "Historical", "Peaceful Atmosphere", "Lake Views"],
      images: [
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
      ],
      openingHours: "9:00 AM - 6:00 PM",
      bestTime: "October to March",
      contact: "+91 294 241 9021",
      email: "info@jagmandir.com",
      website: "www.jagmandir.com",
      facilities: ["Boat Service", "Restaurant", "Garden Tours", "Photography", "Restrooms"],
      tips: [
        "Book boat rides in advance",
        "Visit during sunset for best photos",
        "Explore the gardens thoroughly",
        "Bring water and snacks",
        "Check weather conditions before visiting"
      ]
    },
    'monsoon-palace': {
      id: 'monsoon-palace',
      name: "Monsoon Palace",
      location: "Sajjangarh",
      distance: "5 km",
      duration: "3-4 hours",
      rating: 4.6,
      reviews: 423,
      description: "Perched on a hilltop, offering panoramic views of Udaipur city and the surrounding Aravalli hills. This palace is perfect for sunset views and photography.",
      longDescription: "The Monsoon Palace, also known as Sajjangarh Palace, is perched on a hilltop at an elevation of 3100 feet above sea level. Built by Maharana Sajjan Singh in 1884, this palace was originally intended to be a nine-story astronomical center and was later converted into a monsoon palace. The palace offers breathtaking panoramic views of Udaipur city, Lake Pichola, and the surrounding Aravalli hills. The sunset views from this palace are absolutely spectacular, making it a favorite spot for photographers and nature lovers. The palace also houses a small museum and offers guided tours explaining its history and significance.",
      price: "₹300",
      category: "Palace",
      highlights: ["Hilltop Views", "Sunset Point", "Photography", "Nature", "Panoramic Views", "Historical"],
      images: [
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
      ],
      openingHours: "8:00 AM - 6:00 PM",
      bestTime: "October to March",
      contact: "+91 294 241 9021",
      email: "info@monsoonpalace.com",
      website: "www.monsoonpalace.com",
      facilities: ["Parking", "Restrooms", "Café", "Viewing Points", "Photography", "Guided Tours"],
      tips: [
        "Visit during sunset for best views",
        "Bring warm clothes as it gets windy",
        "Book transportation in advance",
        "Don't miss the panoramic city views",
        "Photography is highly recommended"
      ]
    },
    'fateh-sagar': {
      id: 'fateh-sagar',
      name: "Fateh Sagar Lake",
      location: "North Udaipur",
      distance: "3 km",
      duration: "2-3 hours",
      rating: 4.5,
      reviews: 789,
      description: "A beautiful artificial lake with three islands, perfect for boating and enjoying the scenic beauty. The lake offers various water activities and stunning sunset views.",
      longDescription: "Fateh Sagar Lake is one of the most beautiful artificial lakes in Udaipur, built by Maharana Fateh Singh in 1678. The lake is surrounded by the Aravalli hills and features three islands - Nehru Park, a public park with a boat-shaped restaurant; the Solar Observatory; and the Udaipur Solar Observatory. The lake is perfect for boating, especially during sunset when the golden light reflects off the water. The surrounding area offers various recreational activities and is a popular spot for locals and tourists alike. The lake also plays a crucial role in the city's water supply and is a haven for migratory birds during winter.",
      price: "₹200",
      category: "Lake",
      highlights: ["Boating", "Islands", "Sunset", "Relaxation", "Bird Watching", "Water Activities"],
      images: [
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
      ],
      openingHours: "6:00 AM - 8:00 PM",
      bestTime: "October to March",
      contact: "+91 294 241 9021",
      email: "info@fatehsagar.com",
      website: "www.fatehsagar.com",
      facilities: ["Boating", "Restaurants", "Parks", "Walking Trails", "Photography", "Bird Watching"],
      tips: [
        "Visit during sunset for best views",
        "Book boat rides in advance",
        "Explore all three islands",
        "Bring camera for photography",
        "Try local food at restaurants"
      ]
    },
    'saheliyon-ki-bari': {
      id: 'saheliyon-ki-bari',
      name: "Saheliyon Ki Bari",
      location: "Lake Palace Road",
      distance: "1 km",
      duration: "1-2 hours",
      rating: 4.4,
      reviews: 345,
      description: "A beautiful garden built for the royal ladies, featuring fountains, lotus pools, and marble pavilions. This peaceful garden offers a perfect escape from the city hustle.",
      longDescription: "Saheliyon Ki Bari, meaning 'Garden of the Maidens', is a beautiful garden built by Maharana Sangram Singh II in the 18th century for the royal ladies. The garden features stunning fountains, lotus pools, marble pavilions, and beautiful flower beds. The garden was designed to provide a peaceful retreat for the royal ladies and their friends. The main attraction is the central fountain with 144 jets that create a spectacular water display. The garden also houses a small museum showcasing royal artifacts and photographs. The peaceful atmosphere and beautiful landscaping make it a perfect spot for relaxation and photography.",
      price: "₹100",
      category: "Garden",
      highlights: ["Royal Gardens", "Fountains", "Marble Work", "Peaceful", "Historical", "Photography"],
      images: [
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
      ],
      openingHours: "8:00 AM - 7:00 PM",
      bestTime: "October to March",
      contact: "+91 294 241 9021",
      email: "info@saheliyonkibari.com",
      website: "www.saheliyonkibari.com",
      facilities: ["Gardens", "Fountains", "Museum", "Restrooms", "Photography", "Guided Tours"],
      tips: [
        "Visit early morning for best photos",
        "Don't miss the central fountain",
        "Explore the museum",
        "Bring water and comfortable shoes",
        "Perfect for family visits"
      ]
    },
    'saheliyon-ki-bari': {
      id: 'saheliyon-ki-bari',
      name: "Saheliyon Ki Bari",
      location: "Lake Palace Road",
      distance: "1 km",
      duration: "1-2 hours",
      rating: 4.4,
      reviews: 345,
      description: "A beautiful garden built for the royal ladies, featuring fountains, lotus pools, and marble pavilions. This peaceful garden offers a perfect escape from the city hustle.",
      longDescription: "Saheliyon Ki Bari, meaning 'Garden of the Maidens', is a beautiful garden built by Maharana Sangram Singh II in the 18th century for the royal ladies. The garden features stunning fountains, lotus pools, marble pavilions, and beautiful flower beds. The garden was designed to provide a peaceful retreat for the royal ladies and their friends. The main attraction is the central fountain with 144 jets that create a spectacular water display. The garden also houses a small museum showcasing royal artifacts and photographs. The peaceful atmosphere and beautiful landscaping make it a perfect spot for relaxation and photography.",
      price: "₹100",
      category: "Garden",
      highlights: ["Royal Gardens", "Fountains", "Marble Work", "Peaceful", "Historical", "Photography"],
      images: [
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
      ],
      openingHours: "8:00 AM - 7:00 PM",
      bestTime: "October to March",
      contact: "+91 294 241 9021",
      email: "info@saheliyonkibari.com",
      website: "www.saheliyonkibari.com",
      facilities: ["Gardens", "Fountains", "Museum", "Restrooms", "Photography", "Guided Tours"],
      tips: [
        "Visit early morning for best photos",
        "Don't miss the central fountain",
        "Explore the museum",
        "Bring water and comfortable shoes",
        "Perfect for family visits"
      ]
    }
  };

  const adventure = adventureData[params.id as keyof typeof adventureData];

  if (!adventure) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Adventure Not Found</h1>
          <p className="text-gray-600 mb-8">The adventure you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/">
            <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <img
          src={adventure.images[0]}
          alt={adventure.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Back Button */}
        <div className="absolute top-6 left-6">
          <Link href="/">
            <Button variant="outline" className="bg-white/90 backdrop-blur-sm hover:bg-white">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Adventures
            </Button>
          </Link>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2">
                    {adventure.name}
                  </h1>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span>{adventure.location}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center bg-yellow-100 px-3 py-1 rounded-full">
                    <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                    <span className="font-semibold">{adventure.rating}</span>
                    <span className="text-sm text-gray-600 ml-1">({adventure.reviews})</span>
                  </div>
                  <div className="bg-blue-100 px-3 py-1 rounded-full">
                    <span className="font-semibold text-blue-600">{adventure.price}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Adventure</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{adventure.longDescription}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <p className="font-semibold text-gray-900">Duration</p>
                    <p className="text-gray-600">{adventure.duration}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Car className="w-5 h-5 text-green-600 mr-3" />
                  <div>
                    <p className="font-semibold text-gray-900">Distance</p>
                    <p className="text-gray-600">{adventure.distance}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 text-purple-600 mr-3" />
                  <div>
                    <p className="font-semibold text-gray-900">Best Time</p>
                    <p className="text-gray-600">{adventure.bestTime}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Users className="w-5 h-5 text-orange-600 mr-3" />
                  <div>
                    <p className="font-semibold text-gray-900">Opening Hours</p>
                    <p className="text-gray-600">{adventure.openingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {adventure.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Travel Tips</h2>
              <div className="space-y-4">
                {adventure.tips.map((tip, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <span className="text-green-600 font-semibold text-sm">{index + 1}</span>
                    </div>
                    <p className="text-gray-700">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Info */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Info</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Category</span>
                  <span className="font-semibold text-gray-900">{adventure.category}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Rating</span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                    <span className="font-semibold">{adventure.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Reviews</span>
                  <span className="font-semibold text-gray-900">{adventure.reviews}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Price</span>
                  <span className="font-semibold text-blue-600">{adventure.price}</span>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-600">{adventure.contact}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-green-600 mr-3" />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">{adventure.email}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Globe className="w-5 h-5 text-purple-600 mr-3" />
                  <div>
                    <p className="font-semibold text-gray-900">Website</p>
                    <p className="text-gray-600">{adventure.website}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Facilities */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Facilities</h3>
              <div className="grid grid-cols-1 gap-2">
                {adventure.facilities.map((facility, index) => (
                  <div key={index} className="flex items-center">
                    <Check className="w-4 h-4 text-green-500 mr-2" />
                    <span className="text-gray-700">{facility}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="space-y-4">
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Book This Adventure
                </Button>
                <Button 
                  variant="outline"
                  className="w-full border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  <Heart className="mr-2 h-5 w-5" />
                  Add to Wishlist
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdventurePage; 