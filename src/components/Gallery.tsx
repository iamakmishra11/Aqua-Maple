
import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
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
    
    // Simulate images loading
    setTimeout(() => setIsLoading(false), 1000);
    
    // Auto-advance slides
    const slideInterval = setInterval(() => {
      nextSlide();
    }, 7000);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(slideInterval);
    };
  }, []);
  
  const images = [
    {
      url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
      title: "Olympic Pool",
      description: "Our main competition swimming pool with 8 lanes and Olympic standards"
    },
    {
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
      title: "Leisure Area",
      description: "Relax and unwind by our luxurious poolside lounge area"
    },
    {
      url: "https://images.unsplash.com/photo-1518877593221-1f28583780b4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
      title: "Children's Pool",
      description: "Safe and fun swimming environment designed specifically for kids"
    },
    {
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80",
      title: "Swim Lanes",
      description: "Professional swimming lanes for training and practice sessions"
    },
  ];

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [images.length, isTransitioning]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [images.length, isTransitioning]);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [currentIndex, isTransitioning]);

  // Water ripple effect on click
  const createRipple = (event: React.MouseEvent<HTMLDivElement>) => {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    const ripple = document.createElement("span");
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.className = "absolute rounded-full bg-white/30 animate-water-ripple";
    
    button.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 1000);
  };

  return (
    <section id="gallery" className="section-padding bg-gradient-to-b from-aqua-900 via-aqua-800 to-aqua-700 text-white">
      <div className="content-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 reveal font-playfair">Our Gallery</h2>
          <div className="w-20 h-1 bg-aqua-200 mx-auto mb-8 reveal"></div>
          <p className="max-w-3xl mx-auto text-lg text-aqua-100 reveal">
            Take a tour of our world-class swimming facility
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto reveal">
          {/* Loading State */}
          {isLoading && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-aqua-800/80 rounded-xl">
              <div className="w-16 h-16 border-4 border-aqua-200 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        
          {/* Main Carousel */}
          <div 
            className="relative h-96 md:h-[500px] overflow-hidden rounded-xl shadow-2xl water-ripple" 
            onClick={createRipple}
          >
            {images.map((image, index) => (
              <div 
                key={index}
                className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${
                  index === currentIndex 
                    ? 'opacity-100 z-10 translate-x-0 scale-100' 
                    : index < currentIndex 
                      ? 'opacity-0 z-0 -translate-x-full scale-95' 
                      : 'opacity-0 z-0 translate-x-full scale-95'
                }`}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-10">
                  <h3 className="text-2xl md:text-4xl font-bold mb-2 transform transition-all duration-500 translate-y-0 opacity-100 font-playfair">
                    {image.title}
                  </h3>
                  <p className="text-aqua-100 text-lg md:text-xl max-w-lg transform transition-all duration-500 delay-100 translate-y-0 opacity-100">
                    {image.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Navigation Arrows */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition-all transform hover:scale-110 hover:shadow-lg"
              aria-label="Previous slide"
              disabled={isTransitioning}
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full transition-all transform hover:scale-110 hover:shadow-lg"
              aria-label="Next slide"
              disabled={isTransitioning}
            >
              <ChevronRight size={28} />
            </button>
          </div>

          {/* Progress Indicators */}
          <div className="flex justify-center mt-6 space-x-3">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 ${
                  index === currentIndex 
                    ? 'w-10 h-3 bg-white rounded-full' 
                    : 'w-3 h-3 bg-white/40 hover:bg-white/60 rounded-full'
                }`}
                aria-label={`Go to slide ${index + 1}`}
                disabled={isTransitioning}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 reveal">
          {images.map((image, index) => (
            <div 
              key={index} 
              className={`overflow-hidden rounded-lg h-48 cursor-pointer transition-all duration-500 transform hover:-translate-y-1 hover:shadow-2xl ${
                currentIndex === index ? 'ring-4 ring-aqua-300' : ''
              }`}
              onClick={() => goToSlide(index)}
            >
              <img 
                src={image.url} 
                alt={image.title} 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <h4 className="text-white font-medium">{image.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
