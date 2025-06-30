
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get in <span className="text-hexacare-blue">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're here to help. Reach out to us for appointments, questions, or emergency care.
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
                <h3 className="text-lg font-bold text-gray-900 mb-2">Phone</h3>
                <p className="text-gray-600 mb-2">24/7 Hotline</p>
                <a href="tel:+2348012345678" className="text-hexacare-blue font-semibold hover:underline">
                  +234 801 234 5678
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
                <h3 className="text-lg font-bold text-gray-900 mb-2">Location</h3>
                <p className="text-gray-600 mb-2">Visit our clinic</p>
                <p className="text-hexacare-blue font-semibold">
                  123 Badore Road, Ajah<br />
                  Lagos State, Nigeria
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
              <CardContent className="p-6">
                <Clock className="w-12 h-12 text-hexacare-purple mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Hours</h3>
                <p className="text-gray-600 mb-2">We're always open</p>
                <p className="text-hexacare-purple font-semibold">
                  Mon - Sun<br />
                  8:00 AM - 8:00 PM
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form and Map */}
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
                        <option>Billing Question</option>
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

            {/* Map and Quick Actions */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Find Us</h2>
              
              {/* Map Placeholder */}
              <div className="bg-gray-200 rounded-lg h-64 mb-6 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">Interactive Map</p>
                  <p className="text-sm text-gray-500">123 Badore Road, Ajah, Lagos</p>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="space-y-4">
                <a href="tel:+2348012345678">
                  <Button className="w-full bg-hexacare-blue hover:bg-hexacare-blue/90 py-3 text-lg flex items-center justify-center gap-2">
                    <Phone size={20} />
                    Call Now for Emergency
                  </Button>
                </a>
                
                <a href="https://wa.me/2348012345678">
                  <Button 
                    variant="outline" 
                    className="w-full border-hexacare-purple text-hexacare-purple hover:bg-hexacare-purple hover:text-white py-3 text-lg flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={20} />
                    Chat on WhatsApp
                  </Button>
                </a>

                <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg p-6">
                  <h3 className="font-bold text-gray-900 mb-3">Emergency?</h3>
                  <p className="text-gray-600 mb-4">
                    For life-threatening emergencies, call our 24/7 emergency hotline or visit our emergency department immediately.
                  </p>
                  <a href="tel:+2348012345678">
                    <Button className="bg-red-600 hover:bg-red-700 text-white">
                      Emergency Hotline
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
