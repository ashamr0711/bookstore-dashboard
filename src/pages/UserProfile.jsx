import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    User,
    ShoppingBag,
    ChevronRight,
    LogOut,
    Package,
    Clock,
    Settings,
    Star
} from 'lucide-react';

export default function UserProfile({ setIsLoggedIn }) {
    const navigate = useNavigate();

    // Data for display (In a real app, this would come from an API or Auth context)
    const user = {
        email: "aasha3299@gmail.com",
        name: "Aasha",
        memberSince: "Jan 2026"
    };

    const handleLogout = () => {
        // This triggers the handleLoginState in App.jsx
        // which updates state AND localStorage
        setIsLoggedIn(false);
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-6">
            <div className="max-w-4xl mx-auto">

                {/* 1. Profile Header Card */}
                <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200 overflow-hidden mb-8">
                    <div className="bg-slate-900 p-10 md:p-14 text-white">
                        <div className="flex flex-col md:flex-row items-center gap-8">

                            {/* Avatar */}
                            <div className="relative group">
                                <div className="w-24 h-24 bg-amber-500 rounded-3xl flex items-center justify-center text-3xl font-black shadow-lg">
                                    {user.name.charAt(0)}
                                </div>
                                <div className="absolute -bottom-2 -right-2 bg-white text-slate-900 p-2 rounded-xl shadow-md cursor-pointer hover:scale-110 transition-transform">
                                    <Settings size={14} />
                                </div>
                            </div>

                            {/* User Info */}
                            <div className="text-center md:text-left flex-1">
                                <h1 className="text-3xl font-serif font-bold">{user.name}</h1>
                                <p className="text-slate-400 font-medium tracking-wide mt-1 italic">{user.email}</p>
                                <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-6">
                                    <span className="bg-white/10 px-4 py-2 rounded-full text-[9px] font-bold uppercase tracking-[0.15em] border border-white/10">
                                        Joined {user.memberSince}
                                    </span>
                                    <span className="bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-[9px] font-bold uppercase tracking-[0.15em] border border-amber-500/20 flex items-center gap-2">
                                        <Star size={10} fill="currentColor" /> Premium Member
                                    </span>
                                </div>
                            </div>

                            {/* Logout Action */}
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 bg-red-500/10 hover:bg-red-600 text-red-500 hover:text-white px-6 py-4 rounded-2xl transition-all font-bold text-[10px] uppercase tracking-widest border border-red-500/20"
                            >
                                <LogOut size={16} /> Sign Out
                            </button>
                        </div>
                    </div>

                    {/* 2. Quick Dashboard Stats */}
                    <div className="grid grid-cols-3 border-b border-slate-100">
                        <div className="p-8 text-center border-r border-slate-100">
                            <p className="text-2xl font-black text-slate-900">12</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Collection</p>
                        </div>
                        <div className="p-8 text-center border-r border-slate-100">
                            <p className="text-2xl font-black text-slate-900">02</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Pending</p>
                        </div>
                        <div className="p-8 text-center">
                            <p className="text-2xl font-black text-slate-900">1.2k</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Credits</p>
                        </div>
                    </div>

                    {/* 3. Recent Activity / Orders */}
                    <div className="p-10 md:p-14">
                        <div className="flex items-center justify-between mb-10">
                            <h2 className="text-2xl font-serif font-bold text-slate-900 flex items-center gap-3">
                                <ShoppingBag className="text-amber-600" size={24} />
                                Recent Purchases
                            </h2>
                            <button className="text-[10px] font-black text-amber-600 uppercase tracking-widest hover:underline decoration-2 underline-offset-4">
                                View History
                            </button>
                        </div>

                        <div className="space-y-4">
                            {[
                                { id: "BH-9921", date: "Jan 18, 2026", status: "In Transit", total: 54.20 },
                                { id: "BH-8842", date: "Dec 12, 2025", status: "Delivered", total: 18.99 }
                            ].map((order) => (
                                <div key={order.id} className="group flex flex-wrap items-center justify-between p-6 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-amber-200 hover:bg-white transition-all cursor-pointer">
                                    <div className="flex items-center gap-5">
                                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-amber-600 shadow-sm transition-colors border border-slate-100">
                                            <Package size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900">{order.id}</p>
                                            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-1">
                                                <Clock size={10} /> {order.date}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-8">
                                        <div className="text-right">
                                            <p className="font-black text-slate-900">${order.total.toFixed(2)}</p>
                                            <span className={`text-[9px] font-black uppercase tracking-widest mt-1 inline-block ${
                                                order.status === 'Delivered' ? 'text-emerald-500' : 'text-blue-500'
                                            }`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <ChevronRight size={18} className="text-slate-300 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
} 