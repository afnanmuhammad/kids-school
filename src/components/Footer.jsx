import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const quickLinks = ['Home', 'About', 'Classes', 'Teachers', 'Gallery', 'Contact'];

  return (
    <footer className="bg-blue-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-blue-800">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-yellow-400 rounded-full flex items-center justify-center shadow text-lg">⭐</div>
              <div>
                <div className="font-extrabold text-base">Little Stars School</div>
                <div className="text-blue-300 text-xs">Learning with Fun</div>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-5">
              A nurturing environment where every child discovers their potential and grows with confidence, creativity, and joy.
            </p>
            <div className="flex gap-3">
              {[
                { icon: 'f', href: '#' },
                { icon: '📷', href: '#' },
                { icon: '𝕏', href: '#' },
                { icon: '▶', href: '#' },
              ].map((social, i) => (
                <a key={i} href={social.href} className="w-8 h-8 bg-blue-800 hover:bg-yellow-400 text-white hover:text-blue-900 rounded-full flex items-center justify-center transition-all text-sm font-bold">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-extrabold text-base mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <Link
                    to={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                    className="text-blue-200 hover:text-yellow-400 text-sm font-medium transition-colors"
                  >
                    › {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-extrabold text-base mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-blue-200 text-sm">
                <Phone size={15} className="text-yellow-400 shrink-0" />
                <span>+1 234 567 8900</span>
              </div>
              <div className="flex items-center gap-3 text-blue-200 text-sm">
                <Mail size={15} className="text-yellow-400 shrink-0" />
                <span>info@littlestars.com</span>
              </div>
              <div className="flex items-start gap-3 text-blue-200 text-sm">
                <MapPin size={15} className="text-yellow-400 shrink-0 mt-0.5" />
                <span>123 Happiness Street,<br />Dream City, 12345</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 text-center text-blue-300 text-sm">
          © {new Date().getFullYear()} Little Stars School. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
