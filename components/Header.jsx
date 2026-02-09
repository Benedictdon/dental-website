import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useVisitorCount } from '../hooks/useVisitorCount';

const Header = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const visitorCount = useVisitorCount();

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 20);
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const navLinks = [
		{ name: 'Home', path: '/' },
		{ name: 'Professional Ed', path: '/professional-education' },
		{ name: 'Patient Ed', path: '/patient-education' },
		{ name: 'Research', path: '/research' },
		{ name: 'Products', path: '/products' },
		{ name: 'Gallery', path: '/gallery' },
		{ name: 'About', path: '/about' },
		{ name: 'Contact', path: '/contact' },
	];

	return (
		<header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 py-4'}`}>
			<div className="container mx-auto px-4 md:px-6">
				<div className="flex items-center justify-between">
					{/* Logo */}
					<Link to="/" className="flex items-center space-x-2">
						<div className="bg-sky-600 p-2 rounded-lg text-white shadow-lg">
							<i className="fas fa-tooth text-2xl"></i>
						</div>
						<div className="flex flex-col">
							<span className="text-xl font-bold text-sky-900 tracking-tight leading-none">BELLEVILLE</span>
							<span className="text-xs font-medium text-emerald-600 tracking-[0.2em] uppercase">Dental Care</span>
						</div>
					</Link>

					{/* Desktop Navigation */}
					<nav className="hidden lg:flex items-center space-x-1">
						{navLinks.map((link) => (
							<NavLink
								key={link.path}
								to={link.path}
								className={({ isActive }) => 
									`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
										isActive 
										? 'text-sky-600 bg-sky-50' 
										: 'text-slate-600 hover:text-sky-600 hover:bg-slate-50'
									}`
								}
							>
								{link.name}
							</NavLink>
						))}
					</nav>

					{/* Visitor Counter & CTA */}
					<div className="hidden sm:flex items-center space-x-6">
						<div className="flex flex-col items-end">
							<span className="text-[10px] text-slate-400 uppercase font-semibold">Visitors</span>
							<span className="text-sm font-mono font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
								{visitorCount.toLocaleString().padStart(6, '0')}
							</span>
						</div>
						<Link to="/contact" className="bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-transform hover:scale-105 shadow-md">
							Book Appointment
						</Link>
					</div>

					{/* Mobile Menu Button */}
					<button 
						className="lg:hidden p-2 text-slate-600 focus:outline-none"
						onClick={() => setIsMenuOpen(!isMenuOpen)}
					>
						<i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
					</button>
				</div>
			</div>

			{/* Mobile Navigation Drawer */}
			<div className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-screen border-t bg-white' : 'max-h-0'}`}>
				<div className="px-4 pt-2 pb-6 space-y-1">
					{navLinks.map((link) => (
						<NavLink
							key={link.path}
							to={link.path}
							onClick={() => setIsMenuOpen(false)}
							className={({ isActive }) => 
								`block px-4 py-3 text-base font-medium rounded-lg ${
									isActive 
									? 'text-sky-600 bg-sky-50' 
									: 'text-slate-600 hover:text-sky-600 hover:bg-slate-50'
								}`
							}
						>
							{link.name}
						</NavLink>
					))}
					<div className="pt-4 border-t flex flex-col space-y-4">
						<div className="flex items-center justify-between px-4">
							<span className="text-sm text-slate-500">Visitor Count:</span>
							<span className="text-sm font-mono font-bold text-sky-600">{visitorCount.toLocaleString()}</span>
						</div>
						<Link to="/contact" className="w-full text-center bg-sky-600 text-white py-3 rounded-lg font-semibold shadow-md">
							Book Appointment
						</Link>
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;