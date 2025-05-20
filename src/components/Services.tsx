
import { useEffect, useState, useRef } from 'react';

const Services = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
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

  const services = [
    {
      title: "Swimming Lessons",
      description: "Professional swimming instruction for all ages and skill levels, from beginners to advanced swimmers. Our certified instructors use proven teaching methods to help you develop proper technique and confidence in the water.",
      features: [
        "Small class sizes for personalized attention",
        "Programs for infants, children, and adults",
        "Private and group lessons available",
        "Adaptive swimming for special needs"
      ],
      image: "https://images.unsplash.com/photo-1518877593221-1f28583780b4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
    },
    {
      title: "Competitive Swimming",
      description: "Training programs for competitive swimmers with professional coaches and competition-ready facilities. Our elite training program prepares swimmers for regional, national, and international competitions.",
      features: [
        "Professional coaching staff with competitive experience",
        "Video analysis and technique refinement",
        "Strength and conditioning programs",
        "Regular time trials and competitive events"
      ],
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
    },
    {
      title: "Aquatic Fitness",
      description: "Water aerobics, aqua yoga, and other fitness classes designed to improve strength and flexibility. Our water-based fitness programs offer effective, low-impact workouts suitable for all fitness levels.",
      features: [
        "Low-impact exercises ideal for joint health",
        "Classes for all fitness levels",
        "Specialized classes for seniors",
        "Prenatal aqua fitness options"
      ],
      image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
    },
    {
      title: "Pool Rentals",
      description: "Private pool rentals for events, parties, and gatherings with catering options available. Make your next special occasion memorable with exclusive access to our beautiful aquatic facility.",
      features: [
        "Birthday party packages with decorations",
        "Corporate event options with catering",
        "Fully staffed with certified lifeguards",
        "Flexible scheduling and customizable packages"
      ],
      image: "https://images.unsplash.com/photo-1518877593221-1f28583780b4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
    },
  ];

  return (
    <section 
      id="services" 
      ref={sectionRef}
      className="section-padding bg-gradient-to-b from-white via-aqua-50 to-white relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-40 right-10 w-72 h-72 bg-aqua-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-40 left-10 w-80 h-80 bg-aqua-200 rounded-full blur-3xl opacity-30"></div>
      
      <div className="content-container relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block text-aqua-600 font-medium mb-2 tracking-wider reveal">WHAT WE OFFER</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-aqua-700 reveal font-playfair">Our Services</h2>
          <div className="w-20 h-1 bg-aqua-500 mx-auto mb-8 reveal"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 reveal">
            We offer a wide range of swimming services and programs to meet your aquatic needs, whether you're learning to swim or training for competition
          </p>
        </div>

        {/* Service Tabs */}
        <div className="mb-12 reveal">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {services.map((service, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-6 py-3 rounded-full transition-all duration-300 ${
                  activeTab === index 
                    ? 'bg-aqua-600 text-white shadow-lg' 
                    : 'bg-aqua-100 text-aqua-700 hover:bg-aqua-200'
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>
          
          {/* Active Service Content */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-500">
            {services.map((service, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  activeTab === index ? 'block opacity-100' : 'hidden opacity-0'
                }`}
              >
                <div className="grid md:grid-cols-2">
                  <div className="relative overflow-hidden h-64 md:h-auto">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-aqua-600/30 to-aqua-900/30"></div>
                  </div>
                  <div className="p-6 md:p-10">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 text-aqua-700 font-playfair">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-aqua-600">Key Features:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <svg className="w-5 h-5 text-aqua-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-8">
                      <a 
                        href="#contact" 
                        className="inline-block px-6 py-3 bg-aqua-600 text-white font-medium rounded-lg hover:bg-aqua-700 transition-colors transform hover:-translate-y-1 hover:shadow-lg"
                      >
                        Learn More
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center reveal">
          <a 
            href="#contact" 
            className="inline-block px-8 py-4 bg-aqua-700 text-white font-semibold rounded-lg hover:bg-aqua-800 transition-all transform hover:-translate-y-1 hover:shadow-xl"
          >
            Book a Service Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
