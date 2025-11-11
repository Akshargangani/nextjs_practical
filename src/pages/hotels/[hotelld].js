import Link from 'next/link';
import { useRouter } from 'next/router';

export default function HotelDetails() {
  const router = useRouter();
  const { hotelld } = router.query;

  // Sample hotels data for details
  const hotelsData = {
    1: {
      id: 1,
      name: 'Luxury Palace Hotel',
      location: 'New York',
      rating: 4.8,
      price: '$299/night',
      description: 'Experience luxury at its finest in the heart of Manhattan.',
      amenities: ['WiFi', 'Swimming Pool', 'Spa', 'Restaurant', 'Fitness Center'],
      rooms: 250,
      established: 2010,
      image: '🏨'
    },
    2: {
      id: 2,
      name: 'Beachside Resort',
      location: 'Miami',
      rating: 4.6,
      price: '$199/night',
      description: 'Relax and unwind at our beautiful beachfront resort.',
      amenities: ['Beach Access', 'Water Sports', 'Bar', 'Entertainment', 'Parking'],
      rooms: 180,
      established: 2015,
      image: '🏖️'
    },
    3: {
      id: 3,
      name: 'Mountain View Lodge',
      location: 'Denver',
      rating: 4.5,
      price: '$149/night',
      description: 'Nestled in the Rocky Mountains with breathtaking views.',
      amenities: ['Hiking Tours', 'Fireplace', 'Restaurant', 'Conference Rooms'],
      rooms: 100,
      established: 2012,
      image: '⛰️'
    },
    4: {
      id: 4,
      name: 'City Center Inn',
      location: 'Chicago',
      rating: 4.7,
      price: '$249/night',
      description: 'Perfect location for business and leisure travelers.',
      amenities: ['Business Center', 'Gym', 'Concierge', 'Lounge'],
      rooms: 200,
      established: 2008,
      image: '🏙️'
    }
  };

  const hotel = hotelsData[hotelld];

  if (!hotel) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Hotel Not Found</h1>
          <p className="text-gray-600 mb-6">The hotel you're looking for doesn't exist.</p>
          <Link 
            href="/hotels"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            Back to Hotels
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        {/* Back Button */}
        <Link 
          href="/hotels"
          className="inline-block text-indigo-600 hover:text-indigo-700 font-semibold mb-6"
        >
          ← Back to Hotels
        </Link>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-start mb-6">
            <span className="text-6xl mr-4">{hotel.image}</span>
            <div>
              <h1 className="text-4xl font-bold text-gray-800">{hotel.name}</h1>
              <p className="text-gray-600 text-lg mt-2">📍 {hotel.location}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 bg-gray-50 p-6 rounded-lg">
            <div>
              <p className="text-gray-600 text-sm">Rating</p>
              <p className="text-2xl font-bold text-yellow-500">⭐ {hotel.rating}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Price</p>
              <p className="text-2xl font-bold text-indigo-600">{hotel.price}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Established</p>
              <p className="text-2xl font-bold text-gray-800">{hotel.established}</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-3">About</h2>
            <p className="text-gray-700 text-lg">{hotel.description}</p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {hotel.amenities.map((amenity, index) => (
                <div key={index} className="bg-indigo-100 text-indigo-800 p-3 rounded-lg font-semibold">
                  ✓ {amenity}
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8 bg-gray-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Room Information</h2>
            <p className="text-gray-700">Total Rooms: <span className="font-bold">{hotel.rooms}</span></p>
          </div>

          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors text-lg">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
