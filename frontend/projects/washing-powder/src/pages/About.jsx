import React from 'react';
import { Award, MapPin, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const About = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className={`text-5xl font-bold text-white mb-6 ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t.about.title}
          </h1>
          <p className={`text-xl text-primary-100 max-w-3xl mx-auto ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t.about.subtitle}
          </p>
        </div>
      </section>

      {/* Company Image */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x600/22c55e/ffffff?text=Malgari+Laundry+Detergent+Factory"
              alt="Malgari Laundry Detergent Factory"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Mission */}
            <div className={`bg-white p-8 rounded-xl shadow-lg ${language === 'ur' ? 'text-right' : ''}`}>
              <div className={`mb-6 ${language === 'ur' ? 'flex justify-end' : ''}`}>
                <Users className="text-primary-500" size={48} />
              </div>
              <h3 className={`text-2xl font-bold text-gray-900 mb-4 ${language === 'ur' ? 'font-urdu' : ''}`}>
                {t.about.mission}
              </h3>
              <p className={`text-gray-600 leading-relaxed ${language === 'ur' ? 'font-urdu' : ''}`}>
                {t.about.missionText}
              </p>
            </div>

            {/* Quality */}
            <div className={`bg-white p-8 rounded-xl shadow-lg ${language === 'ur' ? 'text-right' : ''}`}>
              <div className={`mb-6 ${language === 'ur' ? 'flex justify-end' : ''}`}>
                <Award className="text-primary-500" size={48} />
              </div>
              <h3 className={`text-2xl font-bold text-gray-900 mb-4 ${language === 'ur' ? 'font-urdu' : ''}`}>
                {t.about.quality}
              </h3>
              <p className={`text-gray-600 leading-relaxed ${language === 'ur' ? 'font-urdu' : ''}`}>
                {t.about.qualityText}
              </p>
            </div>

            {/* Local */}
            <div className={`bg-white p-8 rounded-xl shadow-lg ${language === 'ur' ? 'text-right' : ''}`}>
              <div className={`mb-6 ${language === 'ur' ? 'flex justify-end' : ''}`}>
                <MapPin className="text-primary-500" size={48} />
              </div>
              <h3 className={`text-2xl font-bold text-gray-900 mb-4 ${language === 'ur' ? 'font-urdu' : ''}`}>
                {t.about.local}
              </h3>
              <p className={`text-gray-600 leading-relaxed ${language === 'ur' ? 'font-urdu' : ''}`}>
                {t.about.localText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { 
                number: '10+', 
                label: language === 'en' ? 'Years Experience' : 'سال تجربہ' 
              },
              { 
                number: '1000+', 
                label: language === 'en' ? 'Happy Customers' : 'خوش کسٹمرز' 
              },
              { 
                number: '50+', 
                label: language === 'en' ? 'Cities Covered' : 'شہروں میں دستیاب' 
              },
              { 
                number: '100%', 
                label: language === 'en' ? 'Quality Guaranteed' : 'کوالٹی کی ضمانت' 
              }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className={`text-gray-600 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-12 ${language === 'ur' ? 'font-urdu' : ''}`}>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Our Location' : 'ہمارا مقام'}
            </h2>
            <p className="text-xl text-gray-600">
              {language === 'en' ? 'Visit us in Charsadda, KPK' : 'چارسدہ، خیبر پختونخوا میں ہمیں ملیں'}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3347.123456789!2d71.567890123!3d34.123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA3JzI0LjQiTiA3McKwMzQnMDQuNCJF!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="400"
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

export default About;
