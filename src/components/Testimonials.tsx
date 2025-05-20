
import { useEffect, useState, useRef } from 'react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<number | null>(null);
  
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
    handleScroll();
    
    // Auto scroll testimonials
    startAutoScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const startAutoScroll = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    
    intervalRef.current = window.setInterval(() => {
      nextTestimonial();
    }, 6000);
  };

  const testimonials = [
    {
      name: "Sarah Johnson",
      title: "Swimming Coach",
      text: "Mapple Aqua Pool has the most advanced facilities I've used in my 15 years as a swimming coach. The water quality is exceptional, and the staff are always helpful and professional.",
      image: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Michael Chen",
      title: "Regular Member",
      text: "I've been coming to Mapple Aqua Pool for over 2 years now. The heated pool and clean facilities make my morning swims something I look forward to every day.",
      image: "https://i.pravatar.cc/150?img=3",
    },
    {
      name: "Emily Williams",
      title: "Parent",
      text: "My children have been taking swimming lessons here, and the progress they've made is remarkable. The instructors are patient, knowledgeable, and great with kids.",
      image: "https://i.pravatar.cc/150?img=5",
    },
  ];

  const handleDotClick = (index: number) => {
    if (isAnimating || index === activeIndex) return;
    setIsAnimating(true);
    setActiveIndex(index);
    setTimeout(() => setIsAnimating(false), 700);
    startAutoScroll();
  };

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 700);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 700);
  };

  return (
    <section className="section-padding bg-gradient-to-b from-aqua-900 to-aqua-800 text-white relative overflow-hidden">
      {/* Bubble effect background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-40 h-40 rounded-full bg-aqua-300 blur-3xl"></div>
        <div className="absolute top-3/4 left-2/3 w-60 h-60 rounded-full bg-aqua-500 blur-3xl"></div>
        <div className="absolute top-2/3 left-1/6 w-24 h-24 rounded-full bg-aqua-200 blur-2xl"></div>
      </div>
      
      <div className="content-container relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 reveal font-playfair">What Our Visitors Say</h2>
          <div className="w-20 h-1 bg-aqua-200 mx-auto mb-8 reveal"></div>
        </div>

        <div className="max-w-5xl mx-auto reveal">
          <div className="relative h-[400px] md:h-[300px] overflow-hidden">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute top-0 left-0 w-full transition-all duration-700 ease-in-out ${
                  index === activeIndex 
                    ? 'opacity-100 z-10 translate-x-0 scale-100' 
                    : index < activeIndex 
                      ? 'opacity-0 z-0 -translate-x-full scale-95'
                      : 'opacity-0 z-0 translate-x-full scale-95'
                }`}
              >
                <div className="frosted-glass text-gray-800 p-8 md:p-10 rounded-2xl shadow-2xl">
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <div className="absolute -inset-0.5 bg-gradient-to-br from-aqua-300 to-aqua-600 rounded-full blur opacity-70 animate-pulse-slow"></div>
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          className="relative w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-4 border-white"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="text-aqua-600 mb-4">
                        <svg className="w-10 h-10 opacity-80" fill="currentColor" viewBox="0 0 32 32">
                          <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H6c0-2.2 1.8-4 4-4V8zm18 0c-3.3 0-6 2.7-6 6v10h10V14h-8c0-2.2 1.8-4 4-4V8z" />
                        </svg>
                      </div>
                      <p className="text-gray-700 mb-6 italic text-lg leading-relaxed">{testimonial.text}</p>
                      <div className="border-t pt-4 border-gray-100">
                        <h4 className="font-bold text-xl text-aqua-700">{testimonial.name}</h4>
                        <p className="text-aqua-600 font-medium">{testimonial.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center items-center space-x-6 mt-8">
            <button 
              onClick={prevTestimonial}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-aqua-700 hover:bg-aqua-600 transition-colors"
              aria-label="Previous testimonial"
            >
              <svg 
                className="w-5 h-5"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="flex space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`transition-all duration-300 ${
                    index === activeIndex 
                      ? 'w-8 h-3 bg-white rounded-full' 
                      : 'w-3 h-3 bg-white/30 hover:bg-white/50 rounded-full'
                  }`}
                  aria-label={`Show testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button 
              onClick={nextTestimonial}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-aqua-700 hover:bg-aqua-600 transition-colors"
              aria-label="Next testimonial"
            >
              <svg 
                className="w-5 h-5"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
