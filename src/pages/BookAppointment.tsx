
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

const BookAppointment = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isComplete, setIsComplete] = useState(false);

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (isComplete) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-md mx-auto bg-white rounded-2xl p-8 shadow-xl">
            <div className="text-green-500 mb-4">
              <CheckCircle className="w-16 h-16 mx-auto animate-bounce" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Appointment Confirmed!</h2>
            <p className="text-gray-600 mb-6">
              Your appointment has been successfully booked. We'll send you a confirmation email shortly.
            </p>
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600">Appointment Details:</p>
              <p className="font-semibold">Tuesday, March 12, 2024</p>
              <p className="font-semibold">10:00 AM</p>
              <p className="font-semibold">Dr. Adebola Okafor</p>
            </div>
            <Button 
              className="bg-hexacare-blue hover:bg-hexacare-blue/90 w-full"
              onClick={() => window.location.href = '/'}
            >
              Return to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Book Your <span className="text-hexacare-blue">Appointment</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Schedule your visit in just a few simple steps. We make it easy to get the care you need.
          </p>
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-center space-x-4 max-w-md mx-auto">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  step <= currentStep 
                    ? 'bg-hexacare-blue text-white' 
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-8 h-0.5 ${
                    step < currentStep ? 'bg-hexacare-blue' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="p-8">
                {/* Step 1: Service Selection */}
                {currentStep === 1 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Service</h2>
                    <div className="space-y-4">
                      {[
                        { name: 'General Consultation', price: '₦15,000', duration: '30 mins' },
                        { name: 'Women\'s Health Checkup', price: '₦25,000', duration: '45 mins' },
                        { name: 'Diagnostic Tests', price: '₦20,000', duration: '60 mins' },
                        { name: 'Chronic Care Follow-up', price: '₦18,000', duration: '30 mins' },
                        { name: 'Home Visit', price: '₦35,000', duration: '60 mins' },
                      ].map((service) => (
                        <div key={service.name} className="border rounded-lg p-4 hover:border-hexacare-blue cursor-pointer transition-colors">
                          <div className="flex justify-between items-center">
                            <div>
                              <h3 className="font-semibold text-gray-900">{service.name}</h3>
                              <p className="text-sm text-gray-600">{service.duration}</p>
                            </div>
                            <span className="font-bold text-hexacare-blue">{service.price}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Date & Time Selection */}
                {currentStep === 2 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Date & Time</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hexacare-blue focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Preferred Time
                        </label>
                        <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hexacare-blue focus:border-transparent">
                          <option>9:00 AM</option>
                          <option>10:00 AM</option>
                          <option>11:00 AM</option>
                          <option>2:00 PM</option>
                          <option>3:00 PM</option>
                          <option>4:00 PM</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Doctor (Optional)
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hexacare-blue focus:border-transparent">
                        <option>Any Available Doctor</option>
                        <option>Dr. Adebola Okafor - General Practice</option>
                        <option>Dr. Fatima Abdullahi - Women's Health</option>
                        <option>Dr. Chukwuma Eze - Diagnostics</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 3: Personal Information */}
                {currentStep === 3 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Information</h2>
                    <div className="space-y-4">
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
                          Date of Birth
                        </label>
                        <input
                          type="date"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hexacare-blue focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Reason for Visit (Optional)
                        </label>
                        <textarea
                          rows={3}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hexacare-blue focus:border-transparent"
                          placeholder="Brief description of your health concern..."
                        ></textarea>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 1}
                    className={currentStep === 1 ? 'invisible' : ''}
                  >
                    Previous
                  </Button>
                  
                  <Button
                    onClick={handleNext}
                    className="bg-hexacare-blue hover:bg-hexacare-blue/90"
                  >
                    {currentStep === 3 ? 'Confirm Appointment' : 'Next'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Contact Options */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Need Help Booking?</h2>
          <p className="text-gray-600 mb-6">Our friendly staff is ready to assist you</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+2348012345678">
              <Button className="bg-hexacare-blue hover:bg-hexacare-blue/90">
                📞 Call Us Now
              </Button>
            </a>
            <a href="https://wa.me/2348012345678">
              <Button variant="outline" className="border-hexacare-purple text-hexacare-purple hover:bg-hexacare-purple hover:text-white">
                💬 Chat on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookAppointment;
