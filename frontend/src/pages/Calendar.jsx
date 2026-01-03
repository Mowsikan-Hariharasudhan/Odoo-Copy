import { useState } from 'react';
import { Calendar, MapPin, Check } from 'lucide-react';

const CalendarView = () => {
    const [view, setView] = useState('Month');
    return (
        <div className="max-w-6xl mx-auto py-12 px-4 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Trip Schedule</h1>
                    <p className="text-slate-500 font-medium">Visualization of your travel timeline</p>
                </div>
                <div className="flex bg-white p-1.5 rounded-2xl shadow-premium border border-slate-100">
                    {['Month', 'Week', 'Day'].map(v => (
                        <button
                            key={v}
                            onClick={() => setView(v)}
                            className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${view === v ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-500 hover:bg-slate-50'}`}
                        >
                            {v}
                        </button>
                    ))}
                </div>
            </div>

            <div className={`card-premium p-10 bg-white/60 backdrop-blur-md overflow-hidden min-h-[600px] flex flex-col transition-all duration-500 ${view !== 'Month' ? 'opacity-50 grayscale' : ''}`}>
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-black text-slate-800">{view === 'Month' ? 'January 2024' : `Upcoming ${view}`}</h3>
                    {view !== 'Month' && <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] animate-pulse">Coming Soon</span>}
                </div>
                {view === 'Month' && (
                    <>
                        <div className="grid grid-cols-7 gap-4 mb-8">
                            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
                                <div key={day} className="text-center text-[10px] font-black text-slate-400 tracking-[0.2em]">{day}</div>
                            ))}
                        </div>

                        <div className="grid grid-cols-7 gap-4 flex-1">
                            {[...Array(35)].map((_, i) => (
                                <div key={i} className={`aspect-square rounded-2xl border ${i === 15 ? 'bg-primary-50 border-primary/40 shadow-inner' : 'bg-white/40 border-slate-100 hover:border-primary/20 transition-colors'} p-4 relative group cursor-pointer`}>
                                    <span className={`text-sm font-black ${i === 15 ? 'text-primary' : 'text-slate-300 group-hover:text-slate-500 transition-colors'}`}>{i + 1}</span>
                                    {i === 15 && (
                                        <div className="absolute inset-x-2 bottom-2 bg-primary text-white text-[8px] font-black p-1.5 rounded-lg shadow-lg animate-float truncate">
                                            SUMMER IN PARIS
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="card-premium p-6 flex flex-col items-center border-emerald-100 bg-emerald-50/20">
                    <Calendar size={24} className="text-emerald-500 mb-4" />
                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">4 Active Trips</h4>
                </div>
                <div className="card-premium p-6 flex flex-col items-center border-primary-100 bg-primary-50/20">
                    <MapPin size={24} className="text-primary-500 mb-4" />
                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">12 Planned Stops</h4>
                </div>
                <div className="card-premium p-6 flex flex-col items-center border-indigo-100 bg-indigo-50/20">
                    <Check size={24} className="text-indigo-500 mb-4" />
                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">140 Activities</h4>
                </div>
            </div>
        </div>
    );
};

export default CalendarView;
