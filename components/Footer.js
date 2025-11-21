function Footer() {
  try {
    return (
      <footer className="bg-[var(--primary-color)] text-white py-12" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <span className="text-xl font-bold">C</span>
                <img 
                  src="https://app.trickle.so/storage/public/images/usr_175c13bf60000001/386b1070-aeb8-4695-9192-5e649feef3f1.png" 
                  alt="A" 
                  className="h-5 w-5 object-contain mx-0.5"
                  style={{display: 'inline-block', verticalAlign: 'middle', marginBottom: '2px'}}
                />
                <span className="text-xl font-bold">mp</span>
                <span className="text-xl font-bold text-[var(--secondary-color)]">Blazer</span>
              </div>
              <p className="text-white text-opacity-80">Your gateway to unforgettable camping experiences in the Philippines.</p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Explore</h4>
              <ul className="space-y-2">
                <li><a href="explore.html" className="text-white text-opacity-80 hover:text-opacity-100">All Campsites</a></li>
                <li><a href="explore.html?type=beach" className="text-white text-opacity-80 hover:text-opacity-100">Beach Camping</a></li>
                <li><a href="explore.html?type=mountain" className="text-white text-opacity-80 hover:text-opacity-100">Mountain Camping</a></li>
                <li><a href="explore.html?type=forest" className="text-white text-opacity-80 hover:text-opacity-100">Forest Camping</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="about.html" className="text-white text-opacity-80 hover:text-opacity-100">About Us</a></li>
                <li><a href="plan-trip.html" className="text-white text-opacity-80 hover:text-opacity-100">Plan Trip</a></li>
                <li><a href="#" className="text-white text-opacity-80 hover:text-opacity-100">Contact</a></li>
                <li><a href="#" className="text-white text-opacity-80 hover:text-opacity-100">Help Center</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition">
                  <div className="icon-facebook text-xl"></div>
                </a>
                <a href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition">
                  <div className="icon-instagram text-xl"></div>
                </a>
                <a href="#" className="w-10 h-10 bg-white bg-opacity-10 rounded-full flex items-center justify-center hover:bg-opacity-20 transition">
                  <div className="icon-twitter text-xl"></div>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white border-opacity-20 pt-8 text-center text-white text-opacity-80">
            <p>&copy; 2025 CampBlazer. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}