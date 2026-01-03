import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Share2 } from 'lucide-react';

const Community = () => {
    const navigate = useNavigate();
    const [trips] = useState([
        { id: 1, title: 'Summer in Tuscany', author: 'Elena R.', likes: 124, img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=400&q=80' },
        { id: 2, title: 'Tokyo Neon Nights', author: 'Kenji S.', likes: 89, img: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=400&q=80' },
        { id: 3, title: 'Icelandic Roadtrip', author: 'Magnus O.', likes: 256, img: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=400&q=80' }
    ]);
    const [liked, setLiked] = useState([]);

    const toggleLike = (id) => {
        setLiked(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    return (
        <div className="max-w-6xl mx-auto py-12 px-4 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Traveler Feed</h1>
                    <p className="text-slate-500 font-medium">Get inspired by itineraries from our global community</p>
                </div>
                <div className="flex -space-x-3">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-slate-200 shadow-sm flex items-center justify-center text-[10px] font-bold text-slate-500 overflow-hidden">
                            <img src={`https://i.pravatar.cc/100?u=${i}`} alt="" />
                        </div>
                    ))}
                    <div className="h-10 w-10 rounded-full border-2 border-white bg-primary flex items-center justify-center text-[10px] font-black text-white shadow-sm z-10">+2k</div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {trips.map(trip => (
                    <div key={trip.id} className="card-premium group overflow-hidden">
                        <div className="h-64 relative overflow-hidden">
                            <img src={trip.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={trip.title} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                            <div className="absolute bottom-6 left-6 flex items-center space-x-3">
                                <div className="h-8 w-8 rounded-full border-2 border-white/40 overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?u=${trip.id}`} alt="" />
                                </div>
                                <span className="text-white text-xs font-black tracking-widest uppercase">{trip.author}</span>
                            </div>
                        </div>
                        <div className="p-8">
                            <h3 className="text-xl font-black text-slate-800 mb-6 group-hover:text-primary transition-colors">{trip.title}</h3>
                            <div className="flex items-center justify-between">
                                <button
                                    onClick={() => toggleLike(trip.id)}
                                    className={`flex items-center space-x-2 font-black text-xs transition-colors ${liked.includes(trip.id) ? 'text-red-500' : 'text-slate-400 hover:text-red-500'}`}
                                >
                                    <Heart size={16} fill={liked.includes(trip.id) ? "currentColor" : "none"} />
                                    <span>{liked.includes(trip.id) ? trip.likes + 1 : trip.likes} LIKES</span>
                                </button>
                                <button
                                    onClick={() => navigate(`/trips/new?city=${encodeURIComponent(trip.title.replace('Summer in ', '').replace(' Neon Nights', '').replace(' Icelandic Roadtrip', ''))}`)}
                                    className="flex items-center space-x-2 text-primary font-black text-xs uppercase tracking-widest bg-primary-50 px-4 py-2 rounded-xl border border-primary/10 hover:bg-primary hover:text-white transition-all"
                                >
                                    <Share2 size={16} />
                                    <span>Clone</span>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Community;
