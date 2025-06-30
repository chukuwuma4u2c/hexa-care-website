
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
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-hexacare-blue to-hexacare-purple rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">H</span>
              </div>
              <span className="text-xl font-bold text-hexacare-blue">Hexacare Health</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-sm font-medium transition-colors hover:text-hexacare-blue ${
                    location.pathname === item.path
                      ? 'text-hexacare-blue border-b-2 border-hexacare-blue pb-1'
                      : 'text-gray-600'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Link to="/book-appointment">
                <Button className="bg-hexacare-blue hover:bg-hexacare-blue/90 animate-pulse-glow">
                  Book Appointment
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <div className="container mx-auto px-4 py-4">
              <nav className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`text-sm font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'text-hexacare-blue'
                        : 'text-gray-600 hover:text-hexacare-blue'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link to="/book-appointment" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-hexacare-blue hover:bg-hexacare-blue/90">
                    Book Appointment
                  </Button>
                </Link>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Sticky Footer CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t shadow-lg">
        <div className="flex items-center justify-around py-2">
          <a
            href="tel:+2348012345678"
            className="flex flex-col items-center space-y-1 p-2 text-hexacare-blue"
          >
            <Phone size={20} />
            <span className="text-xs">Call</span>
          </a>
          <Link
            to="/contact"
            className="flex flex-col items-center space-y-1 p-2 text-hexacare-blue"
          >
            <MapPin size={20} />
            <span className="text-xs">Find Us</span>
          </Link>
          <a
            href="https://wa.me/2348012345678"
            className="flex flex-col items-center space-y-1 p-2 text-hexacare-purple"
          >
            <MessageCircle size={20} />
            <span className="text-xs">Chat</span>
          </a>
        </div>
      </div>
    </>
  );
};

export default Navigation;
