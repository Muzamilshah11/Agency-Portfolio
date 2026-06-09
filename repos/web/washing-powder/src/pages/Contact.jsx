import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `Hi, I'm ${formData.name}. ${formData.message}. You can reach me at ${formData.email}`;
    const whatsappUrl = `https://wa.me/923708089191?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className={`text-5xl font-bold text-white mb-6 ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t.contact.title}
          </h1>
          <p className={`text-xl text-primary-100 max-w-3xl mx-auto ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Information */}
            <div className={`space-y-8 ${language === 'ur' ? 'text-right' : ''}`}>
              <div>
                <h2 className={`text-3xl font-bold text-gray-900 mb-6 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {t.contact.getInTouch}
                </h2>
                <p className={`text-lg text-gray-600 mb-8 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {language === 'en' 
                    ? 'We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.'
                    : 'ہم آپ سے سننا پسند کریں گے۔ ہمیں پیغام بھیجیں اور ہم جلد از جلد جواب دیں گے۔'
                  }
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className={`flex items-start ${language === 'ur' ? 'flex-row-reverse' : ''} space-x-4`}>
                  <div className={`bg-primary-100 p-3 rounded-lg ${language === 'ur' ? 'ml-4' : ''}`}>
                    <MapPin className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
                      {t.contact.address}
                    </h3>
                    <p className={`text-gray-600 ${language === 'ur' ? 'font-urdu' : ''}`}>
                      Gate 1 St.1, Opp Grid Station,<br />
                      Takhtaba Road, Charsadda,<br />
                      Khyber Pakhtunkhwa, Pakistan
                    </p>
                  </div>
                </div>

                <div className={`flex items-start ${language === 'ur' ? 'flex-row-reverse' : ''} space-x-4`}>
                  <div className={`bg-primary-100 p-3 rounded-lg ${language === 'ur' ? 'ml-4' : ''}`}>
                    <Phone className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
                      {t.contact.phone}
                    </h3>
                    <p className="text-gray-600">0370-8089191</p>
                    <a
                      href="https://wa.me/923708089191"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-green-600 hover:text-green-700 text-sm font-medium ${language === 'ur' ? 'font-urdu' : ''}`}
                    >
                      {t.contact.whatsapp}
                    </a>
                  </div>
                </div>

                <div className={`flex items-start ${language === 'ur' ? 'flex-row-reverse' : ''} space-x-4`}>
                  <div className={`bg-primary-100 p-3 rounded-lg ${language === 'ur' ? 'ml-4' : ''}`}>
                    <Mail className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
                      {t.contact.email}
                    </h3>
                    <a 
                      href="mailto:info@pakhtoonwashingpowder.com"
                      className="text-gray-600 hover:text-primary-600"
                    >
                      info@pakhtoonwashingpowder.com
                    </a>
                  </div>
                </div>

                <div className={`flex items-start ${language === 'ur' ? 'flex-row-reverse' : ''} space-x-4`}>
                  <div className={`bg-primary-100 p-3 rounded-lg ${language === 'ur' ? 'ml-4' : ''}`}>
                    <Clock className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
                      {language === 'en' ? 'Business Hours' : 'کاروباری اوقات'}
                    </h3>
                    <p className={`text-gray-600 ${language === 'ur' ? 'font-urdu' : ''}`}>
                      {language === 'en' 
                        ? 'Monday - Saturday: 9:00 AM - 6:00 PM'
                        : 'پیر سے ہفتہ: صبح 9 بجے سے شام 6 بجے تک'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className={`text-2xl font-bold text-gray-900 mb-6 ${language === 'ur' ? 'font-urdu text-right' : ''}`}>
                {language === 'en' ? 'Send us a Message' : 'ہمیں پیغام بھیجیں'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label 
                    htmlFor="name" 
                    className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'ur' ? 'font-urdu text-right' : ''}`}
                  >
                    {t.contact.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                      language === 'ur' ? 'text-right font-urdu' : ''
                    }`}
                    placeholder={language === 'en' ? 'Your full name' : 'آپ کا پورا نام'}
                  />
                </div>

                <div>
                  <label 
                    htmlFor="email" 
                    className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'ur' ? 'font-urdu text-right' : ''}`}
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder={language === 'en' ? 'your@email.com' : 'آپ کا ای میل'}
                  />
                </div>

                <div>
                  <label 
                    htmlFor="message" 
                    className={`block text-sm font-medium text-gray-700 mb-2 ${language === 'ur' ? 'font-urdu text-right' : ''}`}
                  >
                    {t.contact.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                      language === 'ur' ? 'text-right font-urdu' : ''
                    }`}
                    placeholder={language === 'en' ? 'Tell us how we can help you...' : 'ہمیں بتائیں کہ ہم آپ کی کیسے مدد کر سکتے ہیں...'}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className={`w-full bg-primary-500 hover:bg-primary-600 text-white py-4 px-6 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center ${
                    language === 'ur' ? 'font-urdu' : ''
                  }`}
                >
                  <Send size={20} className={`${language === 'ur' ? 'ml-2' : 'mr-2'}`} />
                  {t.contact.send}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-12 ${language === 'ur' ? 'font-urdu' : ''}`}>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Find Us' : 'ہمیں تلاش کریں'}
            </h2>
            <p className="text-xl text-gray-600">
              {language === 'en' ? 'Visit our factory in Charsadda' : 'چارسدہ میں ہماری فیکٹری کا دورہ کریں'}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3347.123456789!2d71.567890123!3d34.123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA3JzI0LjQiTiA3McKwMzQnMDQuNCJF!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
