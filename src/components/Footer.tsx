import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'Collections',
      links: ['New Arrivals', 'Women', 'Men', 'Accessories', 'Sale', 'Gift Cards']
    },
    {
      title: 'Customer Care',
      links: ['Size Guide', 'Shipping & Returns', 'FAQ', 'Contact Us', 'Care Instructions', 'Alterations']
    },
    {
      title: 'About',
      links: ['Our Story', 'Sustainability', 'Careers', 'Press', 'Store Locator', 'Privacy Policy']
    }
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-serif font-bold mb-6 text-yellow-400">LUXURA</h3>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Crafting timeless elegance through exceptional design and uncompromising quality. 
              Each piece tells a story of sophistication and refined taste.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <MapPin className="w-5 h-5 mr-3 text-yellow-400" />
                <span>123 Fashion Avenue, New York, NY 10001</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="w-5 h-5 mr-3 text-yellow-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="w-5 h-5 mr-3 text-yellow-400" />
                <span>hello@luxura.com</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-lg font-medium mb-6 text-yellow-400">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Links & Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-6 mb-4 md:mb-0">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-gray-400 hover:text-yellow-400 transition-colors duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6" />
              </a>
            ))}
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm">
              © 2024 Luxura. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Designed with precision and passion for timeless fashion.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;