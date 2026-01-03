import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Plus } from 'lucide-react';
import api from '../api/axios';

const Dashboard = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeRegion, setActiveRegion] = useState('Europe');
    const [trips, setTrips] = useState([]);
    const [suggestions] = useState([
        { id: 1, name: 'Paris, France', cost: '$$$', rating: 4.8, region: 'Europe', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80' },
        { id: 2, name: 'Tokyo, Japan', cost: '$$$$', rating: 4.9, region: 'Asia', img: 'https://plus.unsplash.com/premium_photo-1661964177687-57387c2cbd14?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { id: 3, name: 'Bali, Indonesia', cost: '$$', rating: 4.7, region: 'Asia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80' },
        { id: 4, name: 'Rome, Italy', cost: '$$$', rating: 4.8, region: 'Europe', img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=400&q=80' },
        { id: 5, name: 'New York, USA', cost: '$$$$', rating: 4.6, region: 'Americas', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=400&q=80' },
        { id: 6, name: 'Cusco, Peru', cost: '$$', rating: 4.9, region: 'Americas', img: 'https://images.unsplash.com/photo-1587595431973-160d0d94adb1?auto=format&fit=crop&w=400&q=80' }
    ]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
        }
    };

    useEffect(() => {
        const fetchTrips = async () => {
            try {
                const response = await api.get('trips/trips/');
                setTrips(response.data);
            } catch (err) {
                console.error("Failed to fetch trips", err);
            }
        };
        fetchTrips();
    }, []);

    return (
        <div className="space-y-16 pb-20">
            {/* Hero Section */}
            <div className="relative h-[450px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl group">
                <img
                    src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt="Hero"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight drop-shadow-2xl">
                        Your Next Chapter <br /><span className="text-primary-400">Starts Here</span>
                    </h1>
                    <form onSubmit={handleSearch} className="w-full max-w-2xl relative group/search">
                        <div className="absolute inset-0 bg-white/10 backdrop-blur-md rounded-2xl -m-1 opacity-0 group-focus-within/search:opacity-100 transition-opacity duration-300"></div>
                        <div className="relative flex items-center bg-white rounded-2xl px-6 py-5 shadow-2xl">
                            <Search className="text-primary mr-4" size={28} />
                            <input
                                placeholder="Search cities, activities, or countries..."
                                className="bg-transparent border-none focus:outline-none w-full text-xl font-medium text-slate-800 placeholder:text-slate-400"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button type="submit" className="bg-primary text-white p-3 rounded-xl ml-2 shadow-lg hover:bg-primary-600 transition-colors">
                                <Search size={24} />
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Suggestions Section */}
            <section>
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Top Discoveries</h2>
                        <p className="text-slate-500 font-medium">Handpicked destinations for your style</p>
                    </div>
                    <div className="flex bg-white p-1.5 rounded-2xl shadow-premium border border-slate-100">
                        {['Europe', 'Asia', 'Americas'].map((region) => (
                            <button
                                key={region}
                                onClick={() => setActiveRegion(region)}
                                className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${activeRegion === region ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-500 hover:bg-slate-50'}`}
                            >
                                {region}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {suggestions.filter(s => s.region === activeRegion).map((city) => (
                        <Link to={`/search?q=${encodeURIComponent(city.name)}`} key={city.id} className="card-premium group overflow-hidden cursor-pointer">
                            <div className="h-56 relative overflow-hidden">
                                <img src={city.img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={city.name} />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-primary flex items-center shadow-lg">
                                    ★ {city.rating}
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="font-extrabold text-xl mb-1 text-slate-800 group-hover:text-primary transition-colors">{city.name}</h3>
                                <div className="flex items-center justify-between">
                                    <p className="text-primary-600 font-black text-sm">{city.cost}</p>
                                    <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Explore</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Previous Trips Section */}
            <section className="relative">
                <div className="absolute left-0 top-0 w-24 h-24 bg-primary/5 rounded-full blur-3xl -z-10"></div>
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Recent Adventures</h2>
                        <p className="text-slate-500 font-medium">Pickup where you left off</p>
                    </div>
                    <Link to="/trips/new" className="btn-primary flex items-center">
                        <Plus size={20} className="mr-2" /> Plan New Trip
                    </Link>
                </div>
                {trips.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {trips.map(trip => (
                            <div key={trip.id} className="card-premium group overflow-hidden">
                                <div className="h-48 bg-primary-100 relative overflow-hidden flex items-center justify-center">
                                    <MapPin size={40} className="text-primary-300 transform group-hover:scale-125 transition-transform duration-500" />
                                    {trip.cover_image && <img src={trip.cover_image} className="absolute inset-0 w-full h-full object-cover" alt="" />}
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-black mb-2 text-slate-800 tracking-tight group-hover:text-primary transition-colors">{trip.title}</h3>
                                    <p className="text-slate-400 text-sm font-bold flex items-center mb-6 uppercase tracking-wider">
                                        {new Date(trip.start_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} — {new Date(trip.end_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                    </p>
                                    <Link to={`/trips/${trip.id}/itinerary`} className="btn-secondary w-full inline-block text-center !py-3">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="glass-card rounded-[2.5rem] p-20 text-center border-dashed border-2 border-slate-200">
                        <div className="h-24 w-24 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <MapPin size={48} className="text-primary" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 mb-2">No trips planned yet</h3>
                        <p className="text-slate-500 mb-8 max-w-sm mx-auto">The world is a big place. Start planning your first adventure now!</p>
                        <Link to="/trips/new" className="btn-primary px-10">
                            Create Your First Trip
                        </Link>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Dashboard;
