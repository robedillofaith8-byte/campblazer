function FeaturedCampsites() {
  try {
    const featured = typeof CAMPSITES_DATA !== 'undefined' ? CAMPSITES_DATA.slice(0, 6) : [];

    if (featured.length === 0) {
      return null;
    }

    return (
      <section className="py-16 bg-[var(--background-alt)]" data-name="featured" data-file="components/FeaturedCampsites.js">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2 text-[var(--text-primary)]">Featured Campsites</h2>
              <p className="text-xl text-[var(--text-secondary)]">Handpicked destinations for your next adventure</p>
            </div>
            <a 
              href="explore.html"
              className="hidden md:inline-block px-6 py-3 rounded-lg font-semibold border-2 border-[var(--primary-color)] text-[var(--primary-color)] hover:bg-[var(--primary-color)] hover:text-white transition no-underline"
            >
              View All
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((campsite) => (
              <div key={campsite.id} className="card cursor-pointer" onClick={() => window.location.href = `campsite.html?id=${campsite.id}`}>
                <div className="relative h-48">
                  <img 
                    src={campsite.image} 
                    alt={campsite.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-[var(--primary-color)]">
                    ₱{campsite.price}/night
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="icon-map-pin text-sm text-[var(--text-secondary)]"></div>
                    <span className="text-sm text-[var(--text-secondary)]">{campsite.location}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[var(--text-primary)]">{campsite.name}</h3>
                  <p className="text-[var(--text-secondary)] mb-4 line-clamp-2">{campsite.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <div className="icon-star text-[var(--secondary-color)] text-sm"></div>
                      <span className="font-semibold">{campsite.rating}</span>
                      <span className="text-sm text-[var(--text-secondary)]">({campsite.reviews})</span>
                    </div>
                    <div className="flex gap-2">
                      {campsite.amenities.slice(0, 3).map((amenity, idx) => (
                        <div key={idx} className={`icon-${amenity} text-sm text-[var(--primary-color)]`}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <a 
              href="explore.html"
              className="inline-block px-6 py-3 rounded-lg font-semibold border-2 border-[var(--primary-color)] text-[var(--primary-color)] hover:bg-[var(--primary-color)] hover:text-white transition no-underline"
            >
              View All Campsites
            </a>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('FeaturedCampsites component error:', error);
    return null;
  }
}