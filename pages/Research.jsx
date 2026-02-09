import React, { useState, useEffect } from 'react';

const Research = () => {
	const [articles, setArticles] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		import('../data/research.json').then(data => {
			setArticles(data.default);
			setLoading(false);
		});
	}, []);

	return (
		<div className="container mx-auto px-4 md:px-6">
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-24">
				<div className="lg:col-span-2 space-y-12">
					<div className="space-y-4">
						<h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">Research Hub</h1>
						<p className="text-lg text-slate-500 leading-relaxed font-light">
							Access peer-reviewed studies, clinical documentation, and high-definition video procedures from our academic faculty.
						</p>
					</div>

					<div className="space-y-6">
						{loading ? (
							<div className="animate-pulse space-y-4">
								{[1,2,3].map(i => <div key={i} className="h-40 bg-slate-100 rounded-3xl"></div>)}
							</div>
						) : (
							articles.map(article => (
								<div key={article.id} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
									<div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
										<div className="flex items-center space-x-3">
											<div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm ${
												article.type === 'research' ? 'bg-sky-50 text-sky-600' :
												article.type === 'video' ? 'bg-red-50 text-red-600' :
												'bg-emerald-50 text-emerald-600'
											}`}>
												<i className={`fas ${
													article.type === 'research' ? 'fa-microscope' :
													article.type === 'video' ? 'fa-play' : 'fa-file-pdf'
												}`}></i>
											</div>
											<span className="text-xs font-bold uppercase tracking-wider text-slate-400">{article.category}</span>
										</div>
										<span className="text-xs text-slate-400 font-medium">{article.date}</span>
									</div>
									<h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">{article.title}</h3>
									<p className="text-sm text-slate-500 mb-6 leading-relaxed">{article.summary}</p>
									<div className="flex items-center justify-between">
										<span className="text-xs italic text-slate-400">By {article.author}</span>
										<button className="text-sky-600 font-bold text-sm flex items-center space-x-2">
											<span>{article.type === 'video' ? 'Watch Now' : 'Download PDF'}</span>
											<i className="fas fa-arrow-right text-[10px]"></i>
										</button>
									</div>
								</div>
							))
						)}
					</div>
				</div>

				<div className="space-y-8">
					<div className="bg-slate-900 rounded-[2.5rem] p-10 text-white space-y-6">
						<h3 className="text-2xl font-bold">Media Library</h3>
						<p className="text-slate-400 text-sm leading-relaxed">Filter clinical media by category or procedure type.</p>
						<div className="space-y-2">
							{['Surgical Videos', 'Sterilization Lab', 'Hygiene Protocols', 'Equipment Setup', 'Patient Consults'].map(cat => (
								<button key={cat} className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors text-sm font-semibold">
									<span>{cat}</span>
									<i className="fas fa-chevron-right text-[10px] opacity-30"></i>
								</button>
							))}
						</div>
					</div>
          
					<div className="bg-emerald-50 rounded-[2.5rem] p-10 space-y-6">
						<h3 className="text-2xl font-bold text-slate-900">Latest Stats</h3>
						<div className="space-y-4">
							<div className="flex justify-between items-end border-b border-emerald-100 pb-2">
								<span className="text-sm text-slate-500 font-medium">New Studies This Month</span>
								<span className="text-xl font-bold text-emerald-600">12</span>
							</div>
							<div className="flex justify-between items-end border-b border-emerald-100 pb-2">
								<span className="text-sm text-slate-500 font-medium">Video Hours Added</span>
								<span className="text-xl font-bold text-emerald-600">45+</span>
							</div>
							<div className="flex justify-between items-end border-b border-emerald-100 pb-2">
								<span className="text-sm text-slate-500 font-medium">Active Research Leads</span>
								<span className="text-xl font-bold text-emerald-600">8</span>
							</div>
						</div>
						<button className="w-full py-4 bg-emerald-600 text-white rounded-2xl text-sm font-bold shadow-lg shadow-emerald-500/20">
							Submit Study
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Research;