function Benefits() {
  try {
    const benefits = [
      {
        icon: 'map',
        title: 'Discover Hidden Gems',
        description: 'Access 200+ verified campsites across the Philippines, from pristine beaches to mountain peaks'
      },
      {
        icon: 'shield-check',
        title: 'Safe & Verified',
        description: 'All campsites are personally verified and reviewed by our community for your safety'
      },
      {
        icon: 'calendar-check',
        title: 'Easy Booking',
        description: 'Book your perfect campsite in minutes with our simple and secure booking system'
      },
      {
        icon: 'wallet',
        title: 'Best Prices',
        description: 'Find affordable camping options with transparent pricing and no hidden fees'
      },
      {
        icon: 'users',
        title: 'Community Reviews',
        description: 'Read authentic reviews from fellow campers to make informed decisions'
      },
      {
        icon: 'headphones',
        title: '24/7 Support',
        description: 'Our dedicated team is always ready to help you plan the perfect camping trip'
      }
    ];

    return (
      <section className="py-16 bg-white" data-name="benefits" data-file="components/Benefits.js">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-[var(--text-primary)]">Why Choose CampBlazer?</h2>
            <p className="text-xl text-[var(--text-secondary)]">Your gateway to unforgettable outdoor adventures</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-[var(--secondary-color)] bg-opacity-10">
                  <div className={`icon-${benefit.icon} text-2xl text-[var(--primary-color)]`}></div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-[var(--text-primary)]">{benefit.title}</h3>
                <p className="text-[var(--text-secondary)]">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Benefits component error:', error);
    return null;
  }
}