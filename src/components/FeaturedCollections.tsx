import React from 'react';

const FeaturedCollections = () => {
  const collections = [
    {
      id: 1,
      title: 'Spring Essentials',
      description: 'Effortless pieces for the modern woman',
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
      link: '#spring-essentials'
    },
    {
      id: 2,
      title: 'Evening Elegance',
      description: 'Sophisticated glamour for special occasions',
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
      link: '#evening-elegance'
    },
    {
      id: 3,
      title: 'Timeless Classics',
      description: 'Investment pieces that transcend seasons',
      image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
      link: '#timeless-classics'
    }
  ];

  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-4">
            Featured Collections
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Curated selections that embody our commitment to exceptional craftsmanship and timeless design
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="group cursor-pointer transform transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden bg-white shadow-lg">
                <div className="aspect-w-4 aspect-h-5 overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-medium text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors duration-300">
                    {collection.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {collection.description}
                  </p>
                  <a
                    href={collection.link}
                    className="inline-flex items-center text-sm font-medium text-gray-900 hover:text-yellow-600 transition-colors duration-300"
                  >
                    Explore Collection
                    <span className="ml-2 w-4 h-4 border-b border-r border-current transform rotate-45 group-hover:translate-x-1 transition-transform duration-300"></span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;