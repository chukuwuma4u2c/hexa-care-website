
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Heart, Stethoscope, Clock, Phone, Star, CheckCircle } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-hexacare-blue/10 rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-hexacare-purple/10 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-hexacare-blue/10 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-hexacare-purple/10 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        
        {/* Floating Medical Icons */}
        <Heart className="absolute top-20 left-1/4 w-8 h-8 text-hexacare-purple/20 animate-float" />
        <Stethoscope className="absolute top-32 right-1/3 w-10 h-10 text-hexacare-blue/20 animate-float-delayed" />
        <Heart className="absolute bottom-40 right-1/4 w-6 h-6 text-hexacare-purple/15 animate-float" />
        <Stethoscope className="absolute bottom-20 left-1/3 w-8 h-8 text-hexacare-blue/15 animate-float-delayed" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Trust Indicators */}
          <div className="mb-6 flex justify-center items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span>Trusted by 10,000+ patients</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Licensed & Certified</span>
            </div>
          </div>

          {/* Brand Logo */}
          <div className="mb-8 animate-fade-in-up">
            <img 
              src="/lovable-uploads/c6f4fd39-0e28-47c7-8e3a-877ba94832f7.png" 
              alt="Hexacare Health Logo" 
              className="h-16 md:h-20 w-auto mx-auto mb-4"
            />
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <span className="block mb-2">Professional Healthcare</span>
            <span className="text-hexacare-blue">Excellence in Ajah</span>
          </h1>

          {/* Enhanced Tagline */}
          <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-xl md:text-2xl text-gray-700 mb-4 max-w-4xl mx-auto leading-relaxed">
              Comprehensive medical services delivered with precision and care
            </p>
            <p className="text-2xl md:text-3xl text-hexacare-purple font-bold mb-6">
              "Excellent service, swiftly delivered"
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Advanced diagnostics • Expert specialists • Compassionate care • 24/7 availability
            </p>
          </div>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link to="/book-appointment">
              <Button
                size="lg"
                className="bg-hexacare-blue hover:bg-hexacare-blue/90 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl rounded-full"
              >
                Book Your Appointment
                <span className="ml-2">→</span>
              </Button>
            </Link>
            <a href="tel:+2348185555501">
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl rounded-full flex items-center gap-2"
              >
                <Phone size={20} className="animate-pulse" />
                Emergency: 08185555501
              </Button>
            </a>
          </div>

          {/* Enhanced Service Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-hexacare-blue/10">
              <div className="text-hexacare-blue text-3xl mb-3">🏥</div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Main Clinic</h3>
              <p className="text-gray-600 text-sm">KC Bus Stop, Badore Road</p>
              <p className="text-hexacare-blue text-xs mt-1">Opposite MFM Church</p>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-hexacare-purple/10">
              <div className="text-hexacare-purple text-3xl mb-3">🌍</div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Branch Office</h3>
              <p className="text-gray-600 text-sm">Azkol Fuel Station</p>
              <p className="text-hexacare-purple text-xs mt-1">Langbasa Road</p>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-hexacare-blue/10">
              <Clock className="text-hexacare-blue w-8 h-8 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 text-lg mb-2">24/7 Service</h3>
              <p className="text-gray-600 text-sm">Always Open</p>
              <p className="text-hexacare-blue text-xs mt-1">Never Closed</p>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-hexacare-purple/10">
              <div className="text-hexacare-purple text-3xl mb-3">🚑</div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Emergency</h3>
              <p className="text-gray-600 text-sm">Rapid Response</p>
              <p className="text-hexacare-purple text-xs mt-1">Life-saving care</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
