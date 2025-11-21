function Header() {
  try {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    return (
      <header className="bg-white shadow-sm sticky top-0 z-50" data-name="header" data-file="components/Header.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold" style={{color: 'var(--primary-color)'}}>C</span>
              <img 
                src="https://app.trickle.so/storage/public/images/usr_175c13bf60000001/386b1070-aeb8-4695-9192-5e649feef3f1.png" 
                alt="A" 
                className="h-6 w-6 object-contain mx-0.5"
                style={{display: 'inline-block', verticalAlign: 'middle', marginBottom: '3px'}}
              />
              <span className="text-2xl font-bold" style={{color: 'var(--primary-color)'}}>mp</span>
              <span className="text-2xl font-bold" style={{color: 'var(--secondary-color)'}}>Blazer</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="index.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] font-medium transition">Home</a>
              <a href="explore.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] font-medium transition">Explore</a>
              <a href="plan-trip.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] font-medium transition">Plan Trip</a>
              <a href="about.html" className="text-[var(--text-primary)] hover:text-[var(--primary-color)] font-medium transition">About</a>
              <button className="btn-primary" onClick={() => alert('Sign In feature coming soon!')}>Sign In</button>
            </nav>

            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="icon-menu text-2xl text-[var(--primary-color)]"></div>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a href="index.html" className="block text-[var(--text-primary)] hover:text-[var(--primary-color)] font-medium transition">Home</a>
              <a href="explore.html" className="block text-[var(--text-primary)] hover:text-[var(--primary-color)] font-medium transition">Explore</a>
              <a href="plan-trip.html" className="block text-[var(--text-primary)] hover:text-[var(--primary-color)] font-medium transition">Plan Trip</a>
              <a href="about.html" className="block text-[var(--text-primary)] hover:text-[var(--primary-color)] font-medium transition">About</a>
              <button className="btn-primary w-full" onClick={() => alert('Sign In feature coming soon!')}>Sign In</button>
            </div>
          </div>
        )}
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}