import React from 'react';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const quickLinks = [
    'Home',
    'About Us',
    'Academics',
    'Admissions',
    'Gallery',
    'Contact',
  ];

  const programs = [
    'Primary School',
    'Middle School',
    'High School',
    'College Section',
    'Associate Degree',
    'Bachelor Degree',
  ];

  return (
    <footer className="w-full bg-[#0f2744] text-white">
      {/* Orange top border */}
      <div className="w-full h-1 bg-orange-500"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">G</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">The Guiders</h3>
                <p className="text-gray-400 text-sm">School & College</p>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed">
              Empowering young minds with quality education, moral values, and modern learning approaches since establishment.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-[#1a3a5c] hover:bg-orange-500 rounded-lg flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1a3a5c] hover:bg-orange-500 rounded-lg flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#1a3a5c] hover:bg-orange-500 rounded-lg flex items-center justify-center transition-all duration-300"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-orange-500 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Programs */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Our Programs</h4>
            <ul className="space-y-3">
              {programs.map((program, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-orange-500 transition-colors duration-300"
                  >
                    {program}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                <span className="text-gray-300">
                  Main Campus, Example Road, City Name, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <a
                  href="tel:+923001234567"
                  className="text-gray-300 hover:text-orange-500 transition-colors duration-300"
                >
                  +92 300 1234567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <a
                  href="mailto:info@theguiders.edu.pk"
                  className="text-gray-300 hover:text-orange-500 transition-colors duration-300"
                >
                  info@theguiders.edu.pk
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 The Guiders School & College. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm italic">
              "Learning to Learn"
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;