import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Users, Map, LayoutGrid, Plus, Settings, FileText } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ users: 1284, trips: 3592, cities: 32 });

    useEffect(() => {
        // In a real app, you would fetch actual stats here
    }, []);

    return (
        <div className="max-w-6xl mx-auto py-12 px-4 space-y-12 pb-32">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Admin Console</h1>
                    <p className="text-slate-500 font-medium">Global platform overview and control</p>
                </div>
                <div className="flex items-center space-x-3">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">System Online</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { label: 'Total Explorers', value: stats.users, icon: Users, color: 'primary' },
                    { label: 'Planned Routes', value: stats.trips, icon: Map, color: 'emerald' },
                    { label: 'Global Destinations', value: stats.cities, icon: LayoutGrid, color: 'indigo' }
                ].map((stat, i) => (
                    <div key={i} className="card-premium p-8 relative overflow-hidden group">
                        <div className={`absolute -right-4 -bottom-4 h-24 w-24 bg-${stat.color === 'primary' ? 'primary' : stat.color}-50 rounded-full group-hover:scale-150 transition-transform duration-700`}></div>
                        <stat.icon className={`text-${stat.color === 'primary' ? 'primary' : stat.color}-500 mb-6 relative z-10`} size={32} />
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 relative z-10">{stat.label}</h4>
                        <p className="text-4xl font-black text-slate-900 relative z-10">{stat.value.toLocaleString()}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="card-premium p-10 bg-white">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-black text-slate-800 italic">User Growth</h3>
                            <select className="bg-slate-50 border-none rounded-xl px-4 py-2 text-xs font-bold text-slate-500 outline-none">
                                <option>Last 30 Days</option>
                            </select>
                        </div>
                        <div className="h-64 flex items-end justify-between gap-2">
                            {[40, 65, 45, 90, 65, 80, 55, 100, 85, 70, 95, 110].map((h, i) => (
                                <div key={i} className="flex-1 bg-primary/10 rounded-t-lg relative group transition-all hover:bg-primary/30" style={{ height: `${h}%` }}>
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                                        {h * 10} Users
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="card-premium p-8 bg-white flex flex-col items-center justify-center">
                            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-8">Platform Activity</h3>
                            <div className="relative h-48 w-48 rounded-full border-[1.5rem] border-slate-50 flex items-center justify-center">
                                <div className="absolute inset-0 rounded-full border-[1.5rem] border-primary border-r-transparent border-b-transparent -rotate-12 transition-transform duration-1000"></div>
                                <div className="text-center">
                                    <p className="text-4xl font-black text-slate-900 leading-none">64%</p>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Growth</p>
                                </div>
                            </div>
                        </div>

                        <div className="card-premium p-8 bg-white">
                            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Regional Metrics</h3>
                            <div className="space-y-4">
                                {[
                                    { label: 'Europe', val: 78, color: 'primary' },
                                    { label: 'Asia', val: 45, color: 'emerald' },
                                    { label: 'Americas', val: 92, color: 'indigo' }
                                ].map((reg, i) => (
                                    <div key={i} className="space-y-1.5">
                                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                            <span className="text-slate-500">{reg.label}</span>
                                            <span className="text-slate-900">{reg.val}%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden">
                                            <div className={`h-full bg-${reg.color}-500 transition-all duration-1000`} style={{ width: `${reg.val}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="card-premium p-8 bg-slate-900 text-white border-none shadow-2xl overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                        <h3 className="text-lg font-black mb-6 relative z-10">Quick Actions</h3>
                        <div className="space-y-3 relative z-10">
                            <button
                                onClick={() => alert("City management modal coming soon. Implement POST /geo/cities/.")}
                                className="w-full text-left p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors flex items-center justify-between group"
                            >
                                <span className="text-sm font-bold">Add New City</span>
                                <Plus size={18} className="text-primary group-hover:rotate-90 transition-transform" />
                            </button>
                            <button
                                onClick={() => alert("Global notifications system coming soon.")}
                                className="w-full text-left p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors flex items-center justify-between"
                            >
                                <span className="text-sm font-bold">Global Notifications</span>
                                <Settings size={18} className="text-slate-500" />
                            </button>
                        </div>
                    </div>

                    <div className="card-premium p-8 bg-white">
                        <h3 className="text-lg font-black text-slate-900 mb-6">Recent Reports</h3>
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center space-x-4">
                                    <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                        <FileText size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-slate-800">January_Audit_v{i}.pdf</p>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">2.4 MB</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
