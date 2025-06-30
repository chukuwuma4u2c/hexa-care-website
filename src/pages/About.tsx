
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const teamMembers = [
    {
      name: 'Dr. Adebola Okafor',
      role: 'Chief Medical Officer',
      image: '👨‍⚕️',
      description: 'Board-certified family medicine physician with 15+ years experience',
    },
    {
      name: 'Dr. Fatima Abdullahi',
      role: 'Head of Women\'s Health',
      image: '👩‍⚕️',
      description: 'Specialized in obstetrics and gynecology, passionate about women\'s wellness',
    },
    {
      name: 'Dr. Chukwuma Eze',
      role: 'Director of Diagnostics',
      image: '👨‍⚕️',
      description: 'Expert in medical imaging and laboratory medicine with cutting-edge expertise',
    },
  ];

  const milestones = [
    { year: '2018', event: 'Hexacare Health founded in Ajah Badore' },
    { year: '2019', event: 'Expanded to include full diagnostic services' },
    { year: '2021', event: 'Launched home healthcare services' },
    { year: '2023', event: 'Opened 24/7 emergency care facility' },
    { year: '2024', event: 'Serving 10,000+ patients annually' },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About <span className="text-hexacare-blue">Hexacare Health</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Founded with a mission to provide swift, compassionate healthcare to the Ajah Badore community, 
            we've been your trusted healthcare partner since 2018.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Our Story</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-gray-600 mb-4">
                  Hexacare Health was born from a simple belief: that quality healthcare should be accessible, 
                  swift, and delivered with genuine care. Located in the heart of Ajah Badore, we understand 
                  the unique health needs of our community.
                </p>
                <p className="text-gray-600 mb-4">
                  Our commitment to "excellent service, swiftly delivered" isn't just a slogan—it's our promise 
                  to every patient who walks through our doors. From routine checkups to complex diagnostics, 
                  we're here for you and your family.
                </p>
                <p className="text-gray-600">
                  Today, we're proud to be one of the most trusted healthcare providers in Lagos, 
                  serving thousands of patients with state-of-the-art facilities and a team of dedicated professionals.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-hexacare-blue to-hexacare-purple rounded-2xl p-8 text-white">
                  <h3 className="text-3xl font-bold mb-2">10,000+</h3>
                  <p>Patients Served Annually</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Journey</h2>
          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className="flex items-center mb-8 last:mb-0">
                <div className="bg-hexacare-blue text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {milestone.year}
                </div>
                <div className="ml-6">
                  <p className="text-gray-700 text-lg">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={member.name} className="text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <div className="text-6xl mb-4">{member.image}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-hexacare-blue font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-600">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Compassion', icon: '❤️', description: 'We care deeply about every patient' },
              { title: 'Excellence', icon: '⭐', description: 'We strive for the highest standards' },
              { title: 'Innovation', icon: '🚀', description: 'We embrace cutting-edge technology' },
              { title: 'Integrity', icon: '🤝', description: 'We build trust through honesty' },
            ].map((value, index) => (
              <div key={value.title} className="text-center bg-white rounded-xl p-6 shadow-lg">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
