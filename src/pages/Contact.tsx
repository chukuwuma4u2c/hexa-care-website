
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Star } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-hexacare-blue rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-hexacare-purple rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <img 
            src="/lovable-uploads/c6f4fd39-0e28-47c7-8e3a-877ba94832f7.png" 
            alt="Hexacare Health Logo" 
            className="h-16 w-auto mx-auto mb-6 animate-fade-in-up"
          />
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Get in <span className="text-hexacare-blue">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            We're here to help 24/7. Reach out for appointments, questions, or emergency care.
          </p>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="py-6 bg-red-600 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Phone className="w-6 h-6 animate-pulse" />
              <span className="text-lg font-semibold">24/7 Emergency Hotline</span>
            </div>
            <a href="tel:+2348185555501" className="flex items-center gap-2 bg-white text-red-600 px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition-colors">
              <Phone className="w-5 h-5" />
              08185555501
            </a>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-lg text-gray-600">Multiple ways to reach our medical team</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-hexacare-blue/20">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Emergency Line</h3>
                <p className="text-gray-600 mb-4">24/7 Available</p>
                <a href="tel:+2348185555501" className="text-red-600 font-bold text-lg hover:underline">
                  08185555501
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-hexacare-purple/20">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-hexacare-purple" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">WhatsApp</h3>
                <p className="text-gray-600 mb-4">Quick Chat</p>
                <a href="https://wa.me/2348185555501" className="text-hexacare-purple font-bold hover:underline">
                  Chat Now
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-hexacare-blue/20">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-hexacare-blue" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-600 mb-4">Send Message</p>
                <a href="mailto:info@hexacarehealth.com" className="text-hexacare-blue font-bold hover:underline">
                  info@hexacarehealth.com
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 hover:border-green-500/20">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Service Hours</h3>
                <p className="text-gray-600 mb-4">Always Open</p>
                <p className="text-green-600 font-bold">24/7</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Locations</h2>
            <p className="text-lg text-gray-600">Conveniently located to serve you better</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-hexacare-blue to-blue-600 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Head Office</h3>
                <div className="flex items-center gap-2 text-blue-100">
                  <Star className="w-5 h-5 fill-current" />
                  <span>Main Facility</span>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 text-hexacare-blue mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">KC Bus Stop, Badore Road</p>
                      <p className="text-gray-600">Opposite MFM Church, Lagos, Nigeria</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-6 h-6 text-hexacare-blue" />
                    <span className="text-gray-900 font-semibold">08185555501</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-hexacare-blue" />
                    <span className="text-gray-900">24 Hours Daily</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-hexacare-purple to-purple-600 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Branch Office</h3>
                <div className="flex items-center gap-2 text-purple-100">
                  <MapPin className="w-5 h-5" />
                  <span>Additional Location</span>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 text-hexacare-purple mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Azkol Fuel Station</p>
                      <p className="text-gray-600">Langbasa Addo Road, Lekki Ajah, Lagos 101245</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-6 h-6 text-hexacare-purple" />
                    <span className="text-gray-900 font-semibold">08185555501</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-hexacare-purple" />
                    <span className="text-gray-900">24 Hours Daily</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form & Quick Actions */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              <Card className="shadow-xl">
                <CardContent className="p-8">
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-hexacare-blue focus:border-transparent transition-all"
                          placeholder="Your first name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-hexacare-blue focus:border-transparent transition-all"
                          placeholder="Your last name"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-hexacare-blue focus:border-transparent transition-all"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-hexacare-blue focus:border-transparent transition-all"
                        placeholder="+234 xxx xxx xxxx"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Subject *
                      </label>
                      <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-hexacare-blue focus:border-transparent transition-all">
                        <option>General Inquiry</option>
                        <option>Appointment Request</option>
                        <option>Medical Question</option>
                        <option>Emergency</option>
                        <option>Feedback</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-hexacare-blue focus:border-transparent transition-all"
                        placeholder="Tell us how we can help you..."
                      ></textarea>
                    </div>

                    <Button className="w-full bg-hexacare-blue hover:bg-hexacare-blue/90 py-3 text-lg rounded-xl font-semibold flex items-center justify-center gap-2">
                      <Send className="w-5 h-5" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Need Immediate Help?</h2>
              
              <div className="space-y-4 mb-8">
                <a href="tel:+2348185555501">
                  <Button className="w-full bg-red-600 hover:bg-red-700 py-4 text-lg rounded-xl font-semibold flex items-center justify-center gap-3 shadow-lg">
                    <Phone size={24} className="animate-pulse" />
                    Emergency: 08185555501
                  </Button>
                </a>
                
                <a href="https://wa.me/2348185555501">
                  <Button 
                    variant="outline" 
                    className="w-full border-2 border-hexacare-purple text-hexacare-purple hover:bg-hexacare-purple hover:text-white py-4 text-lg rounded-xl font-semibold flex items-center justify-center gap-3 shadow-lg"
                  >
                    <MessageCircle size={24} />
                    Chat on WhatsApp
                  </Button>
                </a>

                <Link to="/book-appointment">
                  <Button className="w-full bg-hexacare-blue hover:bg-hexacare-blue/90 py-4 text-lg rounded-xl font-semibold shadow-lg">
                    Book Appointment Online
                  </Button>
                </Link>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-hexacare-blue/20">
                <h3 className="font-bold text-gray-900 mb-4 text-2xl">24/7 Emergency Care</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  For life-threatening emergencies or urgent medical situations, 
                  call our emergency hotline immediately or visit our clinic directly.
                </p>
                <div className="bg-white rounded-xl p-6 mb-6 shadow-lg">
                  <p className="text-hexacare-purple font-bold text-center text-lg italic">
                    "Excellent service, swiftly delivered"
                  </p>
                </div>
                <a href="tel:+2348185555501">
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold">
                    Call Emergency Now
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
