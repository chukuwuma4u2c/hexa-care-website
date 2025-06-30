
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Services = () => {
  const services = [
    {
      title: 'General Practice',
      description: 'Comprehensive primary care for individuals and families of all ages',
      features: ['Routine checkups', 'Preventive care', 'Chronic disease management', 'Health screenings'],
      icon: '🩺',
      link: '/services/general-practice',
    },
    {
      title: "Women's Health",
      description: 'Specialized care designed specifically for women at every stage of life',
      features: ['Gynecological exams', 'Prenatal care', 'Family planning', 'Menopause management'],
      icon: '🤱',
      link: '/services/womens-health',
    },
    {
      title: 'Diagnostics & Lab Services',
      description: 'Advanced diagnostic testing with same-day results and expert interpretation',
      features: ['Blood tests', 'Imaging services', 'Pathology', 'Rapid testing'],
      icon: '🔬',
      link: '/services/diagnostics',
    },
    {
      title: 'Chronic Care Management',
      description: 'Long-term care and support for managing chronic health conditions',
      features: ['Diabetes care', 'Hypertension management', 'Heart disease care', 'Regular monitoring'],
      icon: '💊',
      link: '/services/chronic-care',
    },
    {
      title: 'Home Healthcare Services',
      description: 'Professional medical care delivered in the comfort of your own home',
      features: ['Home visits', 'Medication management', 'Post-surgery care', 'Elder care'],
      icon: '🏠',
      link: '/services/home-services',
    },
    {
      title: 'Pharmacy Services',
      description: 'Full-service pharmacy with expert medication counseling and management',
      features: ['Prescription filling', 'Medication counseling', 'Health supplies', 'Vaccination services'],
      icon: '💉',
      link: '/services/pharmacy',
    },
    {
      title: 'Emergency Care',
      description: '24/7 emergency medical services for urgent health situations',
      features: ['24/7 availability', 'Trauma care', 'Critical care', 'Ambulance services'],
      icon: '🚑',
      link: '/services/emergency',
    },
    {
      title: 'Mental Health Services',
      description: 'Comprehensive mental health support and counseling services',
      features: ['Counseling', 'Therapy sessions', 'Mental health screening', 'Support groups'],
      icon: '🧠',
      link: '/services/mental-health',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-hexacare-blue">Healthcare Services</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Comprehensive healthcare solutions designed to meet all your medical needs 
            with excellence and compassion.
          </p>
          <Link to="/book-appointment">
            <Button className="bg-hexacare-blue hover:bg-hexacare-blue/90 text-lg px-8 py-3">
              Book Your Appointment Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={service.title} className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-hexacare-blue transition-colors">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <span className="text-hexacare-blue mr-2">•</span>
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link to={service.link}>
                    <Button 
                      variant="outline" 
                      className="w-full border-hexacare-purple text-hexacare-purple hover:bg-hexacare-purple hover:text-white"
                    >
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-hexacare-blue to-hexacare-purple text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Experience Excellence?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Don't wait for your health. Book an appointment today and experience 
            the swift, compassionate care that sets Hexacare apart.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-appointment">
              <Button className="bg-white text-hexacare-blue hover:bg-gray-100 px-8 py-3 text-lg font-semibold">
                Book Appointment
              </Button>
            </Link>
            <Link to="/contact">
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-hexacare-blue px-8 py-3 text-lg font-semibold"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
