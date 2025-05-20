import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    { name: "Swimming Lessons", href: "#services" },
    { name: "Competitive Swimming", href: "#services" },
    { name: "Aquatic Fitness", href: "#services" },
    { name: "Pool Rentals", href: "#services" },
    { name: "Private Events", href: "#services" },
  ];

  return (
    <footer className="bg-[#e6faff] text-gray-800 pt-16 pb-6">
      <div className="content-container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-sky-900">Mapple Aqua Pool</h3>
            <p className="text-gray-700 mb-6">
              We provide a premium swimming experience with state-of-the-art facilities in a clean and safe environment.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-sky-700 hover:text-sky-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-sky-700 hover:text-sky-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-sky-700 hover:text-sky-500 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-sky-900">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-700 hover:text-sky-600 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-sky-900">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-gray-700 hover:text-sky-600 transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-sky-900">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 text-sky-600 mt-1" />
                <span className="text-gray-700">
                  WW4F+X7R, Upper Ganga Canal Rd,<br />
                  Roorkee, Uttarakhand 247667
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 text-sky-600" />
                <a href="tel:+910901229777" className="text-gray-700 hover:text-sky-600 transition-colors">
                  (+91) 090122 29777
                </a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 text-sky-600" />
                <a href="mailto:info@mappleaquapool.com" className="text-gray-700 hover:text-sky-600 transition-colors">
                  info@mappleaquapool.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-sky-200 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm mb-4 md:mb-0">
              &copy; {currentYear} Mapple Aqua Pool. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-sm text-gray-600 hover:text-sky-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-gray-600 hover:text-sky-600 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
