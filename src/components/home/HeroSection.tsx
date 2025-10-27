import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Star, ArrowRight, Calendar, Activity, Stethoscope, Shield, CheckCircle, Zap, Heart } from 'lucide-react';

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [animatedElements, setAnimatedElements] = useState({
    trust: false,
    headline: false,
    description: false,
    services: false,
    buttons: false
  });

  const medicalImages = [
    {
      src: "/lovable-uploads/medical picture1 pregnant.jpg",
      alt: "Advanced ultrasound scanning procedure",
      title: "Ultrasound Scans",
      subtitle: "Real-time pregnancy & health imaging",
      overlay: "from-blue-900/80 via-blue-800/70 to-purple-900/80"
    },
    {
      src: "/lovable-uploads/pregnant picture2.jpg", 
      alt: "Pregnant woman receiving ultrasound scan",
      title: "Pregnancy Scans",
      subtitle: "Safe monitoring for mother & baby",
      overlay: "from-purple-900/80 via-pink-800/70 to-blue-900/80"
    },
    {
      src: "/lovable-uploads/lab test1.jpg",
      alt: "Digital X-ray and CT scan services",
      title: "Digital X-Ray & CT",
      subtitle: "Advanced diagnostic imaging",
      overlay: "from-slate-900/80 via-blue-800/70 to-purple-900/80"
    },
    {
      src: "/lovable-uploads/lab test4.jpg",
      alt: "Comprehensive health screening",
      title: "Health Screening",
      subtitle: "Complete diagnostic checkup",
      overlay: "from-teal-900/80 via-blue-800/70 to-indigo-900/80"
    },
    {
      src: "/lovable-uploads/ct scan3.jpg",
      alt: "Comprehensive health screening",
      title: "Health Screening",
      subtitle: "Complete diagnostic checkup",
      overlay: "from-teal-900/80 via-blue-800/70 to-indigo-900/80"
    },
    {
      src: "/lovable-uploads/ct scan4.jpg",
      alt: "Comprehensive health screening",
      title: "Health Screening",
      subtitle: "Complete diagnostic checkup",
      overlay: "from-teal-900/80 via-blue-800/70 to-indigo-900/80"
    }
  ];

  const services = [
    { icon: Heart, title: "Pregnancy Scans", desc: "4D imaging available", color: "pink" },
    { icon: Activity, title: "Ultrasound", desc: "Real-time results", color: "blue" },
    { icon: Stethoscope, title: "X-Ray & CT", desc: "Digital reports", color: "purple" },
    { icon: CheckCircle, title: "Lab Tests", desc: "Same day results", color: "teal" }
  ];

  useEffect(() => {
    const timeouts = [
      setTimeout(() => setAnimatedElements(prev => ({ ...prev, trust: true })), 300),
      setTimeout(() => setAnimatedElements(prev => ({ ...prev, headline: true })), 500),
      setTimeout(() => setAnimatedElements(prev => ({ ...prev, description: true })), 700),
      setTimeout(() => setAnimatedElements(prev => ({ ...prev, services: true })), 900),
      setTimeout(() => setAnimatedElements(prev => ({ ...prev, buttons: true })), 1100),
    ];

    setIsVisible(true);
    
    const imageInterval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % medicalImages.length);
    }, 6000);
    
    return () => {
      timeouts.forEach(clearTimeout);
      clearInterval(imageInterval);
    };
  }, []);

  const getServiceColors = (color) => {
    switch(color) {
      case 'pink': return 'from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700';
      case 'blue': return 'from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700';
      case 'purple': return 'from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700';
      case 'teal': return 'from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700';
      default: return 'from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700';
    }
  };

  return (
    <>
      <style>{`
        @keyframes slideUp {
          from { 
            opacity: 0; 
            transform: translateY(40px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { 
            opacity: 0; 
            transform: scale(0.9); 
          }
          to { 
            opacity: 1; 
            transform: scale(1); 
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(239, 68, 68, 0.3); }
          50% { box-shadow: 0 0 30px rgba(239, 68, 68, 0.6); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes backgroundZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.05); }
        }
        .animate-slide-up {
          animation: slideUp 0.8s ease-out forwards;
        }
        .animate-fade-in {
          animation: fadeIn 1s ease-out forwards;
        }
        .animate-scale-in {
          animation: scaleIn 0.6s ease-out forwards;
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        .shimmer-effect {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          background-size: 200% 100%;
          animation: shimmer 3s ease-in-out infinite;
        }
        .service-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(10px);
        }
        .service-hover:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }
        .bg-zoom {
          animation: backgroundZoom 6s ease-in-out infinite alternate;
        }
        .glass-effect {
          backdrop-filter: blur(20px);
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .text-shadow {
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }
      `}</style>

      <section className="relative min-h-screen overflow-hidden">
        
        {/* Full Background Image Carousel */}
        <div className="absolute inset-0">
          {medicalImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-2000 ease-in-out ${
                index === currentImage 
                  ? 'opacity-100 scale-100' 
                  : 'opacity-0 scale-105'
              }`}
            >
              <div className="absolute inset-0 bg-zoom">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className={`absolute inset-0 bg-gradient-to-br ${image.overlay}`}></div>
            </div>
          ))}
          
          {/* Additional Overlay for Better Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40"></div>
        </div>

        {/* Floating Particles Effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-float" style={{animationDelay: '0s'}}></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-300/40 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-1/3 left-1/5 w-3 h-3 bg-purple-300/30 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-pink-300/40 rounded-full animate-float" style={{animationDelay: '3s'}}></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 min-h-screen flex items-center">
          <div className="grid lg:grid-cols-12 gap-8 items-center w-full">
            
            {/* Left Content - Takes more space */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-8">
              
              {/* Trust Badge */}
              <div className={`transform transition-all duration-800 ${
                animatedElements.trust 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-8 opacity-0'
              }`}>
                <div className="inline-flex items-center gap-3 glass-effect rounded-full px-6 py-3 shadow-xl">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current drop-shadow-sm" />
                    ))}
                  </div>
                  <span className="text-white font-semibold text-shadow">15,000+ Happy Patients</span>
                </div>
              </div>

              {/* Main Headline */}
              <div className={`transform transition-all duration-900 ${
                animatedElements.headline 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-8 opacity-0'
              }`}>
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-shadow">
                  <span className="block text-white">Premium</span>
                  <span className="block">
                    <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                      Health Scans
                    </span>  
                  </span>
                  <span className="block text-2xl lg:text-3xl font-medium text-blue-100 mt-2">
                    {medicalImages[currentImage].subtitle}
                  </span>
                </h1>
              </div>

              {/* Description */}
              <div className={`transform transition-all duration-900 ${
                animatedElements.description 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-8 opacity-0'
              }`}>
                <p className="text-xl lg:text-2xl text-blue-100 max-w-2xl mx-auto lg:mx-0 leading-relaxed text-shadow">
                  Advanced diagnostic imaging with same-day results at KC Bus Stop, Badore, Ajah. 
                  Specializing in pregnancy scans and comprehensive health screening.
                </p>
              </div>

              {/* Services Grid */}
              <div className={`transform transition-all duration-900 ${
                animatedElements.services 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-8 opacity-0'
              }`}>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto lg:mx-0">
                  {services.map((service, index) => {
                    const Icon = service.icon;
                    const colorClasses = getServiceColors(service.color);
                    
                    return (
                      <div 
                        key={index}
                        className="service-hover glass-effect rounded-2xl p-5 cursor-pointer group"
                        style={{ animationDelay: `${index * 150}ms` }}
                      >
                        <div className={`w-12 h-12 bg-gradient-to-r ${colorClasses} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-white text-sm mb-1 text-shadow">{service.title}</h3>
                        <p className="text-blue-200 text-xs">{service.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className={`transform transition-all duration-900 ${
                animatedElements.buttons 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-8 opacity-0'
              }`}>
                <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                  <button className="group bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center hover:shadow-2xl hover:-translate-y-2 shimmer-effect">
                    <Calendar className="mr-3 w-6 h-6 group-hover:scale-110 transition-transform" />
                    Book Your Scan Now
                    <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                  </button>
                  
                  <a href="tel:+2348185555501">
                    <button className="group glass-effect border-2 border-white/30 hover:border-white/60 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center hover:shadow-2xl hover:-translate-y-2">
                      <Phone className="mr-3 w-6 h-6 group-hover:scale-110 transition-transform" />
                      Call Now
                    </button>
                  </a>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className={`transform transition-all duration-900 ${
                animatedElements.buttons 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-8 opacity-0'
              }`}>
                <div className="inline-flex items-center gap-4 glass-effect border border-red-300/30 rounded-full px-6 py-3 pulse-glow">
                  <div className="relative">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="absolute inset-0 w-3 h-3 bg-red-400 rounded-full animate-ping"></div>
                  </div>
                  <span className="text-red-200 font-bold">24/7 Emergency: 08185555501</span>
                </div>
              </div>
            </div>

            {/* Right Content - Info Panel */}
            <div className={`lg:col-span-5 transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
              <div className="max-w-md mx-auto space-y-6">
                
                {/* Current Service Highlight */}
                <div className="glass-effect rounded-3xl p-8 shadow-2xl animate-float">
                  <div className="text-center space-y-4">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center mx-auto shadow-lg">
                      <Activity className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white text-shadow">
                      {medicalImages[currentImage].title}
                    </h3>
                    <p className="text-blue-200 text-lg">
                      {medicalImages[currentImage].subtitle}
                    </p>
                  </div>
                </div>

                {/* Image Indicators */}
                <div className="flex justify-center gap-3">
                  {medicalImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`h-2 rounded-full transition-all duration-500 ${
                        index === currentImage 
                          ? 'bg-white w-8 shadow-lg' 
                          : 'bg-white/40 w-2 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>

                {/* Info Cards */}
                <div className="grid grid-cols-1 gap-4">
                  <div className="glass-effect rounded-2xl p-6 service-hover">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg">
                        <MapPin className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-white text-lg text-shadow">Our Location</div>
                        <div className="text-blue-200">KC Bus Stop, Badore, Ajah</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="glass-effect rounded-2xl p-6 service-hover">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl flex items-center justify-center shadow-lg">
                        <Clock className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-white text-lg text-shadow">Service Hours</div>
                        <div className="text-blue-200">24/7 Emergency Available</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gradient Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
      </section>
    </>
  );
};

export default HeroSection;