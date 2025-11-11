import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-indigo-50">
      <nav className="bg-indigo-600 text-white">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">🏨 Hotel Management</h1>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-800 mb-6">Welcome to Hotels</h2>
          <p className="text-xl text-gray-600 mb-8">
            Discover our collection of premium hotels and book your next stay
          </p>

          <Link 
            href="/hotels" 
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors shadow-lg"
          >
            Explore Hotels →
          </Link>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">📋 Listing Page</h3>
              <p className="text-gray-600 mb-4">
                View all available hotels with their ratings, locations, and prices.
              </p>
              <code className="bg-gray-100 p-3 rounded text-sm text-indigo-600">/hotels</code>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">🔍 Details Page</h3>
              <p className="text-gray-600 mb-4">
                Check detailed information about each hotel including amenities and pricing.
              </p>
              <code className="bg-gray-100 p-3 rounded text-sm text-indigo-600">/hotels/[hotelld]</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
