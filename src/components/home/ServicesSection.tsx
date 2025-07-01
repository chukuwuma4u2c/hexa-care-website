
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';

const ServicesSection = () => {
  const services = [

    {
      title: 'General Medicine',
      description: 'Comprehensive primary care and internal medicine services',
      icon: '🩺',
      link: '/services/general-medicine',
    },
    {
      title: 'Surgery',
      description: 'Expert surgical procedures with advanced equipment',
      icon: '🏥',
      link: '/services/surgery',
    },
    {
      title: 'Paediatrics',
      description: 'Specialized healthcare for children and adolescents',
      icon: '👶',
      link: '/services/paediatrics',
    },
    {
      title: 'Gynaecology & Maternity',
      description: 'Complete women\'s health and maternity services',
      icon: '🤱',
      link: '/services/gynaecology-maternity',
    },
    {
      title: 'Digital X-ray & Scan',
      description: 'Advanced digital imaging and ultrasound services',
      icon: '📷',
      link: '/services/digital-imaging',
    },
    {
      title: 'Laboratory & ECG',
      description: 'Comprehensive lab tests and cardiac monitoring',
      icon: '🔬',
      link: '/services/laboratory-ecg',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-hexacare-blue">Medical Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            24-hour clinical and diagnostic services with excellent care, swiftly delivered
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Link key={service.title} to={service.link}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 group cursor-pointer border-2 hover:border-hexacare-blue/20">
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

        {/* 24/7 Service Banner */}
        <div className="mt-16 bg-gradient-to-r from-hexacare-blue to-hexacare-purple rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Always Open - 24 Hours</h3>
          <p className="text-lg mb-6 opacity-90">Emergency and routine care available around the clock</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+2348185555501">
              <button className="bg-white text-hexacare-blue px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Call Emergency: 08185555501
              </button>
            </a>
            <Link to="/book-appointment">
              <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-hexacare-blue transition-colors">
                Book Appointment
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
