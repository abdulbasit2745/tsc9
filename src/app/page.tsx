// app/page3.tsx
import Image from 'next/image';

export default function HomePage3() {
  const products = [
    { id: 1, name: 'Wireless Headphones', price: '₹7,999', imageUrl: '/images/headphone.jpg' },
    { id: 2, name: 'Smartwatch Pro', price: '₹14,999', imageUrl: '/images/smartwatch.jpg' },
    { id: 3, name: 'Portable Bluetooth Speaker', price: '₹4,499', imageUrl: '/images/speaker.jpg' },
    { id: 4, name: '4K Ultra HD Monitor', price: '₹29,999', imageUrl: '/images/monitor.jpg' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-lg py-4 px-8">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-4xl font-bold text-green-700">Tech Gadgets</h1>
          
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center text-white mb-12">
        <Image
          src="/trr.jpg" // Add a tech-related hero image
          alt="Latest Tech Gadgets"
          layout="fill"
          objectFit="cover"
          className="absolute inset-0 z-0 opacity-90"
        />
        <div className="relative z-10 text-center bg-black bg-opacity-30 p-10 rounded-lg">
          <h2 className="text-6xl font-black mb-4 tracking-tight drop-shadow-lg">Discover Our Latest Innovations</h2>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed drop-shadow">
            Unleash the future with our cutting-edge technology. Experience performance, style, and innovation.
          </p>
          <button className="mt-8 px-8 py-4 bg-green-500 text-white font-semibold rounded-full shadow-xl hover:bg-green-600 transition-colors duration-300 text-lg">
            Shop Now
          </button>
        </div>
      </section>

      {/* Product Grid */}
      <main className="flex-grow container mx-auto p-8">
        <section className="text-center mb-10">
          <h3 className="text-4xl font-bold text-gray-800 mb-4">Featured Products</h3>
          <p className="text-lg text-gray-600">High-quality gadgets for every enthusiast.</p>
        </section>

        <section className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-12">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-xl overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
              <div className="relative h-64 w-full">
                <Image
                  src="/ww.jpg"
                  alt={product.name}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-t-lg"
                />
              </div>
              <div className="p-6 text-center">
                <h4 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h4>
                <p className="text-green-700 text-xl font-semibold mb-4">{product.price}</p>
                <button className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors duration-300">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white p-6 mt-12">
        <div className="container mx-auto text-center">
          <p>&copy; {new Date().getFullYear()} Tech Gadgets. All rights reserved.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="#" className="hover:text-gray-300">Terms</a>
            <a href="#" className="hover:text-gray-300">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}