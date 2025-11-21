function CampsitePage() {
  try {
    const [showBookingModal, setShowBookingModal] = React.useState(false);
    const [bookingData, setBookingData] = React.useState({
      name: '',
      email: '',
      checkIn: '',
      checkOut: '',
      guests: 2
    });
    
    const urlParams = new URLSearchParams(window.location.search);
    const campsiteId = parseInt(urlParams.get('id'));
    const campsite = typeof CAMPSITES_DATA !== 'undefined' ? CAMPSITES_DATA.find(c => c.id === campsiteId) : null;

    const handleBooking = () => {
      if (!bookingData.name || !bookingData.email || !bookingData.checkIn || !bookingData.checkOut) {
        alert('Please fill in all fields');
        return;
      }
      alert(`Booking confirmed for ${campsite.name}!\n\nDetails:\nName: ${bookingData.name}\nEmail: ${bookingData.email}\nCheck-in: ${bookingData.checkIn}\nCheck-out: ${bookingData.checkOut}\nGuests: ${bookingData.guests}\n\nTotal: ₱${campsite.price * bookingData.guests}`);
      setShowBookingModal(false);
    };

    if (!campsite) {
      return (
        <div className="min-h-screen bg-gray-50">
          <Header />
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="icon-alert-circle text-6xl text-gray-400 mb-4"></div>
              <h1 className="text-2xl font-bold mb-2">Campsite Not Found</h1>
              <p className="text-gray-600 mb-6">The campsite you're looking for doesn't exist.</p>
              <button 
                onClick={() => window.location.href = 'explore.html'}
                className="bg-[var(--primary-color)] text-white px-6 py-3 rounded-lg font-semibold"
              >
                Browse All Campsites
              </button>
            </div>
          </div>
          <Footer />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <img src={campsite.image} alt={campsite.name} className="w-full h-96 object-cover rounded-xl mb-8"/>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h1 className="text-4xl font-bold mb-4">{campsite.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="flex items-center gap-1">
                  <div className="icon-map-pin text-gray-600"></div>
                  {campsite.location}, {campsite.region}
                </span>
                <span className="flex items-center gap-1">
                  <div className="icon-star text-[var(--secondary-color)]"></div>
                  {campsite.rating} ({campsite.reviews} reviews)
                </span>
              </div>
              
              <div className="bg-white rounded-xl p-6 mb-6">
                <h2 className="text-2xl font-bold mb-4">About this campsite</h2>
                <p className="text-gray-700 mb-4">{campsite.description}</p>
                <div className="flex gap-4 flex-wrap">
                  <span className="flex items-center gap-2">
                    <div className="icon-users text-[var(--primary-color)]"></div>
                    Capacity: {campsite.capacity} people
                  </span>
                  <span className="flex items-center gap-2">
                    <div className="icon-tent text-[var(--primary-color)]"></div>
                    Type: {campsite.type}
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-1">
              <div className="bg-white rounded-xl p-6 sticky top-24">
                <div className="text-3xl font-bold text-[var(--primary-color)] mb-4">
                  ₱{campsite.price} <span className="text-lg font-normal text-gray-600">/night</span>
                </div>
                <button 
                  onClick={() => setShowBookingModal(true)}
                  className="w-full bg-[var(--primary-color)] text-white py-3 rounded-lg font-semibold mb-4 hover:bg-opacity-90 transition"
                >
                  Book Now
                </button>
                <button 
                  onClick={() => alert('Added to favorites!')}
                  className="w-full border-2 border-[var(--primary-color)] text-[var(--primary-color)] py-3 rounded-lg font-semibold hover:bg-[var(--primary-color)] hover:text-white transition"
                >
                  Save to Favorites
                </button>
              </div>
            </div>
          </div>
        </div>

        {showBookingModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold">Book {campsite.name}</h3>
                <button onClick={() => setShowBookingModal(false)} className="text-gray-500 hover:text-gray-700">
                  <div className="icon-x text-2xl"></div>
                </button>
              </div>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-2 border rounded-lg"
                  value={bookingData.name}
                  onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-2 border rounded-lg"
                  value={bookingData.email}
                  onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                />
                <input
                  type="date"
                  placeholder="Check-in"
                  className="w-full px-4 py-2 border rounded-lg"
                  value={bookingData.checkIn}
                  onChange={(e) => setBookingData({...bookingData, checkIn: e.target.value})}
                />
                <input
                  type="date"
                  placeholder="Check-out"
                  className="w-full px-4 py-2 border rounded-lg"
                  value={bookingData.checkOut}
                  onChange={(e) => setBookingData({...bookingData, checkOut: e.target.value})}
                />
                <select
                  className="w-full px-4 py-2 border rounded-lg"
                  value={bookingData.guests}
                  onChange={(e) => setBookingData({...bookingData, guests: e.target.value})}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4+ Guests</option>
                </select>
                <button
                  onClick={handleBooking}
                  className="w-full bg-[var(--primary-color)] text-white py-3 rounded-lg font-semibold hover:bg-opacity-90"
                >
                  Confirm Booking
                </button>
              </div>
            </div>
          </div>
        )}

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('CampsitePage error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CampsitePage />);