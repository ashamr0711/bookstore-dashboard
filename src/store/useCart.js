// src/store/useCart.js (State Management)
import { create } from 'zustand';

export const useCart = create((set) => ({
    cart: [],
    addToCart: (book) => set((state) => ({ cart: [...state.cart, book] })),
    removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter((item) => item.id !== id)
    })),
}));

// src/pages/BookStore.jsx
import React from 'react';
import { useCart } from '../store/useCart';
import { ShoppingCart, BookOpen } from 'lucide-react';

const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 15.99, image: "https://via.placeholder.com/150" },
    { id: 2, title: "1984", author: "George Orwell", price: 12.50, image: "https://via.placeholder.com/150" },
];

export default function BookStore() {
    const { cart, addToCart } = useCart();

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold flex items-center gap-2">
                    <BookOpen className="text-blue-600" /> BookHaven
                </h1>
                <div className="relative">
                    <ShoppingCart size={28} />
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 text-xs">
            {cart.length}
          </span>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {books.map((book) => (
                    <div key={book.id} className="bg-white p-4 rounded-lg shadow-md border">
                        <img src={book.image} alt={book.title} className="w-full h-48 object-cover mb-4 rounded" />
                        <h2 className="text-xl font-semibold">{book.title}</h2>
                        <p className="text-gray-600 mb-2">{book.author}</p>
                        <div className="flex justify-between items-center">
                            <span className="text-lg font-bold">${book.price}</span>
                            <button
                                onClick={() => addToCart(book)}
                                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}