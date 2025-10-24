
"use client";
import Link from "next/link";
import React, { useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";

export default function Navbar() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	return (
		<nav className="bg-gradient-to-r from-yellow-900 via-amber-800 to-yellow-900 text-white shadow-lg fixed top-0 left-0 w-full z-50 backdrop-blur-sm bg-opacity-95">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					{/* Logo Section */}
					<Link href="/" className="flex items-center space-x-2 group">
						<div className="text-2xl font-bold tracking-wider bg-gradient-to-r from-amber-200 to-yellow-100 bg-clip-text text-transparent group-hover:from-amber-100 group-hover:to-white transition-all duration-300">
							✦ Anubis Dust
						</div>
					</Link>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center space-x-8">
						<Link 
							href="/" 
							className="relative text-amber-100 hover:text-white transition-colors duration-300 font-medium group"
						>
							Home
							<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-300 group-hover:w-full transition-all duration-300"></span>
						</Link>
						<Link 
							href="/products" 
							className="relative text-amber-100 hover:text-white transition-colors duration-300 font-medium group"
						>
							Products
							<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-300 group-hover:w-full transition-all duration-300"></span>
						</Link>
						<Link 
							href="/about" 
							className="relative text-amber-100 hover:text-white transition-colors duration-300 font-medium group"
						>
							About
							<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-300 group-hover:w-full transition-all duration-300"></span>
						</Link>
						<Link 
							href="/cart" 
							className="flex items-center space-x-2 bg-amber-700 hover:bg-amber-600 px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md"
						>
							<ShoppingCart size={18} />
							<span className="font-medium">Cart</span>
						</Link>
						<Link 
							href="/checkout" 
							className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-yellow-950 px-5 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
						>
							Checkout
						</Link>
					</div>

					{/* Mobile Menu Button */}
					<button
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
						className="md:hidden p-2 rounded-lg hover:bg-amber-800 transition-colors duration-200"
						aria-label="Toggle menu"
					>
						{mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
					</button>
				</div>
			</div>

			{/* Mobile Navigation */}
			{mobileMenuOpen && (
				<div className="md:hidden bg-yellow-950 border-t border-amber-700">
					<div className="px-4 py-4 space-y-3">
						<Link 
							href="/" 
							className="block text-amber-100 hover:text-white hover:bg-amber-800 px-4 py-2 rounded-lg transition-all duration-200"
							onClick={() => setMobileMenuOpen(false)}
						>
							Home
						</Link>
						<Link 
							href="/products" 
							className="block text-amber-100 hover:text-white hover:bg-amber-800 px-4 py-2 rounded-lg transition-all duration-200"
							onClick={() => setMobileMenuOpen(false)}
						>
							Products
						</Link>
						<Link 
							href="/about" 
							className="block text-amber-100 hover:text-white hover:bg-amber-800 px-4 py-2 rounded-lg transition-all duration-200"
							onClick={() => setMobileMenuOpen(false)}
						>
							About
						</Link>
						<Link 
							href="/cart" 
							className="flex items-center space-x-2 text-amber-100 hover:text-white hover:bg-amber-800 px-4 py-2 rounded-lg transition-all duration-200"
							onClick={() => setMobileMenuOpen(false)}
						>
							<ShoppingCart size={18} />
							<span>Cart</span>
						</Link>
						<Link 
							href="/checkout" 
							className="block bg-gradient-to-r from-amber-500 to-yellow-500 text-yellow-950 px-4 py-2 rounded-lg font-semibold text-center transition-all duration-200 hover:from-amber-400 hover:to-yellow-400"
							onClick={() => setMobileMenuOpen(false)}
						>
							Checkout
						</Link>
					</div>
				</div>
			)}
		</nav>
	);
}