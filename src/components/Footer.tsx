import React from 'react';
import { Mail, Phone, Instagram } from 'lucide-react';
import { ContactInfo } from '../types';

interface FooterProps {
  contactInfo: ContactInfo;
}

const Footer: React.FC<FooterProps> = ({ contactInfo }) => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <img src="/logo2.png" alt="Logo" className="h-22  w-40 object-contain" />
            {/* <p className="text-sm text-gray-400 text-center md:text-left max-w-xs">
              Capturing moments with creativity and precision.
            </p> */}
          </div>

          {/* Contact Info */}
          <div className="space-y-3 text-center md:text-left">
            <h4 className="text-base sm:text-lg font-semibold">Contact Us</h4>
            <div className="flex items-center justify-center md:justify-start space-x-3">
              <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400 flex-shrink-0" />
              <a
                href={`mailto:${contactInfo.email}`}
                className="hover:text-blue-400 active:text-blue-300 transition-colors duration-200 text-sm sm:text-base break-all"
              >
                justinphotography46@gmail.com
              </a>
            </div>
            <div className="flex items-center justify-center md:justify-start space-x-3">
              <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400 flex-shrink-0" />
              <a
                href={`tel:${contactInfo.phone}`}
                className="hover:text-blue-400 active:text-blue-300 transition-colors duration-200 text-sm sm:text-base"
              >
                9909970446 & 9904660556
              </a>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-3 text-center md:text-left">
            <h4 className="text-base sm:text-lg font-semibold">Follow Us</h4>
            <div className="flex items-center justify-center md:justify-start space-x-3">
              <Instagram className="h-4 w-4 sm:h-5 sm:w-5 text-pink-400 flex-shrink-0" />
              <a
                href={contactInfo.instagramUrl ?? `https://instagram.com/${contactInfo.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 active:text-pink-300 transition-colors duration-200 text-sm sm:text-base"
              >
                {contactInfo.instagram}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        {/* <div className="border-top border-gray-800 mt-8 pt-6 text-center text-gray-400">
          <p className="text-xs sm:text-sm">&copy; {new Date().getFullYear()} PhotoStudio. All rights reserved.</p>
        </div> */}
      </div>
    </footer>
  );
};

export default Footer;