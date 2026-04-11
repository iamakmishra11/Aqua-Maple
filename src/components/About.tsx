
import { useEffect, useRef } from 'react';
import { Droplet, Bath, Sun } from 'lucide-react';

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.reveal');
      
      for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
          reveals[i].classList.add('active');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger on load
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const features = [
    {
      title: "Half Olympic Sized Pool",
      description: "25-meter competition pool with 8 lanes and professional timing system",
      icon: <Bath className="w-12 h-12 text-aqua-500" />,
    },
    {
      title: "Water Filtration",
      description: "Advanced Sand Filteration Unit  system ensuring the cleanest swimming experience",
      icon: <Droplet className="w-12 h-12 text-aqua-500" />,
    },
    {
      title: "Heated Water",
      description: "Temperature controlled water for year-round comfortable swimming",
      icon: <Sun className="w-12 h-12 text-aqua-500" />,
    },
    {
      title: "Professional Staff",
      description: "Certified lifeguards and swimming instructors available at all times",
      icon: <Bath className="w-12 h-12 text-aqua-500" />,
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-aqua-100 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-aqua-200 rounded-full translate-x-1/3 translate-y-1/2 opacity-20"></div>
      
      {/* Water ripple effect */}
      <div className="absolute inset-0 water-ripple opacity-10 pointer-events-none"></div>
      
      <div className="content-container relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block text-aqua-600 font-medium mb-2 tracking-wider reveal">SINCE 2017</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-aqua-700 reveal font-playfair">About Maple Aqua Pool</h2>
          <div className="w-20 h-1 bg-aqua-500 mx-auto mb-8 reveal"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 reveal">
            Established in 2017, Maple Aqua Pool is a premier swimming facility dedicated to providing an exceptional aquatic experience for swimmers of all ages and skill levels.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-r from-aqua-500/30 to-aqua-700/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80" 
                alt="Maple Aqua Pool" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                <p className="font-medium">Our world-class facility</p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-aqua-700 reveal font-playfair">Dive into Excellence</h3>
            <p className="text-gray-600 mb-6 reveal">
              Our state-of-the-art swimming pool is designed with the latest technology and amenities to ensure a safe, clean, and enjoyable swimming environment. Whether you're training for competition, learning to swim, or simply enjoying recreational swimming, Maple Aqua Pool offers the perfect setting.
            </p>
            <p className="text-gray-600 mb-8 reveal">
              We pride ourselves on maintaining the highest standards of water quality and facility cleanliness, ensuring a premium experience for all our visitors.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="p-6 border border-aqua-100 rounded-xl bg-aqua-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 reveal"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="mb-4">{feature.icon}</div>
                  <h4 className="text-lg font-semibold text-aqua-700 mb-2">{feature.title}</h4>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
