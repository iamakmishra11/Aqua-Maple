
import { useEffect } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Location = () => {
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
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section id="location" className="section-padding bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-aqua-50 rounded-full opacity-70 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-aqua-100 rounded-full opacity-60 blur-3xl"></div>
      
      <div className="content-container relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block text-aqua-600 font-medium mb-2 tracking-wider reveal">FIND US</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-aqua-700 reveal font-playfair">Our Location</h2>
          <div className="w-20 h-1 bg-aqua-500 mx-auto mb-8 reveal"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 reveal">
            Find us easily in the heart of the city, with convenient access and parking available
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="bg-gradient-to-br from-aqua-50 to-white p-8 rounded-2xl shadow-xl reveal transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
            <h3 className="text-2xl font-semibold text-aqua-700 mb-6">Address & Contact</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-aqua-100 p-3 rounded-lg mr-4 text-aqua-700">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-aqua-600 mb-2">Address:</h4>
                  <p className="text-gray-700">
                  WW4F+X7R, Upper Ganga Canal Rd,<br />
                  Roorkee, <br />
                  Uttarakhand,247667
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-aqua-100 p-3 rounded-lg mr-4 text-aqua-700">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-aqua-600 mb-2">Phone:</h4>
                  <p className="text-gray-700">(+91) 090122 29777</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-aqua-100 p-3 rounded-lg mr-4 text-aqua-700">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-aqua-600 mb-2">Email:</h4>
                  <p className="text-gray-700">info@mappleaquapool.com</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-aqua-100 p-3 rounded-lg mr-4 text-aqua-700">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-aqua-600 mb-2">Hours of Operation:</h4>
                  <ul className="space-y-1 text-gray-700">
                    <li><span className="font-medium">Monday - Friday:</span> 6:00 AM - 8:00 PM</li>
                    <li><span className="font-medium">Saturday:</span> 7:00 AM - 9:00 PM</li>
                    <li><span className="font-medium">Sunday:</span> 8:00 AM - 8:00 PM</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a 
                href="#contact" 
                className="inline-block px-6 py-3 bg-aqua-600 text-white font-medium rounded-lg hover:bg-aqua-700 transition-all transform hover:-translate-y-1 hover:shadow-lg"
              >
                Contact Us
              </a>
            </div>
          </div>
          
          <div className="h-[500px] rounded-2xl overflow-hidden shadow-2xl reveal relative group">
            {/* Map overlay with hover effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-aqua-600/10 to-aqua-800/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
            
            {/* Google Maps iframe - Replace with your actual Google Maps embed code */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613!3d-6.2056973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5390917b759%3A0x6b45e67356080477!2sPacific%20Place!5e0!3m2!1sen!2sid!4v1620308251604!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Mapple Aqua Pool Location"
              className="w-full h-full"
            ></iframe>
            
            {/* Map pin marker */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 animate-pulse text-aqua-600">
              <div className="relative">
                <MapPin size={48} className="filter drop-shadow-lg" />
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-aqua-600 rounded-full"></div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-8 bg-aqua-400 rounded-full opacity-40 animate-ping"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
