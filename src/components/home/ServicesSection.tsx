
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';

const ServicesSection = () => {
  const services = [
    {
      title: 'General Practice',
      description: 'Comprehensive primary care for all ages',
      icon: '🩺',
      link: '/services/general-practice',
    },
    {
      title: "Women's Health",
      description: 'Specialized care for women at every stage',
      icon: '🤱',
      link: '/services/womens-health',
    },
    {
      title: 'Diagnostics & Lab',
      description: 'Advanced testing with same-day results',
      icon: '🔬',
      link: '/services/diagnostics',
    },
    {
      title: 'Chronic Care',
      description: 'Long-term management of chronic conditions',
      icon: '💊',
      link: '/services/chronic-care',
    },
    {
      title: 'Home Services',
      description: 'Healthcare delivered to your doorstep',
      icon: '🏠',
      link: '/services/home-services',
    },
    {
      title: 'Pharmacy',
      description: 'Full-service pharmacy with expert advice',
      icon: '💉',
      link: '/services/pharmacy',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-hexacare-blue">Featured Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive healthcare solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Link key={service.title} to={service.link}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-hexacare-blue transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/services">
            <button className="bg-hexacare-purple hover:bg-hexacare-purple/90 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105">
              View All Services
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
