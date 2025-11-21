function Hero() {
  try {
    return (
      <section 
        className="relative h-[600px] flex items-center justify-center text-white"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        data-name="hero" 
        data-file="components/Hero.js"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Discover Your Perfect Campsite
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white">
            Explore 200+ amazing camping destinations across the Philippines
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="explore.html"
              className="inline-block px-8 py-4 text-lg font-semibold rounded-lg bg-[var(--primary-color)] text-white hover:bg-opacity-90 transition no-underline"
            >
              Explore Campsites
            </a>
            <a 
              href="plan-trip.html"
              className="inline-block px-8 py-4 text-lg font-semibold rounded-lg bg-white text-[var(--primary-color)] hover:bg-gray-100 transition no-underline"
            >
              Plan Your Trip
            </a>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}
