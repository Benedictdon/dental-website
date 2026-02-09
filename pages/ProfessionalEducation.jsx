import React, { useState, useEffect } from 'react';

const ProfessionalEducation = () => {
	const [resources, setResources] = useState([]);
	const [activeTab, setActiveTab] = useState('courses');
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		import('../data/courses.json').then(data => {
			setResources(data.default);
			setLoading(false);
		});
	}, []);

	const filteredResources = resources.filter(r => r.category === activeTab);

	const tabs = [
		{ id: 'courses', label: 'Courses Finder', icon: 'fa-graduation-cap' },
		{ id: 'help', label: 'Help Documents', icon: 'fa-file-medical' },
		{ id: 'faculty', label: 'Faculty Resources', icon: 'fa-user-tie' },
		{ id: 'student', label: 'Student Resources', icon: 'fa-user-graduate' },
		{ id: 'cases', label: 'Case Studies', icon: 'fa-book-open' }
	];

	return (
		<div className="container mx-auto px-4 md:px-6">
			<div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
				<h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">Professional Education</h1>
				<p className="text-lg text-slate-500 leading-relaxed">
					Belleville Dental Education Hub provides continuing education, clinical resources, and academic support for the next generation of dental leaders.
				</p>
			</div>

			<div className="flex flex-wrap justify-center gap-3 mb-12">
				{tabs.map(tab => (
					<button
						key={tab.id}
						onClick={() => setActiveTab(tab.id)}
						className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-bold transition-all duration-300 border ${
							activeTab === tab.id 
								? 'bg-slate-900 text-white border-slate-900 shadow-xl' 
								: 'bg-white text-slate-600 border-slate-100 hover:border-sky-200 hover:text-sky-600'
						}`}
					>
						<i className={`fas ${tab.icon} text-sm`}></i>
						<span>{tab.label}</span>
					</button>
				))}
			</div>

			{loading ? (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{[1,2,3].map(i => (
						<div key={i} className="h-64 bg-slate-100 animate-pulse rounded-3xl"></div>
					))}
				</div>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
					{filteredResources.map((res) => (
						<div key={res.id} className="group bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
							<div className="flex justify-between items-start mb-6">
								<div className="bg-sky-50 text-sky-600 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
									{res.category}
								</div>
								{res.duration && (
									<span className="text-xs font-semibold text-slate-400">
										<i className="far fa-clock mr-1"></i> {res.duration}
									</span>
								)}
							</div>
							<h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-sky-600 transition-colors">
								{res.title}
							</h3>
							<p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3">
								{res.description}
							</p>
							<div className="flex flex-wrap gap-2 mb-8">
								{res.tags?.map(tag => (
									<span key={tag} className="bg-slate-50 text-slate-500 px-3 py-1 rounded-lg text-[10px] font-semibold">
										#{tag}
									</span>
								))}
							</div>
							<button className="w-full py-4 bg-slate-50 group-hover:bg-sky-600 group-hover:text-white rounded-2xl text-sm font-bold text-slate-600 transition-all">
								Access Resource
							</button>
						</div>
					))}
					{filteredResources.length === 0 && (
						<div className="col-span-full py-20 text-center bg-white rounded-[2.5rem] border border-slate-100 italic text-slate-400">
							No resources currently listed in this category. Check back soon.
						</div>
					)}
				</div>
			)}
		</div>
	);
};

export default ProfessionalEducation;