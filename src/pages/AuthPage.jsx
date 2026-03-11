import React, { useState } from 'react';
import { User, Mail, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function AuthPage({ setIsLoggedIn }) {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();

    // THIS IS THE KEY FUNCTION THAT FIXES THE LOGIN
    const handleAuth = (e) => {
        e.preventDefault();

        // 1. Update the Global State in App.jsx
        setIsLoggedIn(true);

        // 2. Redirect the user to their profile
        navigate('/profile');
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl shadow-slate-200 overflow-hidden">
                <div className="p-10">
                    <div className="flex justify-center mb-8">
                        <div className="bg-amber-100 p-3 rounded-2xl">
                            <User className="text-amber-600" size={32} />
                        </div>
                    </div>

                    <h2 className="text-3xl font-serif font-bold text-center text-slate-900 mb-2">
                        {isLogin ? 'Welcome Back' : 'Join the Haven'}
                    </h2>
                    <p className="text-center text-slate-400 text-sm mb-10 font-medium tracking-tight">
                        {isLogin ? 'Sign in with your email below' : 'Create an account to start your collection'}
                    </p>

                    <form className="space-y-5" onSubmit={handleAuth}>
                        {!isLogin && (
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Full Name</label>
                                <input type="text" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-amber-500/20 transition-all" placeholder="John Doe" required />
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
                            <input type="email" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-amber-500/20 transition-all" placeholder="aasha3299@gmail.com" required />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Password</label>
                            <input type="password" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-amber-500/20 transition-all" placeholder="••••••••" required />
                        </div>

                        <button type="submit" className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-amber-600 transition-all shadow-lg mt-4">
                            {isLogin ? 'Sign In' : 'Create Account'}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-xs font-bold text-slate-400 hover:text-amber-600 transition-colors uppercase tracking-widest"
                        >
                            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                        </button>
                    </div>
                </div>

                <div className="bg-slate-900 p-6 text-center">
                    <Link to="/" className="text-white/50 hover:text-white text-[10px] font-bold uppercase tracking-[0.2em]">
                        ← Back to store
                    </Link>
                </div>
            </div>
        </div>
    );
}