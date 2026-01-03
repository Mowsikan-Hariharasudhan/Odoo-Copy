import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { MapPin, Calendar, Check, Plus } from 'lucide-react';

const TripListing = () => {
    const [trips, setTrips] = useState([]);
    const [activeTab, setActiveTab] = useState('ongoing');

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

    const filterTrips = (status) => {
        const now = new Date();
        return trips.filter(trip => {
            const start = new Date(trip.start_date);
            const end = new Date(trip.end_date);
            if (status === 'ongoing') return start <= now && end >= now;
            if (status === 'upcoming') return start > now;
            if (status === 'completed') return end < now;
            return true;
        });
    };

    const StatusBadge = ({ status }) => {
        const styles = {
            ongoing: 'bg-emerald-100 text-emerald-700',
            upcoming: 'bg-primary-100 text-primary-700',
            completed: 'bg-slate-100 text-slate-700'
        };
        return (
            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${styles[status]}`}>
                {status}
            </span>
        );
    };

    return (
        <div className="max-w-6xl mx-auto py-12 px-4 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">My Adventures</h1>
                    <p className="text-slate-500 font-medium">Manage and relive your travel memories</p>
                </div>
                <div className="flex bg-white p-1.5 rounded-2xl shadow-premium border border-slate-100">
                    {[
                        { id: 'ongoing', label: 'Ongoing', icon: MapPin },
                        { id: 'upcoming', label: 'Upcoming', icon: Calendar },
                        { id: 'completed', label: 'Completed', icon: Check }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === tab.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-500 hover:bg-slate-50'}`}
                        >
                            <tab.icon size={16} className="mr-2" /> {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 gap-8">
                {filterTrips(activeTab).length > 0 ? (
                    filterTrips(activeTab).map(trip => (
                        <div key={trip.id} className="card-premium group overflow-hidden flex flex-col md:flex-row">
                            <div className="md:w-72 h-48 md:h-auto bg-primary-50 relative overflow-hidden flex items-center justify-center shrink-0">
                                <MapPin size={48} className="text-primary-200 group-hover:scale-125 transition-transform duration-500" />
                                {trip.cover_image && <img src={trip.cover_image} className="absolute inset-0 w-full h-full object-cover" alt="" />}
                                <div className="absolute top-4 left-4">
                                    <StatusBadge status={activeTab} />
                                </div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-2xl font-black text-slate-800 tracking-tight group-hover:text-primary transition-colors">{trip.title}</h3>
                                        <p className="text-slate-400 text-sm font-black italic">{new Date(trip.start_date).getFullYear()}</p>
                                    </div>
                                    <p className="text-slate-500 line-clamp-2 mb-6 font-medium leading-relaxed">{trip.description || "No description provided for this adventure."}</p>
                                </div>
                                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                                    <div className="flex items-center space-x-6">
                                        <div className="flex items-center text-slate-400">
                                            <Calendar size={16} className="mr-2 text-primary" />
                                            <span className="text-xs font-bold uppercase tracking-wider">{new Date(trip.start_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} — {new Date(trip.end_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                                        </div>
                                    </div>
                                    <Link to={`/trips/${trip.id}/itinerary`} className="btn-primary !py-2.5 !px-8 text-sm">
                                        Manage Itinerary
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="glass-card rounded-[2.5rem] p-20 text-center border-dashed border-2 border-slate-200 flex flex-col items-center">
                        <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                            <Plus size={32} className="text-slate-300" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-400">No {activeTab} trips found</h3>
                        <p className="text-slate-400 text-sm mt-2 max-w-xs">Time to plan something new! Adventure is calling.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TripListing;
