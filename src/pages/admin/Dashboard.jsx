import React, { useState } from 'react';
import {
    LayoutGrid, Package, ShoppingBag, Users,
    BarChart3, Plus, Bell, Settings, LogOut, Search, X, ArrowLeft, TrendingUp, DollarSign
} from 'lucide-react';
import { Link } from 'react-router-dom';

// --- DUMMY DATA ---
const ORDERS = [
    { id: "#ORD-7742", customer: "Sophia Williams", date: "Jan 20, 2026", total: 42.50, status: "Shipped", items: 2 },
    { id: "#ORD-7741", customer: "James Chen", date: "Jan 19, 2026", total: 18.99, status: "Pending", items: 1 },
    { id: "#ORD-7740", customer: "Elena Rodriguez", date: "Jan 19, 2026", total: 65.00, status: "Processing", items: 3 },
    { id: "#ORD-7739", customer: "Marcus Thorne", date: "Jan 18, 2026", total: 124.20, status: "Delivered", items: 5 }
];

const CUSTOMERS = [
    { id: 1, name: "Sophia Williams", email: "sophia@example.com", orders: 12, spent: 450.00 },
    { id: 2, name: "James Chen", email: "j.chen@work.com", orders: 5, spent: 180.50 },
    { id: 3, name: "Elena Rodriguez", email: "elena.rod@web.com", orders: 24, spent: 1240.00 }
];

const SALES_DATA = [
    { month: "January", revenue: 15620, orders: 420, growth: "+18%" },
    { month: "December", revenue: 22400, orders: 580, growth: "+24%" },
    { month: "November", revenue: 12100, orders: 310, growth: "+12%" }
];

// --- MAIN COMPONENT ---
export default function AdminDashboard() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('Inventory');

    return (
        <div className="flex min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-[#1E293B] text-slate-400 flex flex-col fixed h-full">
                <div className="p-4 border-b border-slate-700/50">
                    <Link to="/" className="flex items-center gap-3 px-4 py-2 text-xs font-bold text-amber-500 hover:text-white transition-colors bg-amber-500/10 rounded-lg group">
                        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Storefront
                    </Link>
                </div>

                <div className="p-8 flex items-center gap-3">
                    <div className="bg-amber-500 p-2 rounded-lg">
                        <Package className="text-white" size={20} />
                    </div>
                    <span className="text-white font-bold text-xl tracking-tight">AdminPanel</span>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <p className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-500 px-4 mb-4">Main Menu</p>
                    <NavItem icon={<LayoutGrid size={18}/>} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
                    <NavItem icon={<Package size={18}/>} label="Inventory" active={activeTab === 'Inventory'} onClick={() => setActiveTab('Inventory')} />
                    <NavItem icon={<ShoppingBag size={18}/>} label="Order Management" active={activeTab === 'Orders'} onClick={() => setActiveTab('Orders')} />
                    <NavItem icon={<Users size={18}/>} label="Customers" active={activeTab === 'Customers'} onClick={() => setActiveTab('Customers')} />
                    <NavItem icon={<BarChart3 size={18}/>} label="Sales Reports" active={activeTab === 'Sales'} onClick={() => setActiveTab('Sales')} />
                </nav>

                <div className="p-6 border-t border-slate-700 space-y-4">
                    <NavItem icon={<Settings size={18}/>} label="Settings" />
                    <div className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl cursor-pointer transition">
                        <LogOut size={18} />
                        <span className="text-sm font-bold">Logout</span>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 ml-64 p-10">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-black tracking-tight text-slate-900">
                            {activeTab === 'Dashboard' && "Store Overview"}
                            {activeTab === 'Inventory' && "Inventory Management"}
                            {activeTab === 'Orders' && "Order Management"}
                            {activeTab === 'Customers' && "Customer Relations"}
                            {activeTab === 'Sales' && "Financial Reports"}
                        </h1>
                        <p className="text-slate-500 text-sm mt-1">Viewing your latest store performance and data</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50 transition relative">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-slate-900 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-slate-800 transition shadow-xl shadow-slate-200 font-bold text-sm"
                        >
                            <Plus size={18} /> Add New Book
                        </button>
                    </div>
                </header>

                {/* Top Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                    <StatCard label="Total Books" value="1,250" change="+12% from last month" color="text-blue-600" />
                    <StatCard label="Pending Orders" value="15" change="4 require attention" color="text-amber-600" />
                    <StatCard label="Monthly Sales" value="$15,620" change="+18.5%" color="text-emerald-600" />
                </div>

                {/* Dynamic Data Container */}
                <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                        <h3 className="font-bold text-lg px-2">{activeTab} Details</h3>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-500/20 w-64" />
                        </div>
                    </div>

                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50/50">
                        <tr className="text-[10px] uppercase tracking-widest text-slate-400 border-b border-slate-100">
                            {activeTab === 'Inventory' && <><th className="px-8 py-5 font-black">Book Details</th><th className="px-8 py-5 font-black">Category</th><th className="px-8 py-5 font-black">Price</th><th className="px-8 py-5 font-black">Stock Status</th></>}
                            {activeTab === 'Orders' && <><th className="px-8 py-5 font-black">Order ID</th><th className="px-8 py-5 font-black">Customer</th><th className="px-8 py-5 font-black">Date</th><th className="px-8 py-5 font-black">Total</th><th className="px-8 py-5 font-black">Status</th></>}
                            {activeTab === 'Customers' && <><th className="px-8 py-5 font-black">Name</th><th className="px-8 py-5 font-black">Email</th><th className="px-8 py-5 font-black">Total Orders</th><th className="px-8 py-5 font-black">Total Spent</th></>}
                            {activeTab === 'Sales' && <><th className="px-8 py-5 font-black">Month</th><th className="px-8 py-5 font-black">Revenue</th><th className="px-8 py-5 font-black">Order Volume</th><th className="px-8 py-5 font-black">Growth</th></>}
                            {activeTab === 'Dashboard' && <><th className="px-8 py-5 font-black">Top Selling Items</th><th className="px-8 py-5 font-black">Author</th><th className="px-8 py-5 font-black">Sales Count</th><th className="px-8 py-5 font-black">Rating</th></>}
                            <th className="px-8 py-5 font-black text-right">Actions</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                        {activeTab === 'Inventory' && (
                            <>
                                <InventoryRow title="The Midnight Library" author="Matt Haig" cat="Fiction" price="18.99" stock="42" status="In Stock" />
                                <InventoryRow title="Atomic Habits" author="James Clear" cat="Self-Help" price="21.00" stock="0" status="Out of Stock" />
                                <InventoryRow title="Project Hail Mary" author="Andy Weir" cat="Sci-Fi" price="24.50" stock="12" status="Low Stock" />
                            </>
                        )}
                        {activeTab === 'Orders' && ORDERS.map(order => <OrderRow key={order.id} order={order} />)}
                        {activeTab === 'Customers' && CUSTOMERS.map(c => (
                            <tr key={c.id} className="hover:bg-slate-50 transition">
                                <td className="px-8 py-5 font-bold text-slate-900">{c.name}</td>
                                <td className="px-8 py-5 text-sm text-slate-400">{c.email}</td>
                                <td className="px-8 py-5 font-black text-slate-900">{c.orders}</td>
                                <td className="px-8 py-5 font-black text-emerald-600">${c.spent.toFixed(2)}</td>
                                <td className="px-8 py-5 text-right"><button className="text-xs font-bold text-amber-600">View Profile</button></td>
                            </tr>
                        ))}
                        {activeTab === 'Sales' && SALES_DATA.map((s, idx) => (
                            <tr key={idx} className="hover:bg-slate-50 transition">
                                <td className="px-8 py-5 font-bold text-slate-900">{s.month}</td>
                                <td className="px-8 py-5 font-black text-slate-900">${s.revenue.toLocaleString()}</td>
                                <td className="px-8 py-5 text-sm text-slate-400">{s.orders} sales</td>
                                <td className="px-8 py-5"><span className="text-emerald-500 font-bold">{s.growth}</span></td>
                                <td className="px-8 py-5 text-right"><TrendingUp size={16} className="inline text-slate-300"/></td>
                            </tr>
                        ))}
                        {activeTab === 'Dashboard' && (
                            <>
                                <InventoryRow title="The Midnight Library" author="Matt Haig" cat="420 sold" price="18.99" stock="4.8" status="Top Rated" />
                                <InventoryRow title="Atomic Habits" author="James Clear" cat="380 sold" price="21.00" stock="4.9" status="Bestseller" />
                            </>
                        )}
                        </tbody>
                    </table>
                </div>
            </main>

            {/* Modal */}
            <AddBookModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}

// --- HELPER COMPONENTS ---

const AddBookModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
            <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl animate-in fade-in zoom-in duration-300">
                <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                    <h2 className="text-2xl font-black tracking-tight">Add New Book</h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition">
                        <X size={20} />
                    </button>
                </div>
                <form className="p-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Title</label>
                        <input type="text" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-amber-500/20" placeholder="Book Title" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Price ($)</label>
                            <input type="number" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-amber-500/20" placeholder="19.99" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Stock</label>
                            <input type="number" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-amber-500/20" placeholder="50" />
                        </div>
                    </div>
                    <button type="button" className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-amber-600 transition-all shadow-lg">
                        Save to Inventory
                    </button>
                </form>
            </div>
        </div>
    );
};

const NavItem = ({ icon, label, active, onClick }) => (
    <div
        onClick={onClick}
        className={`flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer transition-all duration-200 ${
            active ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20 font-bold' : 'hover:bg-slate-800 hover:text-white'
        }`}>
        {icon} <span className="text-sm tracking-tight">{label}</span>
    </div>
);

const StatCard = ({ label, value, change, color }) => (
    <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm transition-transform hover:scale-[1.02] duration-300">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{label}</p>
        <p className={`text-4xl font-black text-slate-900 mb-2`}>{value}</p>
        <p className={`text-[11px] font-bold ${color}`}>{change}</p>
    </div>
);

const InventoryRow = ({ title, author, cat, price, stock, status }) => {
    const statusColors = {
        "In Stock": "bg-emerald-50 text-emerald-600 border-emerald-100",
        "Out of Stock": "bg-red-50 text-red-600 border-red-100",
        "Low Stock": "bg-amber-50 text-amber-600 border-amber-100",
        "Top Rated": "bg-blue-50 text-blue-600 border-blue-100",
        "Bestseller": "bg-purple-50 text-purple-600 border-purple-100",
    };
    return (
        <tr className="hover:bg-slate-50 transition group">
            <td className="px-8 py-5">
                <div className="flex flex-col">
                    <span className="font-bold text-slate-900 group-hover:text-amber-600 transition">{title}</span>
                    <span className="text-xs text-slate-400">{author}</span>
                </div>
            </td>
            <td className="px-8 py-5 text-sm font-medium text-slate-600">{cat}</td>
            <td className="px-8 py-5 font-black text-slate-900">${price}</td>
            <td className="px-8 py-5">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black border uppercase tracking-tighter ${statusColors[status] || 'bg-slate-100'}`}>
                    {status} ({stock})
                </span>
            </td>
            <td className="px-8 py-5 text-right space-x-2">
                <button className="text-xs font-bold text-slate-400 hover:text-slate-900">Edit</button>
                <button className="text-xs font-bold text-red-400 hover:text-red-600">Delete</button>
            </td>
        </tr>
    );
};

const OrderRow = ({ order }) => {
    const statusStyles = {
        Pending: "bg-amber-50 text-amber-600 border-amber-100",
        Processing: "bg-blue-50 text-blue-600 border-blue-100",
        Shipped: "bg-purple-50 text-purple-600 border-purple-100",
        Delivered: "bg-emerald-50 text-emerald-600 border-emerald-100"
    };
    return (
        <tr className="hover:bg-slate-50 transition group">
            <td className="px-8 py-5 font-bold text-slate-900">{order.id}</td>
            <td className="px-8 py-5 text-sm font-medium text-slate-600">{order.customer}</td>
            <td className="px-8 py-5 text-sm text-slate-400">{order.date}</td>
            <td className="px-8 py-5 font-black text-slate-900">${order.total.toFixed(2)}</td>
            <td className="px-8 py-5">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black border uppercase tracking-tighter ${statusStyles[order.status]}`}>
                    {order.status}
                </span>
            </td>
            <td className="px-8 py-5 text-right">
                <button className="text-slate-400 hover:text-amber-600 transition-colors">
                    <Search size={16} />
                </button>
            </td>
        </tr>
    );
};