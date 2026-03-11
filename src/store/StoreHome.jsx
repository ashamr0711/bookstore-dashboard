import React from 'react';
import { ShoppingCart, Search, User, Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../context/useStore';

export default function StoreHome() {
    const addToCart = useStore((state) => state.addToCart);

    return (
        <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans antialiased">
            {/* 1. TOP NAV - Perfectly Spaced */}
            <nav className="bg-white border-b border-gray-100 px-8 py-5 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-12">
                        <h1 className="text-2xl font-serif font-bold tracking-tight">Book Haven</h1>
                        <div className="hidden lg:flex gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">
                            <a href="#" className="text-black border-b border-amber-600 pb-1">Home</a>
                            <a href="#" className="hover:text-black transition">Books</a>
                            <a href="#" className="hover:text-black transition">Categories</a>
                            <a href="#" className="hover:text-black transition">New Releases</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-6 text-gray-700">
                        <div className="relative bg-gray-50 rounded-full px-4 py-2 border border-gray-100 hidden md:flex items-center">
                            <input type="text" placeholder="Search" className="bg-transparent text-sm outline-none w-40" />
                            <Search size={16} className="text-gray-400" />
                        </div>
                        <User size={20} className="cursor-pointer" />
                        <Heart size={20} className="cursor-pointer" />
                        <div className="relative cursor-pointer">
                            <ShoppingCart size={20} />
                            <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
                        </div>
                    </div>
                </div>
            </nav>

            {/* 2. HERO SECTION - Clean & Airy */}
            <section className="px-8 py-12">
                <div className="max-w-7xl mx-auto bg-[#F4F1EA] rounded-2xl overflow-hidden flex flex-col md:flex-row items-center">
                    <div className="p-12 md:p-24 md:w-1/2 space-y-8">
                        <h2 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
                            Discover Your Next <br /> <span className="italic font-normal">Great Read.</span>
                        </h2>
                        <button className="bg-[#E6B352] text-white px-8 py-4 rounded-md font-bold text-xs uppercase tracking-widest hover:bg-black transition-all">
                            Shop Now
                        </button>
                    </div>
                    <div className="md:w-1/2 h-[400px] md:h-[600px]">
                        <img
                            src="https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1000"
                            className="w-full h-full object-cover"
                            alt="Books"
                        />
                    </div>
                </div>
            </section>

            {/* 3. PRODUCT GRID - Accurate to image_d64590 */}
            <section className="max-w-7xl mx-auto px-8 py-16">
                <h3 className="text-2xl font-serif font-bold mb-12">New Releases</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="aspect-[2/3] bg-white rounded-sm shadow-sm overflow-hidden mb-4 border border-gray-50 group-hover:shadow-xl transition-all duration-500">
                                <img
                                    src={`https://images.unsplash.com/photo-1543004218-2c1402ed78f7?q=80&w=400`}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    alt="Book"
                                />
                            </div>
                            <h4 className="font-bold text-sm mb-1 group-hover:text-amber-600">The Midnight Library</h4>
                            <p className="text-gray-400 text-xs italic">Matt Haig</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}