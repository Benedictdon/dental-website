import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
	return (
		<div className="space-y-20 pb-20">
			{/* Hero Section */}
			<section className="relative h-[85vh] flex items-center overflow-hidden">
				<div className="absolute inset-0 bg-gradient-to-r from-sky-900/90 to-sky-900/40 z-10"></div>
				<img 
					src="https://picsum.photos/seed/dentist-office/1920/1080" 
					alt="Modern Dental Office" 
					className="absolute inset-0 w-full h-full object-cover"
				/>
				<div className="container mx-auto px-4 md:px-6 relative z-20">
					<div className="max-w-2xl text-white space-y-8 animate-fade-in-up">
						<div className="inline-block bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 px-4 py-1.5 rounded-full text-emerald-400 text-sm font-bold tracking-wider uppercase">
							Leading the Way in Oral Health
						</div>
						<h1 className="text-5xl md:text-7xl font-bold leading-[1.1]">
							Advancing Dentistry through <span className="text-sky-400">Education</span> & Care
						</h1>
						<p className="text-lg md:text-xl text-slate-200 leading-relaxed font-light">
							Belleville Dental provides world-class clinical expertise, professional development courses, and the latest dental research for practitioners and patients alike.
						</p>
						<div className="flex flex-col sm:flex-row gap-4">
							<Link to="/contact" className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-xl shadow-sky-500/25 flex items-center justify-center space-x-2">
								<span>Start Your Journey</span>
								<i className="fas fa-arrow-right"></i>
							</Link>
							<Link to="/products" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center">
								Explore Products
							</Link>
						</div>
					</div>
				</div>
			</section>

			{/* Stats Section */}
			<section className="container mx-auto px-4 md:px-6">
				<div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-white p-8 md:p-12 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100">
					{[
						{ val: '25+', label: 'Years Experience' },
						{ val: '12k+', label: 'Happy Patients' },
						{ val: '150+', label: 'Research Papers' },
						{ val: '45+', label: 'Specialists' }
					].map((stat, i) => (
						<div key={i} className="text-center space-y-1">
							<div className="text-4xl font-extrabold text-sky-600">{stat.val}</div>
							<div className="text-sm font-semibold text-slate-400 uppercase tracking-widest">{stat.label}</div>
						</div>
					))}
				</div>
			</section>

			{/* Services Grid */}
			<section className="container mx-auto px-4 md:px-6">
				<div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
					<h2 className="text-3xl md:text-5xl font-bold text-slate-900">Comprehensive Solutions</h2>
					<p className="text-slate-500 text-lg">We bridge the gap between academic research and everyday dental practice with specialized hubs for everyone.</p>
				</div>
        
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{[
						{ icon: 'fa-user-md', title: 'Professional Education', link: '/professional-education', desc: 'Accredited courses and resources for dental practitioners and students.', color: 'sky' },
						{ icon: 'fa-heartbeat', title: 'Patient Wellness', link: '/patient-education', desc: 'Comprehensive guides to common procedures and daily oral care tips.', color: 'emerald' },
						{ icon: 'fa-microscope', title: 'Research Hub', link: '/research', desc: 'Dive into the latest clinical trials and scientific publications.', color: 'indigo' }
					].map((card, i) => (
						<Link to={card.link} key={i} className="group bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
							<div className={`w-16 h-16 bg-${card.color}-50 text-${card.color}-600 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform duration-500 shadow-inner`}>
								<i className={`fas ${card.icon}`}></i>
							</div>
							<h3 className="text-2xl font-bold text-slate-900 mb-4">{card.title}</h3>
							<p className="text-slate-500 leading-relaxed mb-8">{card.desc}</p>
							<div className={`text-${card.color}-600 font-bold flex items-center space-x-2 group-hover:translate-x-2 transition-transform`}>
								<span>Learn More</span>
								<i className="fas fa-chevron-right text-xs"></i>
							</div>
						</Link>
					))}
				</div>
			</section>

			{/* Featured Products Teaser */}
			<section className="bg-sky-50 py-24">
				<div className="container mx-auto px-4 md:px-6">
					<div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
						<div className="space-y-4">
							<h2 className="text-3xl md:text-5xl font-bold text-slate-900">Oral Care Essentials</h2>
							<p className="text-slate-500 max-w-xl">Curated by our top clinicians to ensure the best outcomes for your daily routine.</p>
						</div>
						<Link to="/products" className="text-sky-600 font-bold flex items-center space-x-2 hover:translate-x-1 transition-transform">
							<span>View All Products</span>
							<i className="fas fa-arrow-right"></i>
						</Link>
					</div>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
						{/* Simple static teaser for 4 products */}
						{[1,2,3,4].map(id => (
							<div key={id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 animate-pulse">
								<div className="w-full aspect-square bg-slate-100 rounded-xl mb-4"></div>
								<div className="h-4 bg-slate-100 rounded w-2/3 mb-2"></div>
								<div className="h-3 bg-slate-100 rounded w-full mb-4"></div>
								<div className="h-8 bg-slate-100 rounded-xl w-full"></div>
							</div>
						))}
					</div>
				</div>
			</section>
		</div>
	);
};

export default Home;