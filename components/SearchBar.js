function SearchBar() {
  try {
    const [location, setLocation] = React.useState('');
    const [dates, setDates] = React.useState('');
    const [guests, setGuests] = React.useState('2');

    const handleSearch = () => {
      window.location.href = `explore.html?location=${location}&dates=${dates}&guests=${guests}`;
    };

    return (
      <div className="bg-[var(--background-alt)] py-8" data-name="search-bar" data-file="components/SearchBar.js">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-[var(--text-secondary)]">Location</label>
                <div className="relative">
                  <div className="icon-map-pin absolute left-3 top-3 text-lg text-[var(--text-secondary)]"></div>
                  <input
                    type="text"
                    placeholder="Where to?"
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-[var(--text-secondary)]">Dates</label>
                <div className="relative">
                  <div className="icon-calendar absolute left-3 top-3 text-lg text-[var(--text-secondary)]"></div>
                  <input
                    type="date"
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                    value={dates}
                    onChange={(e) => setDates(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-[var(--text-secondary)]">Guests</label>
                <div className="relative">
                  <div className="icon-users absolute left-3 top-3 text-lg text-[var(--text-secondary)]"></div>
                  <select
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4+ Guests</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-end">
                <button 
                  className="btn-primary w-full"
                  onClick={handleSearch}
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('SearchBar component error:', error);
    return null;
  }
}