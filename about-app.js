function AboutPage() {
  try {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-5xl font-bold mb-6 text-center">About CampBlazer</h1>
          <p className="text-xl text-gray-600 text-center mb-12">Your trusted partner for outdoor adventures in the Philippines</p>
          
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-700 mb-4">
              CampBlazer was founded by a group of passionate outdoor enthusiasts who wanted to make camping more accessible 
              to everyone in the Philippines. We believe that nature has the power to refresh, inspire, and bring people together.
            </p>
            <p className="text-gray-700">
              Today, we're proud to connect thousands of campers with over 200 verified campsites across the beautiful islands 
              of the Philippines, from pristine beaches to majestic mountains.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-700">
              To make outdoor adventures accessible, safe, and memorable for everyone. We verify every campsite, 
              support local communities, and promote sustainable camping practices to preserve our natural treasures 
              for future generations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl font-bold text-[var(--primary-color)] mb-2">200+</div>
              <p className="text-gray-600">Verified Campsites</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl font-bold text-[var(--primary-color)] mb-2">50K+</div>
              <p className="text-gray-600">Happy Campers</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl font-bold text-[var(--primary-color)] mb-2">15K+</div>
              <p className="text-gray-600">Reviews</p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('AboutPage error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AboutPage />);