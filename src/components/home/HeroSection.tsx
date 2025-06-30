
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Heart, Stethoscope, Clock, Phone } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      {/* Floating Medical Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <Heart className="absolute top-20 left-10 w-8 h-8 text-hexacare-purple/20 animate-float" />
        <Stethoscope className="absolute top-32 right-20 w-10 h-10 text-hexacare-blue/20 animate-float-delayed" />
        <Heart className="absolute bottom-40 left-20 w-6 h-6 text-hexacare-purple/15 animate-float" />
        <Stethoscope className="absolute bottom-20 right-10 w-8 h-8 text-hexacare-blue/15 animate-float-delayed" />
        <Heart className="absolute top-1/2 left-1/4 w-4 h-4 text-hexacare-purple/10 animate-float-delayed" />
        <Stethoscope className="absolute top-1/3 right-1/3 w-6 h-6 text-hexacare-blue/10 animate-float" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          {/* Brand Logo */}
          <div className="mb-8">
            <img 
              src="/lovable-uploads/c6f4fd39-0e28-47c7-8e3a-877ba94832f7.png" 
              alt="Hexacare Health Logo" 
              className="h-20 w-auto mx-auto mb-4"
            />
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            24-Hour Clinical & Diagnostic Services in{' '}
            <span className="text-hexacare-blue">Badore, Ajah</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            <span className="text-hexacare-purple font-semibold italic">
              "Excellent service, swiftly delivered"
            </span>
            <br />
            Your trusted healthcare partner, always available when you need us most.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/book-appointment">
              <Button
                size="lg"
                className="bg-hexacare-blue hover:bg-hexacare-blue/90 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 animate-pulse-glow"
              >
                Book Appointment
              </Button>
            </Link>
            <a href="tel:+2348185555501">
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <Phone size={20} />
                Emergency: 08185555501
              </Button>
            </a>
          </div>

          {/* Location & Service Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-hexacare-blue text-2xl mb-2">🏥</div>
              <h3 className="font-semibold text-gray-900 text-sm">Head Office</h3>
              <p className="text-gray-600 text-xs">KC Bus Stop, Badore Road</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-hexacare-purple text-2xl mb-2">🌍</div>
              <h3 className="font-semibold text-gray-900 text-sm">Branch Office</h3>
              <p className="text-gray-600 text-xs">Azkol Fuel Station, Langbasa</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <Clock className="text-hexacare-blue w-6 h-6 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 text-sm">Always Open</h3>
              <p className="text-gray-600 text-xs">24 Hours Service</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-hexacare-purple text-2xl mb-2">🚑</div>
              <h3 className="font-semibold text-gray-900 text-sm">Emergency</h3>
              <p className="text-gray-600 text-xs">Rapid Response</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
