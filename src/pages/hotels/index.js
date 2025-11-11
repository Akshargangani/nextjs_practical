import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function HotelsListing() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // In a real app, you would fetch this from your API
    const fetchHotels = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Sample data - replace with actual API call
        const mockHotels = [
          {
            id: 1,
            name: 'Luxury Palace Hotel',
            location: 'New York',
            rating: 4.8,
            price: 299,
            image: '🏨'
          },
          {
            id: 2,
            name: 'Beachside Resort',
            location: 'Miami',
            rating: 4.6,
            price: 199,
            image: '🏖️'
          },
          {
            id: 3,
            name: 'Mountain View Lodge',
            location: 'Denver',
            rating: 4.5,
            price: 149,
            image: '⛰️'
          },
          {
            id: 4,
            name: 'City Center Inn',
            location: 'Chicago',
            rating: 4.7,
            price: 249,
            image: '🏙️'
          }
        ];
        
        setHotels(mockHotels);
      } catch (err) {
        setError('Failed to load hotels');
        console.error('Error fetching hotels:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Loading hotels...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Our Hotels</h1>
          <p className="text-gray-600">Find the perfect stay for your next trip</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map((hotel) => (
            <div key={hotel.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-2 bg-gray-100 text-6xl text-center py-8">
                {hotel.image}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">{hotel.name}</h2>
                    <p className="text-gray-600">📍 {hotel.location}</p>
                  </div>
                  <div className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-semibold">
                    ${hotel.price}/night
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">★</span>
                    <span>{hotel.rating}</span>
                  </div>
                  <Link 
                    href={`/hotels/${hotel.id}`}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
