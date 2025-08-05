import React from 'react';
import { Star } from 'lucide-react';

const Bestsellers = () => {
  const bestsellers = [
    {
      id: 1,
      name: 'Classic Trench Coat',
      price: 525,
      rating: 4.8,
      reviews: 124,
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=500&h=700&fit=crop',
      badge: 'Best Seller'
    },
    {
      id: 2,
      name: 'Merino Wool Cardigan',
      price: 285,
      rating: 4.9,
      reviews: 87,
      image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=500&h=700&fit=crop',
      badge: 'Customer Favorite'
    },
    {
      id: 3,
      name: 'Silk Blouse',
      price: 195,
      rating: 4.7,
      reviews: 203,
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=500&h=700&fit=crop',
      badge: 'Staff Pick'
    }
  ];

  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-4">
            Customer Favorites
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our most beloved pieces, chosen by customers who appreciate exceptional quality and style
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bestsellers.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <span className="absolute top-4 right-4 bg-yellow-600 text-white px-3 py-1 text-xs font-medium uppercase tracking-wide z-10 rounded">
                  {product.badge}
                </span>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-serif text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors duration-300">
                  {product.name}
                </h3>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-medium text-gray-900">${product.price}</span>
                  <button className="bg-black text-white px-6 py-2 text-sm font-medium hover:bg-yellow-600 transition-colors duration-300 rounded">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;