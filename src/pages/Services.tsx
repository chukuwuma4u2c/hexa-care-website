
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Services = () => {
  const services = [
    {
      title: 'General Medicine',
      description: 'Comprehensive primary healthcare and internal medicine services for all ages',
      features: ['Routine consultations', 'Health screenings', 'Chronic disease management', 'Preventive care'],
      icon: '🩺',
      link: '/services/general-medicine',
    },
    {
      title: 'Surgery',
      description: 'Expert surgical procedures including general surgery, ENT, and orthopedic surgery',
      features: ['General surgery', 'ENT procedures', 'Orthopedic surgery', 'Minor procedures'],
      icon: '🏥',
      link: '/services/surgery',
    },
    {
      title: 'Paediatrics',
      description: 'Specialized healthcare services for children from birth to adolescence',
      features: ['Child health checkups', 'Vaccinations', 'Growth monitoring', 'Pediatric consultations'],
      icon: '👶',
      link: '/services/paediatrics',
    },
    {
      title: 'Gynaecology & Maternity',
      description: 'Complete women\'s health services including obstetrics and gynecological care',
      features: ['Prenatal care', 'Delivery services', 'Gynecological exams', 'Family planning'],
      icon: '🤱',
      link: '/services/gynaecology-maternity',
    },
    {
      title: 'Digital X-ray & Ultrasound',
      description: 'Advanced digital imaging services including 2D/4D ultrasound and digital X-ray',
      features: ['Digital X-ray', '2D/4D ultrasound scan', 'Medical imaging', 'Same-day results'],
      icon: '📷',
      link: '/services/digital-imaging',
    },
    {
      title: 'Laboratory & ECG',
      description: 'Comprehensive laboratory testing and electrocardiogram services',
      features: ['Blood tests', 'Urine analysis', 'ECG monitoring', 'Rapid diagnostics'],
      icon: '🔬',
      link: '/services/laboratory-ecg',
    },
    {
      title: 'Emergency Care',
      description: '24/7 emergency medical services with rapid response capabilities',
      features: ['24/7 availability', 'Trauma care', 'Critical care', 'Emergency consultations'],
      icon: '🚑',
      link: '/services/emergency',
    },
    {
      title: 'Home Services',
      description: 'Healthcare services delivered to your home for convenience and comfort',
      features: ['Home visits', 'Medication delivery', 'Home nursing', 'Consultation at home'],
      icon: '🏠',
      link: '/services/home-services',
    },
  ];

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
            Our <span className="text-hexacare-blue">Medical Services</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            24-hour clinical and diagnostic services with comprehensive healthcare solutions
            delivered with excellence and swift care.
          </p>
          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 inline-block">
            <p className="text-hexacare-purple font-semibold text-lg italic">
              "Excellent service, swiftly delivered"
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={service.title} className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 group border-2 hover:border-hexacare-blue/20">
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
                        <span className="text-hexacare-blue mr-2 text-sm">✓</span>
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

      {/* 24/7 Service Section */}
      <section className="py-16 bg-gradient-to-br from-hexacare-blue to-hexacare-purple text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Always Available - 24 Hours Service
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Our commitment to your health never stops. We provide round-the-clock medical care
            for emergencies and routine consultations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+2348185555501">
              <Button className="bg-white text-hexacare-blue hover:bg-gray-100 px-8 py-3 text-lg font-semibold">
                Call Now: 08185555501
              </Button>
            </a>
            <Link to="/book-appointment">
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-hexacare-blue px-8 py-3 text-lg font-semibold"
              >
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
