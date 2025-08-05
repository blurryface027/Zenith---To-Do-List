import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';

const ProductGrid = () => {
  const products = [
    {
      id: 1,
      name: 'Silk Midi Dress',
      price: 295,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop',
      isNew: true,
      colors: ['Black', 'Ivory', 'Navy']
    },
    {
      id: 2,
      name: 'Cashmere Sweater',
      price: 185,
      originalPrice: 245,
      image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop',
      isNew: false,
      colors: ['Camel', 'Charcoal', 'Cream']
    },
    {
      id: 3,
      name: 'Tailored Blazer',
      price: 395,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop',
      isNew: false,
      colors: ['Black', 'Navy', 'Stone']
    },
    {
      id: 4,
      name: 'Leather Handbag',
      price: 450,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop',
      isNew: true,
      colors: ['Black', 'Cognac', 'Olive']
    },
    {
      id: 5,
      name: 'Palazzo Trousers',
      price: 165,
      originalPrice: 220,
      image: 'https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop',
      isNew: false,
      colors: ['Black', 'Navy', 'Camel']
    },
    {
      id: 6,
      name: 'Silk Scarf',
      price: 85,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/2043590/pexels-photo-2043590.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop',
      isNew: false,
      colors: ['Multi', 'Navy', 'Burgundy']
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-4">
            New Arrivals
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The latest additions to our carefully curated collection
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer transform transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative overflow-hidden bg-gray-50 mb-4">
                {product.isNew && (
                  <span className="absolute top-4 left-4 bg-yellow-600 text-white px-3 py-1 text-xs font-medium uppercase tracking-wide z-10">
                    New
                  </span>
                )}
                
                <div className="aspect-w-4 aspect-h-5">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex space-x-4">
                    <button className="bg-white text-black p-3 rounded-full hover:bg-yellow-600 hover:text-white transition-colors duration-300">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="bg-white text-black p-3 rounded-full hover:bg-yellow-600 hover:text-white transition-colors duration-300">
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors duration-300">
                  {product.name}
                </h3>
                
                <div className="flex justify-center items-center space-x-2 mb-2">
                  {product.originalPrice ? (
                    <>
                      <span className="text-lg font-medium text-gray-900">${product.price}</span>
                      <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                    </>
                  ) : (
                    <span className="text-lg font-medium text-gray-900">${product.price}</span>
                  )}
                </div>
                
                <div className="flex justify-center space-x-2">
                  {product.colors.map((color, index) => (
                    <div
                      key={index}
                      className="w-3 h-3 rounded-full border border-gray-300 cursor-pointer hover:scale-110 transition-transform duration-200"
                      style={{
                        backgroundColor: color.toLowerCase() === 'multi' ? '#ddd' : 
                                       color.toLowerCase() === 'ivory' || color.toLowerCase() === 'cream' ? '#f8f6f0' :
                                       color.toLowerCase() === 'camel' ? '#c19a6b' :
                                       color.toLowerCase() === 'charcoal' ? '#36454f' :
                                       color.toLowerCase() === 'stone' ? '#928e85' :
                                       color.toLowerCase() === 'cognac' ? '#9a463d' :
                                       color.toLowerCase() === 'olive' ? '#6b8e23' :
                                       color.toLowerCase() === 'burgundy' ? '#800020' :
                                       color.toLowerCase()
                      }}
                      title={color}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-black text-white px-8 py-4 font-medium hover:bg-yellow-600 transition-colors duration-300">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;