import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-xl border-b border-gray-100' : 'bg-white shadow-sm'
      }`}>
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-20">
            
            {/* Enhanced Logo Section */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <img 
                  src="/lovable-uploads/c6f4fd39-0e28-47c7-8e3a-877ba94832f7.png" 
                  alt="Hexacare Health Logo" 
                  className="h-20 w-auto transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-hexacare-blue/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></div>
              </div>
            </Link>

            {/* Enhanced Desktop Navigation with Professional Typography */}
            <nav className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-5 py-2.5 text-[15px] font-bold tracking-wide rounded-lg transition-all duration-200 ${
                    location.pathname === item.path
                      ? 'text-hexacare-blue bg-hexacare-blue/10 shadow-sm font-extrabold'
                      : 'text-slate-600 hover:text-hexacare-blue hover:bg-hexacare-blue/5 font-bold'
                  }`}
                  style={{ 
                    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                    letterSpacing: '0.025em',
                    fontWeight: location.pathname === item.path ? '800' : '700'
                  }}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Enhanced CTA Section */}
            <div className="hidden md:flex items-center space-x-6">
              <a
                href="tel:+2348185555501"
                className="flex items-center space-x-2 text-sm bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent hover:from-blue-600 hover:to-purple-700 transition-all duration-200 font-bold group"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', fontWeight: '700' }}
              >
                <Phone size={16} className="group-hover:animate-pulse text-blue-500" />
                <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Call Now</span>
              </a>
              <Link to="/book-appointment">
                <Button className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 px-6 py-2.5 rounded-lg font-bold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-white text-[14px] tracking-wide" style={{ fontWeight: '700' }}>
                  Book Appointment
                </Button>
              </Link>
            </div>

            {/* Enhanced Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-blue-50 transition-colors duration-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} className="text-slate-600" /> : <Menu size={24} className="text-slate-600" />}
            </button>
          </div>
        </div>

        {/* Enhanced Mobile Menu with Professional Typography */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/98 backdrop-blur-lg border-t border-gray-100 shadow-xl">
            <div className="container mx-auto px-4 py-6">
              <nav className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`block px-4 py-3 text-[16px] font-bold tracking-wide rounded-lg transition-all duration-200 ${
                      location.pathname === item.path
                        ? 'text-hexacare-blue bg-hexacare-blue/10 shadow-sm font-extrabold'
                        : 'text-slate-600 hover:text-hexacare-blue hover:bg-hexacare-blue/5 font-bold'
                    }`}
                    style={{ 
                      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                      letterSpacing: '0.025em',
                      fontWeight: location.pathname === item.path ? '800' : '700'
                    }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Enhanced Mobile CTA */}
                <div className="pt-4 border-t border-gray-100 mt-4">
                  <Link to="/book-appointment" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 py-3 rounded-lg font-bold shadow-lg text-white text-[15px] tracking-wide" style={{ fontWeight: '700' }}>
                      Book Appointment
                    </Button>
                  </Link>
                </div>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Enhanced Mobile Sticky Footer CTA with Professional Typography */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100 shadow-2xl">
        <div className="flex items-center justify-around py-3">
          <a
            href="tel:+2348185555501"
            className="flex flex-col items-center space-y-1 p-2 text-hexacare-blue hover:bg-hexacare-blue/10 rounded-lg transition-all duration-200 group"
          >
            <Phone size={20} className="group-hover:animate-pulse" />
            <span className="text-xs font-bold tracking-wide" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', fontWeight: '700' }}>Call Now</span>
          </a>
          <Link
            to="/contact"
            className="flex flex-col items-center space-y-1 p-2 text-hexacare-blue hover:bg-hexacare-blue/10 rounded-lg transition-all duration-200"
          >
            <MapPin size={20} />
            <span className="text-xs font-bold tracking-wide" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', fontWeight: '700' }}>Find Us</span>
          </Link>
          <a
            href="https://wa.me/2348185555501"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center space-y-1 p-2 text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200 group"
          >
            <MessageCircle size={20} className="group-hover:animate-pulse" />
            <span className="text-xs font-bold tracking-wide" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', fontWeight: '700' }}>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
};

export default Navigation;