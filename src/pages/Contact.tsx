import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4 text-center">
          <img 
            src="/lovable-uploads/c6f4fd39-0e28-47c7-8e3a-877ba94832f7.png" 
            alt="Hexacare Health Logo" 
            className="h-16 w-auto mx-auto mb-6"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get in <span className="text-hexacare-blue">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're here to help 24/7. Reach out to us for appointments, questions, or emergency care.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
              <CardContent className="p-6">
                <Phone className="w-12 h-12 text-hexacare-blue mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Emergency Hotline</h3>
                <p className="text-gray-600 mb-2">24/7 Available</p>
                <a href="tel:+2348185555501" className="text-hexacare-blue font-semibold hover:underline text-lg">
                  08185555501
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
              <CardContent className="p-6">
                <Mail className="w-12 h-12 text-hexacare-purple mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-600 mb-2">Send us a message</p>
                <a href="mailto:info@hexacarehealth.com" className="text-hexacare-purple font-semibold hover:underline">
                  info@hexacarehealth.com
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
              <CardContent className="p-6">
                <MapPin className="w-12 h-12 text-hexacare-blue mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Head Office</h3>
                <p className="text-gray-600 mb-2">Main Location</p>
                <p className="text-hexacare-blue font-semibold text-sm">
                  KC Bus Stop, Badore Road<br />
                  Opposite MFM Church<br />
                  Lagos, Nigeria
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
              <CardContent className="p-6">
                <Clock className="w-12 h-12 text-hexacare-purple mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Service Hours</h3>
                <p className="text-gray-600 mb-2">Always Open</p>
                <p className="text-hexacare-purple font-semibold">
                  24 Hours<br />
                  7 Days a Week
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Branch Office Info */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Locations</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-2 border-hexacare-blue/20">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-hexacare-blue mb-4">Head Office</h3>
                  <div className="space-y-2">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-5 h-5 text-hexacare-blue mt-1 flex-shrink-0" />
                      <span>KC Bus Stop, Badore Road, Opposite MFM Church, Lagos, Nigeria</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-5 h-5 text-hexacare-blue" />
                      <span>08185555501</span>
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-hexacare-purple/20">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-hexacare-purple mb-4">Branch Office</h3>
                  <div className="space-y-2">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-5 h-5 text-hexacare-purple mt-1 flex-shrink-0" />
                      <span>Azkol Fuel Station, Langbasa Addo Road, Lekki Ajah, Lagos, Nigeria 101245</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-5 h-5 text-hexacare-purple" />
                      <span>08185555501</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Contact Form and Quick Actions */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              <Card>
                <CardContent className="p-6">
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hexacare-blue focus:border-transparent"
                          placeholder="Your first name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hexacare-blue focus:border-transparent"
                          placeholder="Your last name"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hexacare-blue focus:border-transparent"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hexacare-blue focus:border-transparent"
                        placeholder="+234 xxx xxx xxxx"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hexacare-blue focus:border-transparent">
                        <option>General Inquiry</option>
                        <option>Appointment Request</option>
                        <option>Medical Question</option>
                        <option>Emergency</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message
                      </label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hexacare-blue focus:border-transparent"
                        placeholder="Tell us how we can help you..."
                      ></textarea>
                    </div>

                    <Button className="w-full bg-hexacare-blue hover:bg-hexacare-blue/90 py-3 text-lg">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Immediate Help</h2>
              
              <div className="space-y-4 mb-8">
                <a href="tel:+2348185555501">
                  <Button className="w-full bg-red-600 hover:bg-red-700 py-4 text-lg flex items-center justify-center gap-2">
                    <Phone size={24} />
                    Emergency Call: 08185555501
                  </Button>
                </a>
                
                <a href="https://wa.me/2348185555501">
                  <Button 
                    variant="outline" 
                    className="w-full border-hexacare-purple text-hexacare-purple hover:bg-hexacare-purple hover:text-white py-4 text-lg flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={24} />
                    Chat on WhatsApp
                  </Button>
                </a>

                <Link to="/book-appointment">
                  <Button className="w-full bg-hexacare-blue hover:bg-hexacare-blue/90 py-4 text-lg">
                    Book Appointment Online
                  </Button>
                </Link>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg p-6 border-2 border-hexacare-blue/20">
                <h3 className="font-bold text-gray-900 mb-3 text-xl">24/7 Emergency Care</h3>
                <p className="text-gray-600 mb-4">
                  For life-threatening emergencies or urgent medical situations, 
                  call our emergency hotline immediately or visit our clinic directly.
                </p>
                <div className="bg-white rounded-lg p-4 mb-4">
                  <p className="text-hexacare-purple font-semibold text-center italic">
                    "Excellent service, swiftly delivered"
                  </p>
                </div>
                <a href="tel:+2348185555501">
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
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
