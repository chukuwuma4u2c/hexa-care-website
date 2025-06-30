
const WhyHexacareSection = () => {
  const features = [
    {
      title: 'Trusted Professionals',
      description: 'Board-certified doctors and experienced medical staff',
      icon: '👨‍⚕️',
    },
    {
      title: 'Same-Day Diagnostics',
      description: 'Get your test results quickly with our advanced lab',
      icon: '⚡',
    },
    {
      title: 'Swift Booking',
      description: 'Easy online booking system for your convenience',
      icon: '📅',
    },
    {
      title: 'Caring Environment',
      description: 'Compassionate care in a comfortable setting',
      icon: '❤️',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-hexacare-purple">Hexacare?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the difference with our commitment to excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyHexacareSection;
