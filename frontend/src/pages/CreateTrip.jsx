import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../api/axios';
import { Calendar, MapPin } from 'lucide-react';

const CreateTrip = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialTitle = queryParams.get('city') ? `My Trip to ${queryParams.get('city')}` : '';

    const [title, setTitle] = useState(initialTitle);
    const [description, setDescription] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('trips/trips/', {
                title,
                description,
                start_date: startDate,
                end_date: endDate,
                is_public: false
            });
            navigate(`/trips/${response.data.id}/itinerary`);
        } catch (err) {
            console.error("Failed to create trip", err);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="mb-12">
                <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Create New Adventure</h1>
                <p className="text-slate-500 font-medium">Define the core details of your next journey</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                    <form onSubmit={handleSubmit} className="glass-card rounded-[2.5rem] p-10 space-y-8 bg-white/60">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Trip Title</label>
                            <input
                                placeholder="e.g. Summer in Santorini"
                                className="input-field text-lg font-bold"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1 italic flex items-center">
                                    <Calendar size={16} className="mr-2 text-primary" /> Start Date
                                </label>
                                <input
                                    type="date"
                                    className="input-field"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1 italic flex items-center">
                                    <Calendar size={16} className="mr-2 text-primary" /> End Date
                                </label>
                                <input
                                    type="date"
                                    className="input-field"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 ml-1">Description</label>
                            <textarea
                                placeholder="Tell us about the vibes of this trip..."
                                className="input-field min-h-[150px] resize-none"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            ></textarea>
                        </div>

                        <button type="submit" className="btn-primary w-full py-4 text-lg shadow-xl shadow-primary/20">
                            Build My Itinerary
                        </button>
                    </form>
                </div>

                <div className="space-y-8">
                    <div className="card-premium p-8 bg-gradient-to-br from-primary-500 to-indigo-600 text-white">
                        <div className="h-12 w-12 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                            <MapPin size={24} />
                        </div>
                        <h3 className="text-xl font-black mb-2">Planning Tip</h3>
                        <p className="text-primary-50/80 text-sm leading-relaxed">
                            Start with a catchy title and rough dates. You can always adjust the specific cities and activities later in the builder!
                        </p>
                    </div>

                    <div className="card-premium p-8">
                        <h3 className="text-lg font-black text-slate-900 mb-4">Why GlobeTrotter?</h3>
                        <ul className="space-y-4">
                            {[
                                'Relational itinerary management',
                                'Budget tracking per section',
                                'Day-wise activity planning',
                                'Instant sharing with tokens'
                            ].map((item, i) => (
                                <li key={i} className="flex items-start text-sm font-medium text-slate-600">
                                    <div className="h-5 w-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mr-3 mt-0.5">✓</div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <section className="mt-20">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight italic">Suggested Destinations</h2>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trending for your season</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {[
                        { name: 'Swiss Alps', img: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=200&q=80' },
                        { name: 'Kyoto', img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=200&q=80' },
                        { name: 'Amalfi Coast', img: 'https://images.unsplash.com/photo-1633321088355-d0f81134ca3b?auto=format&fit=crop&w=200&q=80' },
                        { name: 'Iceland', img: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=200&q=80' },
                        { name: 'Chefchaouen', img: 'https://images.unsplash.com/photo-1548661762-43ce9c5b2484?auto=format&fit=crop&w=200&q=80' },
                        { name: 'Santorini', img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5fe?auto=format&fit=crop&w=200&q=80' }
                    ].map((place, i) => (
                        <div
                            key={i}
                            onClick={() => setTitle(`My Trip to ${place.name}`)}
                            className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
                        >
                            <img src={place.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity"></div>
                            <div className="absolute bottom-4 inset-x-4">
                                <p className="text-[10px] font-black text-white uppercase tracking-widest leading-tight">{place.name}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default CreateTrip;
