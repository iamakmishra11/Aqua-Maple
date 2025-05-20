import { useEffect, useRef, useState } from 'react';

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const bubbleContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsLoaded(true);

    const container = bubbleContainerRef.current;
    if (container) {
      const containerWidth = container.offsetWidth;
      for (let i = 0; i < 20; i++) createBubble(container, containerWidth);
    }

    const interval = setInterval(() => {
      const container = bubbleContainerRef.current;
      if (container) createBubble(container, container.offsetWidth);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const createBubble = (container: HTMLDivElement, containerWidth: number) => {
    const bubble = document.createElement('div');
    const size = Math.random() * 40 + 20;
    const left = Math.random() * (containerWidth - 60);
    const duration = Math.random() * 8 + 6;

    bubble.className = 'bubble-animation';
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${left}px`;
    bubble.style.bottom = `-120px`;
    bubble.style.animationDuration = `${duration}s`;
    bubble.style.filter = 'blur(2px)';
    bubble.style.background = 'rgba(255, 255, 255, 0.2)';
    bubble.style.boxShadow = `0 0 15px rgba(255, 255, 255, 0.3)`;

    container.appendChild(bubble);
    setTimeout(() => {
      if (container.contains(bubble)) container.removeChild(bubble);
    }, duration * 1000);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden font-['Inter']"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-cyan-900 via-blue-900 to-indigo-800">
        <img
          src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2340&q=80"
          alt="Swimming pool"
          className="w-full h-full object-cover mix-blend-soft-light opacity-50"
        />
      </div>

      {/* Bubbles */}
      <div
        ref={bubbleContainerRef}
        className="absolute inset-0 pointer-events-none overflow-hidden z-10"
      ></div>

      {/* Content Box */}
      <div
        className={`relative z-20 max-w-5xl w-full px-6 py-12 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl text-center shadow-xl transition-all duration-500 transform hover:scale-[1.02] hover:backdrop-blur-2xl hover:shadow-cyan-500/20 hover:border-cyan-300 hover:brightness-110 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-['DM_Serif_Display'] text-white leading-tight tracking-wide drop-shadow-md mb-4 animate-fadeInUp">
          Dive Into <br />
          <span className="bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">
            Mapple Aqua Pool
          </span>
        </h1>

        <p className="text-lg md:text-2xl text-white/80 font-light tracking-wide max-w-2xl mx-auto mb-10 animate-fadeInUp delay-300">
          Discover luxury swimming in an oasis of calm and clarity.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-5">
          <a
            href="#services"
            className="relative px-8 py-3 rounded-full text-white font-semibold bg-gradient-to-r from-cyan-500 to-teal-400 shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-cyan-400/40 hover:-translate-y-1 group overflow-hidden"
          >
            <span className="relative z-10">Explore Services</span>
            <div className="absolute inset-0 bg-white opacity-10 w-0 group-hover:w-full transition-all duration-500 ease-out"></div>
          </a>
          <a
            href="#contact"
            className="relative px-8 py-3 rounded-full border-2 border-white text-white font-semibold hover:bg-white hover:text-cyan-900 transition-all transform hover:scale-105 hover:-translate-y-1"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Scroll Cue */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 animate-fadeInUp delay-700">
        <a
          href="#about"
          className="flex flex-col items-center text-white opacity-80 hover:opacity-100 transition"
        >
          <span className="text-sm mb-1">Scroll Down</span>
          <svg
            className="w-6 h-6 animate-bounce drop-shadow-lg"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7-7-7" />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
