function PlanTripPage() {
  try {
    const [step, setStep] = React.useState(1);
    const [tripData, setTripData] = React.useState({
      destination: '',
      dates: '',
      guests: 2,
      activities: []
    });

    const activities = ['Hiking', 'Swimming', 'Fishing', 'Photography', 'Camping', 'Kayaking'];

    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold mb-8 text-center">Plan Your Perfect Trip</h1>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                {[1, 2, 3].map(num => (
                  <div key={num} className={`flex-1 h-2 rounded ${step >= num ? 'bg-[var(--primary-color)]' : 'bg-gray-200'}`}></div>
                ))}
              </div>
              <p className="text-center text-gray-600">Step {step} of 3</p>
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold mb-4">Where do you want to go?</h2>
                <input
                  type="text"
                  placeholder="Enter destination"
                  className="w-full px-4 py-3 border rounded-lg"
                  value={tripData.destination}
                  onChange={(e) => setTripData({...tripData, destination: e.target.value})}
                />
                <button onClick={() => setStep(2)} className="w-full bg-[var(--primary-color)] text-white py-3 rounded-lg font-semibold">Next</button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold mb-4">When are you going?</h2>
                <input
                  type="date"
                  className="w-full px-4 py-3 border rounded-lg"
                  value={tripData.dates}
                  onChange={(e) => setTripData({...tripData, dates: e.target.value})}
                />
                <select
                  className="w-full px-4 py-3 border rounded-lg"
                  value={tripData.guests}
                  onChange={(e) => setTripData({...tripData, guests: e.target.value})}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4+ Guests</option>
                </select>
                <button onClick={() => setStep(3)} className="w-full bg-[var(--primary-color)] text-white py-3 rounded-lg font-semibold">Next</button>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold mb-4">What activities interest you?</h2>
                <div className="grid grid-cols-2 gap-4">
                  {activities.map(activity => (
                    <button
                      key={activity}
                      onClick={() => {
                        const newActivities = tripData.activities.includes(activity)
                          ? tripData.activities.filter(a => a !== activity)
                          : [...tripData.activities, activity];
                        setTripData({...tripData, activities: newActivities});
                      }}
                      className={`py-3 px-4 rounded-lg border-2 ${
                        tripData.activities.includes(activity)
                          ? 'border-[var(--primary-color)] bg-[var(--primary-color)] text-white'
                          : 'border-gray-300'
                      }`}
                    >
                      {activity}
                    </button>
                  ))}
                </div>
                <button onClick={() => window.location.href = 'explore.html'} className="w-full bg-[var(--primary-color)] text-white py-3 rounded-lg font-semibold">Find Campsites</button>
              </div>
            )}
          </div>
        </div>
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('PlanTripPage error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<PlanTripPage />);