import React, { useState } from 'react';
import { ShoppingCart, Search, User, Heart, ArrowRight, BookOpen, Star, Menu, Settings, ChevronRight, LogOut } from 'lucide-react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';

// Import your existing Admin Component
import AdminDashboard from "./pages/admin/Dashboard";
import AuthPage from './pages/AuthPage';
import UserProfile from './pages/UserProfile';

// --- DUMMY DATA ---
const BOOKS = [
    { id: 1, title: "The Midnight Library", author: "Matt Haig", price: 18.99, tag: "Best Seller", img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=400", rating: 4.8 },
    { id: 2, title: "Project Hail Mary", author: "Andy Weir", price: 24.50, tag: "Fiction", img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=400", rating: 4.9 },
    { id: 3, title: "Atomic Habits", author: "James Clear", price: 21.00, tag: "Bestseller", img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=400", rating: 5.0 },
    { id: 5, title: "The Alchemist", author: "Paulo Coelho", price: 14.99, tag: "Classic", img: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=400", rating: 4.6 }
];

const CATEGORIES = [
    { name: 'Fiction', count: 124, icon: <BookOpen /> },
    { name: 'Sci-Fi', count: 86, icon: <Star /> },
    { name: 'Fantasy', count: 92, icon: <Heart /> },
    { name: 'Romance', count: 45, icon: <Menu /> },
    { name: 'Mystery', count: 67, icon: <Search /> }
];

// --- SHOP COMPONENTS ---

const BooksPage = ({ addToCart, cartCount, isLoggedIn, setIsLoggedIn }) => (
    <div className="min-h-screen bg-white">
        <Navbar cartCount={cartCount} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="mb-12">
                <h1 className="text-4xl font-serif font-bold text-slate-900">Explore All Books</h1>
                <p className="text-slate-500 mt-2">Find your next favorite story from our curated collection.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
                {BOOKS.map(book => <BookCard key={book.id} book={book} onAdd={addToCart} />)}
            </div>
        </div>
    </div>
);

const CategoriesPage = ({ cartCount, isLoggedIn, setIsLoggedIn }) => (
    <div className="min-h-screen bg-slate-50">
        <Navbar cartCount={cartCount} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        <div className="max-w-7xl mx-auto px-6 py-16">
            <h1 className="text-4xl font-serif font-bold text-slate-900 mb-12">Browse by Category</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {CATEGORIES.map((cat, idx) => (
                    <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 flex items-center justify-between hover:shadow-xl transition-all group cursor-pointer">
                        <div className="flex items-center gap-6">
                            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
                                {cat.icon}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-900">{cat.name}</h3>
                                <p className="text-sm text-slate-400 font-medium">{cat.count} Books Available</p>
                            </div>
                        </div>
                        <ChevronRight className="text-slate-300 group-hover:text-amber-600 transition-colors" />
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const Navbar = ({ cartCount, isLoggedIn, setIsLoggedIn }) => {
    const [showMenu, setShowMenu] = useState(false);
    const navigate = useNavigate();

    return (
        <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-12">
                    <Link to="/" className="flex items-center gap-2">
                        <BookOpen className="text-amber-600" size={28} />
                        <span className="text-2xl font-serif font-bold tracking-tight">Book Haven</span>
                    </Link>
                    <div className="hidden lg:flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                        <Link to="/" className="hover:text-amber-700 transition">Home</Link>
                        <Link to="/books" className="hover:text-amber-700 transition">Books</Link>
                        <Link to="/categories" className="hover:text-amber-700 transition">Categories</Link>
                        <Link to="/admin" className="hover:text-amber-700 transition">Admin Panel</Link>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="relative hidden md:flex items-center bg-slate-50 border border-slate-100 rounded-full px-4 py-2">
                        <input type="text" placeholder="Search..." className="bg-transparent text-sm outline-none w-40 focus:w-60 transition-all" />
                        <Search size={16} className="text-slate-400" />
                    </div>

                    {/* ACCOUNT DROPDOWN SECTION */}
                    <div className="relative">
                        <div
                            onClick={() => isLoggedIn ? setShowMenu(!showMenu) : navigate('/auth')}
                            className="text-slate-700 cursor-pointer hover:text-amber-700 transition-colors"
                        >
                            <User size={20} />
                        </div>

                        {isLoggedIn && showMenu && (
                            <div className="absolute right-0 mt-4 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 p-6 overflow-hidden">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 bg-amber-600 rounded-sm flex items-center justify-center text-[8px] text-white font-bold">H</div>
                                        <span className="text-slate-500 font-bold text-xs uppercase tracking-tighter">Haven Account</span>
                                    </div>
                                    <button
                                        onClick={() => { setIsLoggedIn(false); setShowMenu(false); navigate('/'); }}
                                        className="text-blue-600 hover:underline text-sm font-medium"
                                    >
                                        Sign out
                                    </button>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200">
                                        <User size={28} className="text-slate-400" />
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <span className="font-bold text-slate-800 truncate text-sm italic">aasha3299@gmail.com</span>
                                        <Link
                                            to="/profile"
                                            onClick={() => setShowMenu(false)}
                                            className="text-blue-600 hover:underline text-xs mt-1 font-medium"
                                        >
                                            Manage account
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="relative cursor-pointer group">
                        <ShoppingCart size={22} className="text-slate-700 group-hover:text-amber-700" />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-white">
                                {cartCount}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

const Hero = () => (
    <section className="max-w-7xl mx-auto px-6 pt-10 pb-16">
        <div className="relative h-[500px] md:h-[600px] rounded-[3rem] overflow-hidden group shadow-2xl shadow-slate-200">
            <img
                src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                alt="Library"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent flex flex-col justify-center px-12 md:px-24 space-y-8">
                <div className="space-y-4">
                    <p className="text-amber-400 font-bold tracking-[0.3em] uppercase text-[10px]">Curated for you</p>
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-[1.1]">
                        Discover Your Next <br />
                        <span className="italic font-normal">Great Read.</span>
                    </h1>
                </div>
                <Link to="/books" className="bg-amber-600 text-white px-10 py-4 rounded-xl hover:bg-white hover:text-slate-900 transition-all w-fit font-bold uppercase tracking-widest text-xs shadow-xl">
                    Shop Now
                </Link>
            </div>
        </div>
    </section>
);

const BookCard = ({ book, onAdd }) => (
    <div className="group flex flex-col">
        <div className="relative aspect-[3/4.5] rounded-2xl overflow-hidden mb-6 shadow-sm border border-slate-100 group-hover:shadow-2xl transition-all duration-500">
            <img src={book.img} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt={book.title} />
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-md text-[9px] font-black uppercase tracking-widest text-amber-800 shadow-sm">
                {book.tag}
            </div>
            <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                    onClick={() => onAdd(book)}
                    className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold text-xs uppercase tracking-tight hover:bg-amber-600 hover:text-white transition-colors shadow-xl"
                >
                    Quick Add
                </button>
            </div>
        </div>
        <div className="px-1">
            <h3 className="font-bold text-slate-900 leading-tight group-hover:text-amber-700 transition-colors cursor-pointer">{book.title}</h3>
            <p className="text-xs text-slate-400 mt-1 italic font-medium">{book.author}</p>
            <div className="mt-3 flex items-center justify-between">
                <span className="text-lg font-black text-slate-900">${book.price}</span>
                <div className="flex text-amber-400">
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" className="text-slate-200" />
                </div>
            </div>
        </div>
    </div>
);

const StoreFront = ({ cart, isLoggedIn, setIsLoggedIn }) => (
    <div className="min-h-screen">
        <div className="bg-slate-900 text-white text-[10px] py-2.5 text-center tracking-[0.2em] uppercase font-bold">
            Free Shipping on all orders over $50
        </div>

        <Navbar cartCount={cart.length} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

        <main>
            <Hero />
            <section className="max-w-7xl mx-auto px-6 py-24 text-center">
                <div className="max-w-3xl mx-auto space-y-6">
                    <h2 className="text-4xl font-serif font-bold text-slate-900">Your Boutique Bookstore</h2>
                    <p className="text-slate-500 leading-relaxed">
                        We believe in the power of stories. Our collection is hand-picked to ensure every book you find at Book Haven is a masterpiece waiting to be discovered.
                    </p>
                    <div className="flex justify-center gap-4 pt-6">
                        <Link to="/books" className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-amber-600 transition-colors">Browse Catalog</Link>
                        <Link to="/categories" className="px-8 py-3 border border-slate-200 text-slate-900 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-50 transition-colors">Categories</Link>
                    </div>
                </div>
            </section>
        </main>

        <footer className="bg-slate-50 border-t border-slate-200 py-16">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2 opacity-50">
                    <BookOpen size={20} />
                    <span className="font-serif font-bold">Book Haven</span>
                </div>
                <div className="flex gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    <a href="#" className="hover:text-amber-700 transition">About Us</a>
                    <a href="#" className="hover:text-amber-700 transition">Contact</a>
                    <a href="#" className="hover:text-amber-700 transition">Privacy Policy</a>
                    <a href="#" className="hover:text-amber-700 transition">Shipping</a>
                </div>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">© 2026 Boutique Books Inc.</p>
            </div>
        </footer>
    </div>
);

// --- MAIN ROUTER ---
export default function App() {
    const [cart, setCart] = useState([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const addToCart = (book) => setCart([...cart, book]);

    return (
        <Router>
            <Routes>
                <Route path="/" element={<StoreFront cart={cart} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />} />
                <Route path="/books" element={<BooksPage addToCart={addToCart} cartCount={cart.length} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />} />
                <Route path="/categories" element={<CategoriesPage cartCount={cart.length} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />} />
                <Route path="/admin/*" element={<AdminDashboard />} />
                <Route path="/auth" element={<AuthPage setIsLoggedIn={setIsLoggedIn} />} />
                <Route path="/profile" element={<UserProfile setIsLoggedIn={setIsLoggedIn} />} />
            </Routes>

            <Link to="/admin" className="fixed bottom-6 right-6 bg-slate-900 text-white p-4 rounded-full shadow-2xl z-50 hover:bg-amber-600 transition-all group">
                <Settings className="group-hover:rotate-90 transition-transform" size={24} />
            </Link>
        </Router>
    );
}