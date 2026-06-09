import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Star, CheckCircle, Sparkles, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const Home = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x600/22c55e/ffffff?text=Pakhtoon+In+Washing+Machine',
    'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x600/16a34a/ffffff?text=Happy+Mother+Folding+Clothes',
    'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x600/15803d/ffffff?text=Product+Pouring+with+Foam'
  ];

  const products = [
    {
      id: 'kg3',
      name: t.productDetails.kg3.name,
      price: t.productDetails.kg3.price,
      image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x400/22c55e/ffffff?text=3KG+Pack',
      popular: true
    },
    {
      id: 'kg1',
      name: t.productDetails.kg1.name,
      price: t.productDetails.kg1.price,
      image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x400/16a34a/ffffff?text=1KG+Pack'
    },
    {
      id: 'sachet',
      name: t.productDetails.sachet.name,
      price: t.productDetails.sachet.price,
      image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x400/15803d/ffffff?text=Sachet+Pack'
    }
  ];

  const testimonials = [
    {
      name: language === 'en' ? 'Fatima Khan' : 'فاطمہ خان',
      rating: 5,
      review: language === 'en' 
        ? 'Excellent quality! Removes all stains and leaves clothes fresh.'
        : 'بہترین کوالٹی! تمام داغ صاف کرتا ہے اور کپڑوں کو تازہ رکھتا ہے۔'
    },
    {
      name: language === 'en' ? 'Ahmed Ali' : 'احمد علی',
      rating: 5,
      review: language === 'en'
        ? 'Great value for money. Been using for months, very satisfied.'
        : 'پیسے کی بہترین قیمت۔ مہینوں سے استعمال کر رہا ہوں، بہت مطمئن ہوں۔'
    },
    {
      name: language === 'en' ? 'Zainab Shah' : 'زینب شاہ',
      rating: 5,
      review: language === 'en'
        ? 'The fragrance is amazing and it\'s gentle on my baby\'s clothes.'
        : 'خوشبو شاندار ہے اور یہ میرے بچے کے کپڑوں کے لیے نرم ہے۔'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`Hero ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40"></div>
            </div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className={`max-w-4xl mx-auto px-4 text-center text-white ${language === 'ur' ? 'font-urdu' : ''}`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              {t.home.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl mb-4 animate-slide-up">
              {t.home.heroSubtitle}
            </p>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto animate-slide-up">
              {t.home.heroDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Link
                to="/products"
                className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                {t.home.buyNow}
              </Link>
              <Link
                to="/about"
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300"
              >
                {t.home.learnMore}
              </Link>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-200"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-200"
        >
          <ChevronRight size={24} />
        </button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 ${language === 'ur' ? 'font-urdu' : ''}`}>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t.home.featuresTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <CheckCircle className="text-primary-500" size={48} />,
                title: t.home.toughOnStains,
                description: t.home.toughOnStainsDesc
              },
              {
                icon: <Sparkles className="text-primary-500" size={48} />,
                title: t.home.freshFragrance,
                description: t.home.freshFragranceDesc
              },
              {
                icon: <Heart className="text-primary-500" size={48} />,
                title: t.home.gentleOnClothes,
                description: t.home.gentleOnClothesDesc
              }
            ].map((feature, index) => (
              <div
                key={index}
                className={`bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                  language === 'ur' ? 'text-right' : 'text-center'
                }`}
              >
                <div className={`mb-6 ${language === 'ur' ? 'flex justify-end' : 'flex justify-center'}`}>
                  {feature.icon}
                </div>
                <h3 className={`text-xl font-semibold text-gray-900 mb-4 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {feature.title}
                </h3>
                <p className={`text-gray-600 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 ${language === 'ur' ? 'font-urdu' : ''}`}>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t.home.productsTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden relative"
              >
                {product.popular && (
                  <div className="absolute top-4 left-4 bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                    {language === 'en' ? 'Popular' : 'مقبول'}
                  </div>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                />
                <div className={`p-6 ${language === 'ur' ? 'text-right' : ''}`}>
                  <h3 className={`text-xl font-semibold text-gray-900 mb-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
                    {product.name}
                  </h3>
                  <p className="text-2xl font-bold text-primary-600 mb-4">
                    {product.price}
                  </p>
                  <Link
                    to={`/products/${product.id}`}
                    className={`inline-block bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                      language === 'ur' ? 'font-urdu' : ''
                    }`}
                  >
                    {t.products.viewDetails}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 ${language === 'ur' ? 'font-urdu' : ''}`}>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t.home.testimonialsTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`bg-white p-6 rounded-xl shadow-lg ${language === 'ur' ? 'text-right' : ''}`}
              >
                <div className={`flex mb-4 ${language === 'ur' ? 'justify-end' : 'justify-start'}`}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={20} />
                  ))}
                </div>
                <p className={`text-gray-600 mb-4 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  "{testimonial.review}"
                </p>
                <p className={`font-semibold text-gray-900 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {testimonial.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className={`text-4xl font-bold text-white mb-4 ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t.home.ctaTitle}
          </h2>
          <p className={`text-xl text-primary-100 mb-8 ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t.home.ctaSubtitle}
          </p>
          <Link
            to="/products"
            className={`inline-block bg-white text-primary-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 ${
              language === 'ur' ? 'font-urdu' : ''
            }`}
          >
            {t.home.shopNow}
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
