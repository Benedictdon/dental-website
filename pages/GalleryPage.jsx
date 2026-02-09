import React, { useState } from 'react';

const GalleryPage = () => {
	const [filter, setFilter] = useState('all');
	const [selectedImg, setSelectedImg] = useState(null);

	const images = [
		{ id: 1, cat: 'procedures', url: 'https://picsum.photos/seed/dental-op1/800/600', title: 'Laser Whitening Procedure' },
		{ id: 2, cat: 'facilities', url: 'https://picsum.photos/seed/dental-fac1/800/600', title: 'Our Modern Waiting Lounge' },
		{ id: 3, cat: 'before-after', url: 'https://picsum.photos/seed/dental-ba1/800/600', title: 'Complex Smile Transformation' },
		{ id: 4, cat: 'procedures', url: 'https://picsum.photos/seed/dental-op2/800/600', title: 'Digital X-Ray Station' },
		{ id: 5, cat: 'facilities', url: 'https://picsum.photos/seed/dental-fac2/800/600', title: 'Sterilization Room' },
		{ id: 6, cat: 'before-after', url: 'https://picsum.photos/seed/dental-ba2/800/600', title: 'Orthodontic Results' },
	];

	const filteredImages = filter === 'all' ? images : images.filter(img => img.cat === filter);

	const categories = [
		{ id: 'all', label: 'All Photos' },
		{ id: 'procedures', label: 'Procedures' },
		{ id: 'facilities', label: 'Facilities' },
		{ id: 'before-after', label: 'Before & After' }
	];

	return (
		<div className="container mx-auto px-4 md:px-6">
			<div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
				<h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Visual Gallery</h1>
				<p className="text-slate-500">Take a peek at our state-of-the-art facilities and real-world clinical outcomes.</p>
			</div>

			<div className="flex flex-wrap justify-center gap-3 mb-12">
				{categories.map(cat => (
					<button
						key={cat.id}
						onClick={() => setFilter(cat.id)}
						className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
							filter === cat.id 
								? 'bg-sky-600 text-white shadow-lg shadow-sky-600/20' 
								: 'bg-white text-slate-500 border border-slate-100 hover:border-sky-200'
						}`}
					>
						{cat.label}
					</button>
				))}
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
				{filteredImages.map((img) => (
					<div 
						key={img.id} 
						className="group relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500"
						onClick={() => setSelectedImg(img.url)}
					>
						<img 
							src={img.url} 
							alt={img.title} 
							className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
						/>
						<div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
							<div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
								<span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">{img.cat}</span>
								<h3 className="text-white font-bold text-lg">{img.title}</h3>
							</div>
						</div>
					</div>
				))}
			</div>

			{/* Lightbox */}
			{selectedImg && (
				<div 
					className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300"
					onClick={() => setSelectedImg(null)}
				>
					<button className="absolute top-8 right-8 text-white text-3xl hover:scale-110 transition-transform">
						<i className="fas fa-times"></i>
					</button>
					<img 
						src={selectedImg} 
						alt="Selected" 
						className="max-w-full max-h-full rounded-2xl shadow-2xl animate-in zoom-in-95 duration-300" 
					/>
				</div>
			)}
		</div>
	);
};

export default GalleryPage;