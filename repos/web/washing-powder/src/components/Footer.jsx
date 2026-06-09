import React from 'react';
import { MapPin, Phone, Mail, Facebook } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className={`space-y-4 ${language === 'ur' ? 'text-right' : ''}`}>
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg">Pakhtoon</span>
                <span className="text-primary-400 text-sm">Washing Powder</span>
              </div>
            </div>
            <p className={`text-gray-300 text-sm leading-relaxed ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'en' 
                ? 'Premium quality washing powder from Malgari Laundry Detergent, Charsadda, Pakistan.'
                : 'ملگری لانڈری ڈیٹرجنٹ، چارسدہ، پاکستان سے اعلیٰ معیار کا واشنگ پاؤڈر۔'
              }
            </p>
          </div>

          {/* Contact Info */}
          <div className={`space-y-4 ${language === 'ur' ? 'text-right' : ''}`}>
            <h3 className={`text-lg font-semibold ${language === 'ur' ? 'font-urdu' : ''}`}>
              {t.contact.title}
            </h3>
            <div className="space-y-3 text-sm text-gray-300">
              <div className={`flex items-start ${language === 'ur' ? 'flex-row-reverse' : ''} space-x-3`}>
                <MapPin size={16} className="mt-1 text-primary-400 flex-shrink-0" />
                <span className={`${language === 'ur' ? 'font-urdu mr-3' : ''}`}>
                  Gate 1 St.1, Opp Grid Station, Takhtaba Road, Charsadda
                </span>
              </div>
              <div className={`flex items-center ${language === 'ur' ? 'flex-row-reverse' : ''} space-x-3`}>
                <Phone size={16} className="text-primary-400" />
                <span className={`${language === 'ur' ? 'mr-3' : ''}`}>0370-8089191</span>
              </div>
              <div className={`flex items-center ${language === 'ur' ? 'flex-row-reverse' : ''} space-x-3`}>
                <Mail size={16} className="text-primary-400" />
                <span className={`${language === 'ur' ? 'mr-3' : ''}`}>info@pakhtoonwashingpowder.com</span>
              </div>
            </div>
          </div>

          {/* Social & Links */}
          <div className={`space-y-4 ${language === 'ur' ? 'text-right' : ''}`}>
            <h3 className={`text-lg font-semibold ${language === 'ur' ? 'font-urdu' : ''}`}>
              {language === 'en' ? 'Follow Us' : 'ہمیں فالو کریں'}
            </h3>
            <div className={`flex ${language === 'ur' ? 'justify-end' : 'justify-start'}`}>
              <a
                href="https://web.facebook.com/profile.php?id=61579022578509"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg transition-colors duration-200"
                aria-label="Follow us on Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
            <div className={`text-sm text-gray-300 ${language === 'ur' ? 'font-urdu' : ''}`}>
              <p>
                {language === 'en' 
                  ? 'A product of Malgari Laundry Detergent'
                  : 'ملگری لانڈری ڈیٹرجنٹ کا پروڈکٹ'
                }
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className={`text-center text-sm text-gray-400 ${language === 'ur' ? 'font-urdu' : ''}`}>
            <p>
              © 2025 Pakhtoon Washing Powder. {language === 'en' ? 'All rights reserved.' : 'تمام حقوق محفوظ ہیں۔'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
