
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Award, Users, Clock, Stethoscope, Shield } from 'lucide-react';

const About = () => {
  const stats = [
    { number: '10,000+', label: 'Patients Served', icon: Users },
    { number: '24/7', label: 'Hours Available', icon: Clock },
    { number: '6+', label: 'Years Experience', icon: Award },
    { number: '100%', label: 'Patient Satisfaction', icon: Heart },
  ];

  const values = [
    {
      title: 'Compassionate Care',
      description: 'Every patient receives personalized attention and empathetic treatment',
      icon: Heart,
      color: 'text-red-500'
    },
    {
      title: 'Medical Excellence',
      description: 'State-of-the-art equipment and evidence-based medical practices',
      icon: Award,
      color: 'text-blue-500'
    },
    {
      title: 'Always Available',
      description: '24/7 emergency care and round-the-clock medical services',
      icon: Clock,
      color: 'text-green-500'
    },
    {
      title: 'Trust & Safety',
      description: 'Licensed professionals committed to your health and safety',
      icon: Shield,
      color: 'text-purple-500'
    },
  ];

  const timeline = [
    { year: '2018', title: 'Foundation', description: 'Hexacare Health established in Ajah Badore with a vision to provide accessible healthcare' },
    { year: '2019', title: 'Expansion', description: 'Added comprehensive diagnostic services and laboratory facilities' },
    { year: '2021', title: 'Innovation', description: 'Introduced digital X-ray, ultrasound, and ECG services' },
    { year: '2022', title: 'Growth', description: 'Opened our branch office at Langbasa to serve more communities' },
    { year: '2024', title: 'Excellence', description: 'Now serving 10,000+ patients annually with 24/7 emergency care' },
  ];

  const team = [
    {
      name: 'Dr. Adebola Okafor',
      role: 'Chief Medical Officer',
      image: '👨‍⚕️',
      specialty: 'Family Medicine',
      experience: '15+ years',
    },
    {
      name: 'Dr. Fatima Abdullahi',
      role: 'Head of Women\'s Health',
      image: '👩‍⚕️',
      specialty: 'Obstetrics & Gynecology',
      experience: '12+ years',
    },
    {
      name: 'Dr. Chukwuma Eze',
      role: 'Director of Diagnostics',
      image: '👨‍⚕️',
      specialty: 'Radiology & Lab Medicine',
      experience: '10+ years',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-hexacare-blue rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-hexacare-purple rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <img 
              src="/lovable-uploads/c6f4fd39-0e28-47c7-8e3a-877ba94832f7.png" 
              alt="Hexacare Health Logo" 
              className="h-16 w-auto mx-auto mb-6 animate-fade-in-up"
            />
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              About <span className="text-hexacare-blue">Hexacare Health</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              Your trusted healthcare partner in Ajah, Lagos. Delivering excellent medical care with compassion and innovation since 2018.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="bg-gradient-to-br from-hexacare-blue to-hexacare-purple rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Story</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Built on a foundation of compassion, innovation, and unwavering commitment to our community's health.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <Stethoscope className="w-12 h-12 text-hexacare-blue mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                  <p className="text-gray-600 leading-relaxed">
                    To provide accessible, high-quality healthcare services to the Ajah community and beyond. 
                    We believe that excellent medical care should be available to everyone, regardless of the time of day or night.
                  </p>
                </div>
                
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <Heart className="w-12 h-12 text-hexacare-purple mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                  <p className="text-gray-600 leading-relaxed">
                    To be the leading healthcare provider in Lagos, known for our swift service delivery, 
                    compassionate care, and innovative medical solutions that put patients first.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-hexacare-blue to-hexacare-purple rounded-2xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-6">Why Choose Hexacare?</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>24/7 emergency and routine care</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>State-of-the-art diagnostic equipment</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Experienced medical professionals</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Convenient locations in Ajah</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>Affordable and transparent pricing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {values.map((value, index) => (
              <Card key={value.title} className="text-center hover:shadow-2xl transition-all duration-300 hover:scale-105 border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="mb-6">
                    <value.icon className={`w-16 h-16 ${value.color} mx-auto`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Milestones in our commitment to healthcare excellence
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <div key={item.year} className="flex items-start mb-12 last:mb-0">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-hexacare-blue to-hexacare-purple rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {item.year}
                </div>
                <div className="ml-8 bg-white rounded-xl p-6 shadow-lg flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Medical Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experienced professionals dedicated to your health and well-being
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <Card key={member.name} className="text-center hover:shadow-2xl transition-all duration-300 hover:scale-105 border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="text-6xl mb-6">{member.image}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-hexacare-blue font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-600 mb-2">{member.specialty}</p>
                  <p className="text-sm text-gray-500">{member.experience}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
