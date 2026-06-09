import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Star, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const ProductDetail = () => {
  const { id } = useParams();
  const { language } = useLanguage();
  const t = translations[language];

  const productData = {
    kg3: {
      name: t.productDetails.kg3.name,
      price: t.productDetails.kg3.price,
      description: t.productDetails.kg3.description,
      features: t.productDetails.kg3.features,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/600x800/22c55e/ffffff?text=3KG+Family+Pack',
      weight: '3 KG',
      uses: language === 'en' ? '50-60 washes' : '50-60 دھلائی',
      rating: 4.9,
      reviews: 156
    },
    kg1: {
      name: t.productDetails.kg1.name,
      price: t.productDetails.kg1.price,
      description: t.productDetails.kg1.description,
      features: t.productDetails.kg1.features,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/600x800/16a34a/ffffff?text=1KG+Standard+Pack',
      weight: '1 KG',
      uses: language === 'en' ? '15-20 washes' : '15-20 دھلائی',
      rating: 4.8,
      reviews: 89
    },
    sachet: {
      name: t.productDetails.sachet.name,
      price: t.productDetails.sachet.price,
      description: t.productDetails.sachet.description,
      features: t.productDetails.sachet.features,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/600x800/15803d/ffffff?text=Sachet+Pack',
      weight: '50g',
      uses: language === 'en' ? '1-2 washes' : '1-2 دھلائی',
      rating: 4.7,
      reviews: 234
    }
  };

  const product = productData[id];

  if (!product) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {language === 'en' ? 'Product Not Found' : 'پروڈکٹ نہیں ملا'}
          </h1>
          <Link
            to="/products"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            {language === 'en' ? 'Back to Products' : 'پروڈکٹس پر واپس'}
          </Link>
        </div>
      </div>
    );
  }

  const whatsappUrl = `https://wa.me/923708089191?text=Hi%20I%20want%20to%20order%20${product.name}%20${product.price}`;

  return (
    <div className="min-h-screen pt-16">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className={`inline-flex items-center text-primary-600 hover:text-primary-700 ${
              language === 'ur' ? 'flex-row-reverse font-urdu' : ''
            }`}
          >
            <ArrowLeft size={20} className={`${language === 'ur' ? 'ml-2 rotate-180' : 'mr-2'}`} />
            {language === 'en' ? 'Back to Products' : 'پروڈکٹس پر واپس'}
          </Link>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Product Image */}
            <div className="space-y-4">
              <div className="bg-gray-100 rounded-2xl overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-96 lg:h-[500px] object-cover"
                />
              </div>
            </div>

            {/* Product Info */}
            <div className={`space-y-6 ${language === 'ur' ? 'text-right' : ''}`}>
              <div>
                <h1 className={`text-4xl font-bold text-gray-900 mb-4 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {product.name}
                </h1>
                
                <div className={`flex items-center mb-4 ${language === 'ur' ? 'justify-end' : 'justify-start'}`}>
                  <div className="flex items-center">
                    <Star className="text-yellow-400 fill-current mr-1" size={20} />
                    <span className="text-lg font-semibold mr-2">{product.rating}</span>
                    <span className="text-gray-500">
                      ({product.reviews} {language === 'en' ? 'reviews' : 'جائزے'})
                    </span>
                  </div>
                </div>

                <div className="text-4xl font-bold text-primary-600 mb-6">
                  {product.price}
                </div>
              </div>

              <div>
                <p className={`text-lg text-gray-600 leading-relaxed ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {product.description}
                </p>
              </div>

              {/* Product Specs */}
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className={`text-lg font-semibold text-gray-900 mb-4 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {language === 'en' ? 'Product Specifications' : 'پروڈکٹ کی تفصیلات'}
                </h3>
                <div className="space-y-3">
                  <div className={`flex justify-between ${language === 'ur' ? 'flex-row-reverse' : ''}`}>
                    <span className={`text-gray-600 ${language === 'ur' ? 'font-urdu' : ''}`}>
                      {language === 'en' ? 'Weight' : 'وزن'}:
                    </span>
                    <span className="font-semibold">{product.weight}</span>
                  </div>
                  <div className={`flex justify-between ${language === 'ur' ? 'flex-row-reverse' : ''}`}>
                    <span className={`text-gray-600 ${language === 'ur' ? 'font-urdu' : ''}`}>
                      {language === 'en' ? 'Approximate Uses' : 'تقریبی استعمال'}:
                    </span>
                    <span className={`font-semibold ${language === 'ur' ? 'font-urdu' : ''}`}>{product.uses}</span>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className={`text-lg font-semibold text-gray-900 mb-4 ${language === 'ur' ? 'font-urdu' : ''}`}>
                  {t.products.features}
                </h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className={`flex items-center ${language === 'ur' ? 'flex-row-reverse font-urdu' : ''}`}>
                      <CheckCircle className={`text-primary-500 ${language === 'ur' ? 'ml-3' : 'mr-3'}`} size={20} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full bg-primary-500 hover:bg-primary-600 text-white py-4 px-6 rounded-xl text-lg font-semibold transition-colors duration-200 flex items-center justify-center ${
                    language === 'ur' ? 'font-urdu' : ''
                  }`}
                >
                  <ShoppingBag size={24} className={`${language === 'ur' ? 'ml-3' : 'mr-3'}`} />
                  {t.products.buyNow}
                </a>
                
                <a
                  href="https://wa.me/923708089191?text=Hi%20I%20need%20more%20information%20about%20Pakhtoon%20Washing%20Powder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full border-2 border-primary-500 text-primary-600 hover:bg-primary-50 py-4 px-6 rounded-xl text-lg font-semibold transition-colors duration-200 flex items-center justify-center ${
                    language === 'ur' ? 'font-urdu' : ''
                  }`}
                >
                  {language === 'en' ? 'Ask Questions' : 'سوالات پوچھیں'}
                </a>
              </div>
            </div>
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
                      <span className={`bg-primary-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold ${
                        language === 'ur' ? 'ml-4' : 'mr-4'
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

export default ProductDetail;
