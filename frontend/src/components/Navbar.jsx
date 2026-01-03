import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, User, LogOut, Map, Calendar, Users } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="sticky top-0 z-50 glass-card !rounded-none border-x-0 border-t-0 bg-white/80 backdrop-blur-lg">
            <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-2 group">
                    <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white font-black italic transform transition-transform group-hover:rotate-6">GT</div>
                    <span className="text-2xl font-black text-slate-800 tracking-tighter">GlobeTrotter</span>
                </Link>

                <div className="hidden md:flex items-center space-x-1">
                    <Link to="/dashboard" className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:text-primary hover:bg-primary-50 transition-all">Home</Link>
                    <Link to="/trips" className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:text-primary hover:bg-primary-50 transition-all">My Trips</Link>
                    <Link to="/search" className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:text-primary hover:bg-primary-50 transition-all">Explore</Link>
                    <Link to="/community" className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:text-primary hover:bg-primary-50 transition-all">Community</Link>
                    <Link to="/calendar" className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:text-primary hover:bg-primary-50 transition-all">Calendar</Link>
                </div>

                <div className="flex items-center space-x-4 pl-4 border-l border-slate-100">
                    <div className="flex items-center space-x-3 pr-2">
                        <div className="text-right hidden sm:block">
                            <p className="text-xs font-bold text-slate-900 leading-none">{user?.first_name || user?.username}</p>
                            <p className="text-[10px] text-slate-400 font-medium">Explorer</p>
                        </div>
                        <Link to="/profile" className="h-10 w-10 rounded-full bg-surface-200 border-2 border-white shadow-premium overflow-hidden flex items-center justify-center text-slate-500 font-bold">
                            {user?.profile_image ? <img src={user.profile_image} alt="" className="w-full h-full object-cover" /> : user?.username?.[0].toUpperCase()}
                        </Link>
                    </div>
                    <button
                        onClick={logout}
                        className="h-10 w-10 flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
                        title="Logout"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
