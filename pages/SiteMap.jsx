import React from 'react';
import { Link } from 'react-router-dom';

const SiteMap = () => {
	const mapData = [
		{
			title: "Main Pages",
			links: [
				{ name: "Home", path: "/" },
				{ name: "About Us", path: "/about" },
				{ name: "Contact Us", path: "/contact" },
				{ name: "Site Map", path: "/sitemap" }
			]
		},
		{
			title: "Education Hub",
			links: [
				{ name: "Professional Courses", path: "/professional-education" },
				{ name: "Patient Guides", path: "/patient-education" },
				{ name: "Latest Research", path: "/research" },
				{ name: "Case Studies", path: "/professional-education" }
			]
		},
		{
			title: "Marketplace",
			links: [
				{ name: "All Products", path: "/products" },
				{ name: "Toothpastes", path: "/products" },
				{ name: "Brushes", path: "/products" },
				{ name: "Electrical Accessories", path: "/products" },
				{ name: "Kids Products", path: "/products" }
			]
		},
		{
			title: "Resources",
			links: [
				{ name: "Gallery", path: "/gallery" },
				{ name: "Media Library", path: "/research" },
				{ name: "Document Vault", path: "/research" },
				{ name: "Video Center", path: "/research" }
			]
		}
	];

	return (
		<div className="container mx-auto px-4 md:px-6">
			<div className="max-w-4xl mx-auto text-center mb-16">
				<h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Site Map</h1>
				<p className="text-slate-500">A high-level overview of our website structure for easy navigation.</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
				{mapData.map((section, idx) => (
					<div key={idx} className="space-y-6">
						<h3 className="text-xl font-bold text-sky-600 border-b-2 border-sky-100 pb-2 inline-block">
							{section.title}
						</h3>
						<ul className="space-y-3">
							{section.links.map((link, i) => (
								<li key={i}>
									<Link to={link.path} className="text-slate-600 hover:text-sky-600 transition-colors flex items-center group">
										<span className="w-1.5 h-1.5 bg-slate-300 rounded-full mr-3 group-hover:bg-sky-400 transition-colors"></span>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
      
			<div className="bg-white p-12 rounded-[3rem] border-2 border-slate-100 flex flex-col items-center text-center space-y-6">
				<div className="text-slate-400 text-5xl opacity-30"><i className="fas fa-sitemap"></i></div>
				<p className="text-slate-500 max-w-xl">Looking for something specific that's not listed here? Try our search function in the products page or contact us directly.</p>
				<Link to="/contact" className="text-sky-600 font-bold hover:underline">Support Center &rarr;</Link>
			</div>
		</div>
	);
};

export default SiteMap;