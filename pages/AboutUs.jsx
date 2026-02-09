import React from 'react';

const AboutUs = () => {
	return (
		<div className="container mx-auto px-4 md:px-6 space-y-24">
			{/* Introduction */}
			<section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
				<div className="space-y-8 order-2 lg:order-1">
					<div className="inline-block bg-sky-50 text-sky-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
						Since 1998
					</div>
					<h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
						Redefining Dental Care through <span className="text-sky-600">Science</span>.
					</h1>
					<p className="text-lg text-slate-500 leading-relaxed font-light">
						Belleville Dental was founded on the principle that oral health is a fundamental pillar of systemic wellness. What started as a small private practice has evolved into a multi-disciplinary hub of clinical excellence, research, and professional training.
					</p>
					<div className="space-y-4">
						{[
							{ title: "Evidence-Based Practice", icon: "fa-microscope" },
							{ title: "Patient-Centric Approach", icon: "fa-heart" },
							{ title: "Technological Innovation", icon: "fa-rocket" }
						].map((value, i) => (
							<div key={i} className="flex items-center space-x-4">
								<div className="w-10 h-10 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center">
									<i className={`fas ${value.icon} text-sm`}></i>
								</div>
								<span className="font-bold text-slate-800">{value.title}</span>
							</div>
						))}
					</div>
				</div>
				<div className="relative order-1 lg:order-2">
					<div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200">
						<img src="https://picsum.photos/seed/team-photo/800/1000" alt="The Belleville Team" className="w-full h-full object-cover" />
					</div>
					<div className="absolute -bottom-10 -left-10 bg-white p-10 rounded-3xl shadow-xl border border-slate-100 hidden md:block">
						<div className="text-4xl font-black text-sky-600">25+</div>
						<div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Years of Trust</div>
					</div>
				</div>
			</section>

			{/* Leadership */}
			<section className="space-y-12">
				<div className="text-center max-w-2xl mx-auto space-y-4">
					<h2 className="text-3xl md:text-5xl font-bold text-slate-900">Our Leadership</h2>
					<p className="text-slate-500">A dedicated team of surgeons, hygienists, and educators.</p>
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
					{[
						{ name: "Dr. Jonathan Belleville", role: "Chief Clinical Officer", img: "https://picsum.photos/seed/doctor1/400/500" },
						{ name: "Dr. Elena Rodriguez", role: "Head of Research", img: "https://picsum.photos/seed/doctor2/400/500" },
						{ name: "Prof. Marcus Thorne", role: "Director of Education", img: "https://picsum.photos/seed/doctor3/400/500" }
					].map((member, i) => (
						<div key={i} className="group space-y-4 text-center">
							<div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 shadow-lg">
								<img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
							</div>
							<div>
								<h4 className="text-xl font-bold text-slate-900">{member.name}</h4>
								<p className="text-sm text-sky-600 font-semibold">{member.role}</p>
							</div>
						</div>
					))}
				</div>
			</section>
		</div>
	);
};

export default AboutUs;