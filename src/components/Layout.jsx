import React from 'react';
import { ShoppingCart, User, Search, BookOpen, Menu } from 'lucide-react';
import { useStore } from '../context/useStore';
import { Link } from 'react-router-dom';

export default function Layout({ children }) {
    const cart = useStore((state) => state.cart || []);

    return (
        <div className="min-h-screen bg-white font-sans antialiased text-slate-900">
            {/* Promotion Bar */}
            <div className="bg-slate-900 text-white text-[10px] py-2.5 text-center tracking-[0.2em] uppercase font-bold">
                Free Shipping on all orders over $50
            </div>

            {/* Main Navigation */}
            <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                    {/* Logo Section */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-amber-600 p-1.5 rounded-lg group-hover:bg-slate-900 transition-colors">
                            <BookOpen className="text-white" size={24} />
                        </div>
                        <span className="text-2xl font-serif font-bold tracking-tight text-slate-900">
              Book Haven
            </span>
                    </Link>

                    {/* Center Links (Matching image_d64590) */}
                    <div className="hidden lg:flex items-center gap-10 text-[11px] font-bold uppercase tracking-widest text-slate-500">
                        <Link to="/" className="text-slate-900 border-b-2 border-amber-600 pb-1">Home</Link>
                        <Link to="/books" className="hover:text-amber-700 transition">Books</Link>
                        <Link to="/categories" className="hover:text-amber-700 transition">Categories</Link>
                        <Link to="/new" className="hover:text-amber-700 transition">New Releases</Link>
                    </div>

                    {/* Action Icons */}
                    <div className="flex items-center gap-6">
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-full text-sm w-48 focus:w-64 transition-all outline-none focus:ring-2 focus:ring-amber-600/20"
                            />
                        </div>
                        <User size={20} className="text-slate-700 hover:text-amber-700 cursor-pointer" />
                        <div className="relative cursor-pointer group">
                            <ShoppingCart size={22} className="text-slate-700 group-hover:text-amber-700 transition" />
                            {cart.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-amber-700 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-white">
                  {cart.length}
                </span>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            <main>{children}</main>

            {/* Footer (Matching image_d64590 bottom) */}
            <footer className="bg-slate-50 border-t border-gray-200 py-12 mt-20">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-[12px] font-medium text-slate-500 uppercase tracking-widest">
                    <div className="flex gap-8">
                        <Link to="/about" className="hover:text-amber-700">About Us</Link>
                        <Link to="/contact" className="hover:text-amber-700">Contact</Link>
                        <Link to="/privacy" className="hover:text-amber-700">Privacy Policy</Link>
                    </div>
                    <p>© 2026 Book Haven Ecommerce</p>
                </div>
            </footer>
        </div>
    );
}