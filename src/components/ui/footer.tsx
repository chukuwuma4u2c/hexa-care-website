
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-hexacare-blue to-hexacare-purple rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">H</span>
              </div>
              <span className="text-xl font-bold">Hexacare Health</span>
            </div>
            <p className="text-gray-300 mb-4">
              Swift, compassionate healthcare in Ajah Badore. Excellence delivered when you need it most.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-hexacare-blue transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-hexacare-purple transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-hexacare-blue transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/services/general-practice" className="text-gray-300 hover:text-white transition-colors">General Practice</Link></li>
              <li><Link to="/services/womens-health" className="text-gray-300 hover:text-white transition-colors">Women's Health</Link></li>
              <li><Link to="/services/diagnostics" className="text-gray-300 hover:text-white transition-colors">Diagnostics & Lab</Link></li>
              <li><Link to="/services/chronic-care" className="text-gray-300 hover:text-white transition-colors">Chronic Care</Link></li>
              <li><Link to="/services/home-services" className="text-gray-300 hover:text-white transition-colors">Home Services</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-hexacare-blue mt-0.5" />
                <p className="text-gray-300">
                  123 Badore Road, Ajah<br />
                  Lagos State, Nigeria
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-hexacare-purple" />
                <p className="text-gray-300">+234 801 234 5678</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-hexacare-blue" />
                <p className="text-gray-300">info@hexacarehealth.com</p>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-hexacare-purple mt-0.5" />
                <div className="text-gray-300">
                  <p>Mon - Sun: 8:00 AM - 8:00 PM</p>
                  <p className="text-sm">24/7 Emergency Services</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 Hexacare Health Clinics & Diagnostics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
