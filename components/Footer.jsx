import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_NAME, COMPANY_EMAIL, COMPANY_PHONE, SOCIAL_LINKS, NAV_LINKS } from '../constants.jsx';

const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="bg-slate-900 text-white mt-12">
			<div className="container mx-auto px-4 md:px-6 py-12">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
					{/* Brand Section */}
					<div>
						<div className="flex items-center space-x-2 mb-4">
							<div className="bg-sky-600 p-2 rounded-lg">
								<i className="fas fa-tooth text-xl"></i>
							</div>
							<div className="flex flex-col">
								<span className="text-lg font-bold tracking-tight leading-none">BELLEVILLE</span>
								<span className="text-xs font-medium text-emerald-400 tracking-[0.2em] uppercase">Dental Care</span>
							</div>
						</div>
						<p className="text-sm text-gray-400">
							Providing quality dental care and patient education.
						</p>
					</div>

					{/* Quick Links */}
					<div>
						<h4 className="font-bold mb-4 text-sky-400">Quick Links</h4>
						<ul className="space-y-2">
							{NAV_LINKS.slice(0, 4).map((link) => (
								<li key={link.path}>
									<Link to={link.path} className="text-gray-400 hover:text-white transition-colors">
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* More Links */}
					<div>
						<h4 className="font-bold mb-4 text-sky-400">More</h4>
						<ul className="space-y-2">
							{NAV_LINKS.slice(4).map((link) => (
								<li key={link.path}>
									<Link to={link.path} className="text-gray-400 hover:text-white transition-colors">
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Contact Info */}
					<div>
						<h4 className="font-bold mb-4 text-sky-400">Contact</h4>
						<ul className="space-y-2 text-sm text-gray-400">
							<li className="flex items-center space-x-2">
								<i className="fas fa-phone text-sky-400"></i>
								<a href={`tel:${COMPANY_PHONE}`} className="hover:text-white transition-colors">
									{COMPANY_PHONE}
								</a>
							</li>
							<li className="flex items-center space-x-2">
								<i className="fas fa-envelope text-sky-400"></i>
								<a href={`mailto:${COMPANY_EMAIL}`} className="hover:text-white transition-colors">
									{COMPANY_EMAIL}
								</a>
							</li>
						</ul>
					</div>
				</div>

				{/* Social Links */}
				<div className="border-t border-slate-700 pt-8 pb-4">
					<div className="flex justify-center space-x-4 mb-4">
						<a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-sky-400 transition-colors">
							<i className="fab fa-facebook-f text-xl"></i>
						</a>
						<a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-400 transition-colors">
							<i className="fab fa-instagram text-xl"></i>
						</a>
						<a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-sky-400 transition-colors">
							<i className="fab fa-twitter text-xl"></i>
						</a>
						<a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
							<i className="fab fa-linkedin-in text-xl"></i>
						</a>
					</div>

					{/* Copyright */}
					<div className="text-center text-sm text-gray-500">
						<p>&copy; {currentYear} {COMPANY_NAME}. All rights reserved.</p>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;