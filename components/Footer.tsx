import Link from "next/link";
import React from "react";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";

export default function Footer() {
	return (
		<footer className="bg-gradient-to-b from-yellow-900 via-amber-900 to-yellow-950 text-white mt-16">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Main Footer Content */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12 border-b border-amber-700">
					{/* Brand Section */}
					<div className="col-span-1 md:col-span-1">
						<div className="text-2xl font-bold tracking-wider bg-gradient-to-r from-amber-200 to-yellow-100 bg-clip-text text-transparent mb-4">
							✦ Anubis Dust
						</div>
						<p className="text-amber-200 text-sm leading-relaxed">
							Bringing the mystique of ancient Egypt to collectors worldwide with authentic treasures from the sands of time.
						</p>
					</div>

					{/* Quick Links */}
					<div>
						<h3 className="text-amber-300 font-semibold mb-4 text-lg">Quick Links</h3>
						<ul className="space-y-2">
							<li>
								<Link href="/" className="text-amber-100 hover:text-white transition-colors duration-200 hover:pl-2 inline-block">
									Home
								</Link>
							</li>
							<li>
								<Link href="/products" className="text-amber-100 hover:text-white transition-colors duration-200 hover:pl-2 inline-block">
									Products
								</Link>
							</li>
							<li>
								<Link href="/about" className="text-amber-100 hover:text-white transition-colors duration-200 hover:pl-2 inline-block">
									About Us
								</Link>
							</li>
							<li>
								<Link href="/cart" className="text-amber-100 hover:text-white transition-colors duration-200 hover:pl-2 inline-block">
									Shopping Cart
								</Link>
							</li>
						</ul>
					</div>

					{/* Support */}
					<div>
						<h3 className="text-amber-300 font-semibold mb-4 text-lg">Support</h3>
						<ul className="space-y-2">
							<li>
								<Link href="/contact" className="text-amber-100 hover:text-white transition-colors duration-200 hover:pl-2 inline-block">
									Contact Us
								</Link>
							</li>
							<li>
								<Link href="/faq" className="text-amber-100 hover:text-white transition-colors duration-200 hover:pl-2 inline-block">
									FAQ
								</Link>
							</li>
						</ul>
					</div>

					{/* Contact Info */}
					<div>
						<h3 className="text-amber-300 font-semibold mb-4 text-lg">Contact</h3>
						<ul className="space-y-3">
							<li className="flex items-start space-x-2 text-amber-100 text-sm">
								<MapPin size={16} className="mt-1 flex-shrink-0" />
								<span>Valley Road, Luxor<br />Egypt</span>
							</li>
							<li className="flex items-center space-x-2 text-amber-100 text-sm">
								<Phone size={16} className="flex-shrink-0" />
								<span>+20 1020760211</span>
							</li>
							<li className="flex items-center space-x-2 text-amber-100 text-sm">
								<Mail size={16} className="flex-shrink-0" />
								<span>k8851444@gmail.com</span>
							</li>
						</ul>

						{/* Social Media */}
						<div className="flex space-x-3 mt-4">
							<a 
								href="#" 
								className="group relative bg-gradient-to-br from-amber-600 to-amber-700 p-2.5 rounded-full shadow-lg hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-110 border border-amber-500/30 hover:border-amber-400/60 overflow-hidden"
							>
								{/* Shine effect */}
								<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
								<Facebook size={18} className="text-white relative z-10" />
							</a>
							<a 
								href="#" 
								className="group relative bg-gradient-to-br from-amber-600 to-amber-700 p-2.5 rounded-full shadow-lg hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-110 border border-amber-500/30 hover:border-amber-400/60 overflow-hidden"
							>
								{/* Shine effect */}
								<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
								<Twitter size={18} className="text-white relative z-10" />
							</a>
							<a 
								href="#" 
								className="group relative bg-gradient-to-br from-amber-600 to-amber-700 p-2.5 rounded-full shadow-lg hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-110 border border-amber-500/30 hover:border-amber-400/60 overflow-hidden"
							>
								{/* Shine effect */}
								<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
								<Instagram size={18} className="text-white relative z-10" />
							</a>
						</div>
					</div>
				</div>

				{/* Bottom Bar */}
				<div className="py-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
					<div className="text-amber-200 text-sm">
						&copy; {new Date().getFullYear()} Anubis Dust. All rights reserved.
					</div>
					<div className="flex flex-wrap justify-center gap-3 text-sm">
						<Link 
							href="/privacy-policy" 
							className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-amber-600 to-amber-700 text-white font-semibold shadow-lg hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105 border border-amber-500/30 hover:border-amber-400/60 overflow-hidden"
						>
							{/* Shine effect */}
							<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
							<svg className="w-4 h-4 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
							</svg>
							<span className="relative z-10">Privacy Policy</span>
							{/* Glow effect */}
							<div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-400/30 to-amber-400/0 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
						</Link>
						<Link 
							href="/terms-of-service" 
							className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-amber-600 to-amber-700 text-white font-semibold shadow-lg hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105 border border-amber-500/30 hover:border-amber-400/60 overflow-hidden"
						>
							{/* Shine effect */}
							<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
							<svg className="w-4 h-4 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
							</svg>
							<span className="relative z-10">Terms of Service</span>
							{/* Glow effect */}
							<div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-400/30 to-amber-400/0 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
}