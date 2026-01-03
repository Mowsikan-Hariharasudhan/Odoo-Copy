import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Search, MapPin, ArrowRight } from 'lucide-react';

const CitySearch = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const initialQuery = queryParams.get('q') || '';

    const [query, setQuery] = useState(initialQuery);
    const [cities, setCities] = useState([]);

    useEffect(() => {
        const fetchCities = async () => {
            try {
                const response = await api.get(`geo/cities/?search=${query}`);
                setCities(response.data);
            } catch (err) {
                console.error("Failed to search cities", err);
            }
        };
        const timeout = setTimeout(fetchCities, 300);
        return () => clearTimeout(timeout);
    }, [query]);

    return (
        <div className="max-w-6xl mx-auto py-12 px-4 space-y-12">
            <div className="text-center space-y-4">
                <h1 className="text-5xl font-black text-slate-800 tracking-tight">Discover the World</h1>
                <p className="text-slate-500 font-medium max-w-lg mx-auto leading-relaxed">Browse through hundreds of cities and thousands of activities to build your perfect trip.</p>
            </div>

            <div className="max-w-3xl mx-auto relative group">
                <div className="absolute inset-0 bg-primary/20 rounded-[2rem] blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
                <div className="relative flex items-center bg-white rounded-[2rem] px-8 py-6 shadow-2xl border border-slate-100">
                    <Search className="text-primary mr-4" size={32} />
                    <input
                        placeholder="Where do you want to go?"
                        className="bg-transparent border-none focus:outline-none w-full text-2xl font-bold text-slate-800 placeholder:text-slate-300"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {cities.length > 0 ? cities.map(city => (
                    <div key={city.id} className="card-premium group overflow-hidden">
                        <div className="h-64 bg-slate-100 relative overflow-hidden">
                            <img src={`https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" alt="" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                            <div className="absolute bottom-6 left-6">
                                <h3 className="text-2xl font-black text-white tracking-tight">{city.name}</h3>
                                <p className="text-primary-300 text-xs font-black uppercase tracking-widest">{city.country}</p>
                            </div>
                            <div className="absolute top-6 right-6 h-10 w-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white">
                                <ArrowRight size={20} />
                            </div>
                        </div>
                        <div className="p-8">
                            <div className="flex items-center space-x-2 text-slate-400 mb-6">
                                <MapPin size={16} />
                                <span className="text-xs font-bold uppercase tracking-widest">Popular Destination</span>
                            </div>
                            <button
                                onClick={() => navigate(`/trips/new?city=${encodeURIComponent(city.name)}`)}
                                className="btn-secondary w-full"
                            >
                                Plan Trip Here
                            </button>
                        </div>
                    </div>
                )) : (
                    <div className="col-span-full py-20 text-center space-y-4">
                        <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-200">
                            <Search size={40} />
                        </div>
                        <p className="text-slate-400 font-bold italic">Start typing to see magic happen...</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CitySearch;
