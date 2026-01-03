import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Plus } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();

    return (
        <div className="max-w-6xl mx-auto py-12 px-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex flex-col lg:flex-row gap-12">
                {/* Left Column: Profile Info */}
                <div className="lg:w-1/3 space-y-8">
                    <div className="glass-card rounded-[2.5rem] p-10 text-center relative overflow-hidden bg-gradient-to-br from-white to-primary-50/30">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                        <div className="relative mx-auto h-40 w-40 rounded-full border-4 border-white shadow-2xl overflow-hidden mb-6 bg-surface-100 flex items-center justify-center text-4xl font-black text-slate-300">
                            {user?.profile_image ? <img src={user.profile_image} alt="" className="w-full h-full object-cover" /> : user?.username?.[0].toUpperCase()}
                        </div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">{user?.first_name} {user?.last_name}</h1>
                        <p className="text-primary font-bold text-sm uppercase tracking-widest mt-1">@{user?.username}</p>

                        <div className="mt-8 pt-8 border-t border-slate-100 text-left space-y-4">
                            <div className="flex items-center text-slate-600">
                                <Mail size={18} className="mr-3 text-primary/60" />
                                <span className="text-sm font-medium">{user?.email}</span>
                            </div>
                            <div className="flex items-center text-slate-600">
                                <MapPin size={18} className="mr-3 text-primary/60" />
                                <span className="text-sm font-medium">{user?.city}, {user?.country}</span>
                            </div>
                        </div>

                        <button
                            onClick={() => alert("Profile update feature coming soon! Integrate with backend /users/profile/ endpoint.")}
                            className="btn-secondary w-full mt-10 !py-3 text-sm"
                        >
                            Update Profile
                        </button>
                    </div>

                    <div className="card-premium p-8">
                        <h3 className="text-lg font-black text-slate-900 mb-4">Travel Stats</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-50 rounded-2xl text-center">
                                <p className="text-2xl font-black text-primary">12</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trips</p>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-2xl text-center">
                                <p className="text-2xl font-black text-primary">8</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cities</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Detailed Info & Preferences */}
                <div className="lg:w-2/3 space-y-12">
                    <section>
                        <h2 className="text-2xl font-black text-slate-900 mb-6 tracking-tight italic">Travel Style</h2>
                        <div className="card-premium p-10 bg-white/60 backdrop-blur-sm">
                            <p className="text-slate-500 font-medium leading-relaxed italic">
                                "{user?.additional_info || "Tell us about your dream destinations and travel preferences to get personalized recommendations."}"
                            </p>
                        </div>
                    </section>

                    <section>
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight italic">Upcoming Adventures</h2>
                            <Link to="/trips" className="text-primary font-black text-xs uppercase tracking-[0.2em]">View All</Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <Link to="/trips/new" className="card-premium h-48 bg-primary-50/50 border-dashed border-2 flex flex-col items-center justify-center p-8 text-center group cursor-pointer hover:bg-white transition-all">
                                <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center text-primary mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                    <Plus size={24} />
                                </div>
                                <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">Plan something new</h4>
                            </Link>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Profile;
