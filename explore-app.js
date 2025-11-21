function ExplorePage() {
  try {
    const [campsites, setCampsites] = React.useState(CAMPSITES_DATA || []);
    const [filteredType, setFilteredType] = React.useState('all');
    const [searchTerm, setSearchTerm] = React.useState('');

    const getFilteredCampsites = () => {
      let filtered = CAMPSITES_DATA || [];
      
      if (filteredType !== 'all') {
        filtered = filtered.filter(c => c.type === filteredType);
      }
      
      if (searchTerm) {
        filtered = filtered.filter(c => 
          c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.location.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      
      return filtered;
    };

    const displayedCampsites = getFilteredCampsites();

    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-6">Explore Campsites</h1>
          
          <input
            type="text"
            placeholder="Search by name or location..."
            className="w-full px-4 py-3 border rounded-lg mb-6"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
            {['all', 'beach', 'mountain', 'forest', 'lake', 'river'].map(type => (
              <button
                key={type}
                onClick={() => setFilteredType(type)}
                className={`px-6 py-2 rounded-lg font-medium whitespace-nowrap transition ${
                  filteredType === type 
                    ? 'bg-[var(--primary-color)] text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          {displayedCampsites.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl">
              <div className="icon-search text-5xl text-gray-400 mb-4"></div>
              <h3 className="text-xl font-bold mb-2">No campsites found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {displayedCampsites.map(campsite => (
                <div 
                  key={campsite.id} 
                  className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition"
                  onClick={() => window.location.href = `campsite.html?id=${campsite.id}`}
                >
                  <img src={campsite.image} alt={campsite.name} className="w-full h-48 object-cover"/>
                  <div className="p-4">
                    <h3 className="text-xl font-bold mb-2">{campsite.name}</h3>
                    <p className="text-gray-600 mb-2">{campsite.location}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-[var(--primary-color)] font-bold">₱{campsite.price}/night</span>
                      <span className="text-sm">⭐ {campsite.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('ExplorePage error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ExplorePage />);