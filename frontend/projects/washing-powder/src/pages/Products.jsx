import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const Products = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const products = [
    {
      id: 'kg3',
      name: t.productDetails.kg3.name,
      price: t.productDetails.kg3.price,
      description: t.productDetails.kg3.description,
      features: t.productDetails.kg3.features,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/400x500/22c55e/ffffff?text=3KG+Family+Pack',
      popular: true,
      rating: 4.9,
      reviews: 156
    },
    {
      id: 'kg1',
      name: t.productDetails.kg1.name,
      price: t.productDetails.kg1.price,
      description: t.productDetails.kg1.description,
      features: t.productDetails.kg1.features,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/400x500/16a34a/ffffff?text=1KG+Standard+Pack',
      rating: 4.8,
      reviews: 89
    },
    {
      id: 'sachet',
      name: t.productDetails.sachet.name,
      price: t.productDetails.sachet.price,
      description: t.productDetails.sachet.description,
      features: t.productDetails.sachet.features,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/400x500/15803d/ffffff?text=Sachet+Pack',
      rating: 4.7,
      reviews: 234
    }
  ];

  const whatsappUrl = 'https://wa.me/923708089191?text=Hi%20I%20want%20to%20order%20Pakhtoon%20Washing%20Powder';

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className={`text-5xl font-bold text-white mb-6 ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t.products.title}
          </h1>
          <p className={`text-xl text-primary-100 max-w-3xl mx-auto ${language === 'ur' ? 'font-urdu' : ''}`}>
            {t.products.subtitle}
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden relative"
              >
                {product.popular && (
                  <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                    {language === 'en' ? 'Most Popular' : 'سب سے مقبول'}
                  </div>
                )}
                
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                <div className={`p-6 ${language === 'ur' ? 'text-right' : ''}`}>
                  <h3 className={`text-xl font-semibold text-gray-900 mb-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
                    {product.name}
                  </h3>
                  
                  <div className={`flex items-center mb-3 ${language === 'ur' ? 'justify-end' : 'justify-start'}`}>
                    <div className="flex items-center">
                      <Star className="text-yellow-400 fill-current mr-1" size={16} />
                      <span className="text-sm text-gray-600 mr-2">{product.rating}</span>
                      <span className="text-xs text-gray-500">
                        ({product.reviews} {language === 'en' ? 'reviews' : 'جائزے'})
                      </span>
                    </div>
                  </div>

                  <p className={`text-gray-600 mb-4 text-sm ${language === 'ur' ? 'font-urdu' : ''}`}>
                    {product.description}
                  </p>

                  <div className="mb-4">
                    <h4 className={`text-sm font-semibold text-gray-900 mb-2 ${language === 'ur' ? 'font-urdu' : ''}`}>
                      {t.products.features}:
                    </h4>
                    <ul className={`text-xs text-gray-600 space-y-1 ${language === 'ur' ? 'font-urdu' : ''}`}>
                      {product.features.map((feature, index) => (
                        <li key={index} className={`flex items-center ${language === 'ur' ? 'justify-end' : 'justify-start'}`}>
                          <span className={`w-1.5 h-1.5 bg-primary-500 rounded-full ${language === 'ur' ? 'ml-2' : 'mr-2'}`}></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`flex items-center justify-between ${language === 'ur' ? 'flex-row-reverse' : ''}`}>
                    <div className="text-2xl font-bold text-primary-600">
                      {product.price}
                    </div>
                    <div className="flex space-x-2">
                      <Link
                        to={`/products/${product.id}`}
                        className={`bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                          language === 'ur' ? 'font-urdu ml-2' : ''
                        }`}
                      >
                        {t.products.viewDetails}
                      </Link>
                      <a
                        href={`${whatsappUrl}%20${product.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center ${
                          language === 'ur' ? 'font-urdu' : ''
                        }`}
                      >
                        <ShoppingBag size={16} className={`${language === 'ur' ? 'ml-1' : 'mr-1'}`} />
                        {t.products.buyNow}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Usage Instructions */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Usage Instructions */}
            <div className={`${language === 'ur' ? 'text-right' : ''}`}>
              <h2 className={`text-3xl font-bold text-gray-900 mb-6 ${language === 'ur' ? 'font-urdu' : ''}`}>
                {t.products.usage}
              </h2>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <ol className={`space-y-4 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {t.products.usageSteps.map((step, index) => (
                    <li key={index} className={`flex items-start ${language === 'ur' ? 'flex-row-reverse' : ''}`}>
                      <span className={`bg-primary-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold ${
                        language === 'ur' ? 'ml-3' : 'mr-3'
                      } mt-0.5 flex-shrink-0`}>
                        {index + 1}
                      </span>
                      <span className="text-gray-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Safety Information */}
            <div className={`${language === 'ur' ? 'text-right' : ''}`}>
              <h2 className={`text-3xl font-bold text-gray-900 mb-6 ${language === 'ur' ? 'font-urdu' : ''}`}>
                {t.products.safety}
              </h2>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <ul className={`space-y-4 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {t.products.safetyNotes.map((note, index) => (
                    <li key={index} className={`flex items-start ${language === 'ur' ? 'flex-row-reverse' : ''}`}>
                      <span className={`text-red-500 ${language === 'ur' ? 'ml-3' : 'mr-3'} mt-1 flex-shrink-0`}>⚠️</span>
                      <span className="text-gray-700">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
