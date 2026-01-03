import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { Calendar, MapPin, Plus, ChevronRight, ArrowRight, ArrowLeft } from 'lucide-react';

const ItineraryBuilder = () => {
    const { id } = useParams();
    const [trip, setTrip] = useState(null);
    const [stops, setStops] = useState([]);
    const [cities, setCities] = useState([]);
    const [showStopModal, setShowStopModal] = useState(false);
    const [newStop, setNewStop] = useState({ city: '', arrival_date: '', departure_date: '', budget_limit: 0 });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [tripRes, stopsRes, citiesRes] = await Promise.all([
                    api.get(`trips/trips/${id}/`),
                    api.get(`trips/stops/?trip=${id}`),
                    api.get('geo/cities/')
                ]);
                setTrip(tripRes.data);
                setStops(stopsRes.data);
                setCities(citiesRes.data);
            } catch (err) {
                console.error("Failed to fetch itinerary data", err);
            }
        };
        fetchData();
    }, [id]);

    const handleAddStop = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('trips/stops/', {
                ...newStop,
                trip: id,
                order: stops.length + 1
            });
            setStops([...stops, res.data]);
            setShowStopModal(false);
            setNewStop({ city: '', arrival_date: '', departure_date: '', budget_limit: 0 });
        } catch (err) {
            console.error("Failed to add stop", err);
        }
    };

    const totalBudget = stops.reduce((sum, stop) => sum + parseFloat(stop.budget_limit || 0), 0);

    if (!trip) return (
        <div className="flex h-screen items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto py-12 px-4 space-y-12 pb-32">
            {/* Trip Header */}
            <div className="glass-card rounded-[2.5rem] p-10 border-white/60 bg-gradient-to-br from-white/80 to-primary-50/50 backdrop-blur-2xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <StatusBadge active={true} />
                        <h1 className="text-5xl font-black text-slate-900 mt-4 mb-2 tracking-tight">{trip.title}</h1>
                        <div className="flex items-center space-x-6 text-slate-500 font-bold">
                            <span className="flex items-center"><Calendar size={18} className="mr-2 text-primary" /> {new Date(trip.start_date).toLocaleDateString()} — {new Date(trip.end_date).toLocaleDateString()}</span>
                            <span className="flex items-center"><MapPin size={18} className="mr-2 text-primary" /> {stops.length} Cities planned</span>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-50 flex flex-col items-end min-w-[200px]">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Total Trip Budget</p>
                        <p className="text-3xl font-black text-primary italic">${totalBudget.toLocaleString()}</p>
                    </div>
                </div>
            </div>

            {/* Itinerary Sections */}
            <div className="space-y-10">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight italic">Relational Itinerary</h2>
                    <button
                        onClick={() => setShowStopModal(true)}
                        className="btn-primary flex items-center shadow-lg shadow-primary/20"
                    >
                        <Plus size={20} className="mr-2" /> Add Next Destination
                    </button>
                </div>

                <div className="space-y-8 relative">
                    {/* Vertical Line Connector */}
                    <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-gradient-to-b from-primary/30 via-primary/5 to-transparent hidden md:block"></div>

                    {stops.length > 0 ? (
                        stops.sort((a, b) => a.order - b.order).map((stop, index) => (
                            <div key={stop.id} className="relative pl-0 md:pl-20 animate-in fade-in slide-in-from-left-8 duration-500" style={{ animationDelay: `${index * 150}ms` }}>
                                {/* Circle Marker */}
                                <div className="absolute left-6 top-8 h-4 w-4 rounded-full bg-primary border-4 border-white shadow-lg hidden md:block z-10"></div>

                                <div className="card-premium p-8 group hover:scale-[1.01]">
                                    <div className="flex flex-col md:flex-row justify-between gap-8">
                                        <div className="space-y-4 flex-1">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-3">
                                                    <span className="px-3 py-1 bg-primary text-white text-[10px] font-black rounded-lg">Section {index + 1}</span>
                                                    <h3 className="text-2xl font-black text-slate-800 tracking-tight">{cities.find(c => c.id === stop.city)?.name || 'New Destination'}</h3>
                                                </div>
                                                <p className="text-primary font-black italic">${parseFloat(stop.budget_limit).toLocaleString()}</p>
                                            </div>

                                            <p className="text-slate-500 font-medium leading-relaxed">
                                                Explore the vibrant culture and historic landmarks of this beautiful city. Activities planned for this section will be tracked against your budget.
                                            </p>

                                            <div className="flex flex-wrap gap-4 pt-4">
                                                <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                                                    <ArrowRight size={14} className="mr-2 text-primary" /> {new Date(stop.arrival_date).toLocaleDateString()}
                                                </div>
                                                <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                                                    <ArrowLeft size={14} className="mr-2 text-emerald-500 rotate-45" /> {new Date(stop.departure_date).toLocaleDateString()}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="md:w-64 space-y-4 border-l border-slate-100 md:pl-8">
                                            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Planned Activities</h4>
                                            <div className="space-y-2">
                                                <div className="p-3 bg-surface-50 rounded-xl border border-slate-100 flex items-center justify-between group/act cursor-pointer hover:bg-white hover:border-primary/20 transition-all">
                                                    <span className="text-xs font-bold text-slate-600">Sightseeing Tour</span>
                                                    <ChevronRight size={14} className="text-slate-300 group-hover/act:text-primary transition-colors" />
                                                </div>
                                                <button
                                                    onClick={() => alert("Activity creation feature coming soon! Implement POST /trips/activities/.")}
                                                    className="w-full p-2 border-2 border-dashed border-slate-200 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest hover:border-primary/40 hover:text-primary transition-all"
                                                >
                                                    + Add Activity
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-20 bg-slate-50/50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                            <MapPin size={48} className="mx-auto text-slate-300 mb-4" />
                            <h3 className="text-xl font-bold text-slate-500">Your itinerary is empty</h3>
                            <p className="text-slate-400 text-sm mt-1">Start by adding your first travel destination!</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Add Stop Modal */}
            {showStopModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowStopModal(false)}></div>
                    <div className="relative glass-card w-full max-w-lg rounded-[2.5rem] p-10 animate-in zoom-in-95 duration-300 overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                        <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight italic">New Destination</h2>
                        <form onSubmit={handleAddStop} className="space-y-6">
                            <div className="space-y-1">
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Select City</label>
                                <select
                                    className="input-field appearance-none"
                                    value={newStop.city}
                                    onChange={(e) => setNewStop({ ...newStop, city: e.target.value })}
                                    required
                                >
                                    <option value="">Choose a destination...</option>
                                    {cities.map(city => <option key={city.id} value={city.id}>{city.name}, {city.country}</option>)}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Arrival</label>
                                    <input type="date" className="input-field" value={newStop.arrival_date} onChange={(e) => setNewStop({ ...newStop, arrival_date: e.target.value })} required />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Departure</label>
                                    <input type="date" className="input-field" value={newStop.departure_date} onChange={(e) => setNewStop({ ...newStop, departure_date: e.target.value })} required />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Budget Limit ($)</label>
                                <input type="number" placeholder="500" className="input-field" value={newStop.budget_limit} onChange={(e) => setNewStop({ ...newStop, budget_limit: e.target.value })} />
                            </div>
                            <div className="flex space-x-4 pt-4">
                                <button type="button" onClick={() => setShowStopModal(false)} className="btn-secondary flex-1">Cancel</button>
                                <button type="submit" className="btn-primary flex-1">Confirm Stop</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

const StatusBadge = ({ active }) => (
    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] ${active ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
        {active ? 'Drafting Itinerary' : 'Archived'}
    </span>
);

export default ItineraryBuilder;
