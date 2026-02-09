import React from 'react';

const PatientEducation = () => {
	const sections = [
		{
			title: "Common Procedures",
			items: [
				{ title: "Dental Implants", desc: "Permanent solution for missing teeth using biocompatible titanium.", icon: "fa-tooth" },
				{ title: "Invisalign®", desc: "Clear, removable aligners for discreet orthodontic correction.", icon: "fa-grin-beam" },
				{ title: "Root Canal Therapy", desc: "Saving severely damaged teeth by treating the internal pulp.", icon: "fa-shield-alt" }
			]
		},
		{
			title: "Daily Prevention",
			items: [
				{ title: "Brushing Technique", desc: "Learn the modified Bass technique for optimal plaque removal.", icon: "fa-brush" },
				{ title: "Flossing 101", desc: "Step-by-step guide to flossing without damaging your gums.", icon: "fa-ellipsis-v" },
				{ title: "Dietary Habits", desc: "Foods that strengthen enamel vs foods that cause erosion.", icon: "fa-apple-alt" }
			]
		}
	];

	return (
		<div className="container mx-auto px-4 md:px-6">
			<div className="max-w-4xl mx-auto mb-20 text-center">
				<h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">Patient Wellness Center</h1>
				<p className="text-xl text-slate-500 leading-relaxed font-light">
					Everything you need to know about your oral health, from pre-treatment guides to post-operative care and daily hygiene.
				</p>
			</div>

			<div className="space-y-24">
				{sections.map((section, idx) => (
					<div key={idx}>
						<div className="flex items-center space-x-4 mb-12">
							<h2 className="text-3xl font-bold text-slate-900">{section.title}</h2>
							<div className="h-px bg-slate-200 flex-grow"></div>
						</div>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
							{section.items.map((item, i) => (
								<div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
									<div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
										<i className={`fas ${item.icon}`}></i>
									</div>
									<h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
									<p className="text-slate-500 text-sm leading-relaxed mb-6">{item.desc}</p>
									<button className="text-emerald-600 font-bold text-sm flex items-center space-x-2">
										<span>Read Guide</span>
										<i className="fas fa-chevron-right text-[10px]"></i>
									</button>
								</div>
							))}
						</div>
					</div>
				))}

				<div className="bg-sky-600 rounded-[3rem] p-12 text-white relative overflow-hidden">
					<div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
						<div className="space-y-6">
							<h2 className="text-4xl font-bold">Need a Personalized Treatment Plan?</h2>
							<p className="text-sky-100 text-lg">Our specialists use AI-driven diagnostics to map out the perfect smile journey just for you.</p>
							<div className="flex flex-wrap gap-4 pt-4">
								<button className="bg-white text-sky-600 px-8 py-4 rounded-xl font-bold shadow-lg shadow-sky-900/20 transition-transform hover:scale-105">
									Book Free Consultation
								</button>
								<button className="bg-sky-700/50 backdrop-blur-md text-white border border-sky-400/30 px-8 py-4 rounded-xl font-bold">
									View Case Studies
								</button>
							</div>
						</div>
						<div className="hidden lg:block relative">
							<img 
								src="https://picsum.photos/seed/patient-care/800/600" 
								alt="Patient Care" 
								className="rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700 border-4 border-white/20"
							/>
						</div>
					</div>
					<div className="absolute top-0 right-0 w-96 h-96 bg-sky-500 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-30"></div>
					<div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl opacity-20"></div>
				</div>
			</div>
		</div>
	);
};

export default PatientEducation;