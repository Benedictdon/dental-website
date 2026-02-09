import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { PRODUCT_CATEGORIES } from '../constants.jsx';

const Products = () => {
	const [products, setProducts] = useState([]);
	const [filteredProducts, setFilteredProducts] = useState([]);
	const [activeCategory, setActiveCategory] = useState('All Products');
	const [searchQuery, setSearchQuery] = useState('');
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		import('../data/products.json').then(data => {
			setProducts(data.default);
			setFilteredProducts(data.default);
			setLoading(false);
		});
	}, []);

	useEffect(() => {
		let result = products;
    
		if (activeCategory !== 'All Products') {
			result = result.filter(p => p.category === activeCategory);
		}
    
		if (searchQuery) {
			result = result.filter(p => 
				p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
				p.description.toLowerCase().includes(searchQuery.toLowerCase())
			);
		}
    
		setFilteredProducts(result);
	}, [activeCategory, searchQuery, products]);

	return (
		<div className="container mx-auto px-4 md:px-6">
			<div className="mb-12 space-y-6">
				<div className="max-w-2xl">
					<h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Dental Product Catalog</h1>
					<p className="text-slate-500 text-lg leading-relaxed">
						Professional-grade dental products curated by our faculty. From advanced sonic brushes to eco-friendly essentials.
					</p>
				</div>

				<div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
					<div className="flex overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide space-x-2">
						{PRODUCT_CATEGORIES.map(cat => (
							<button
								key={cat}
								onClick={() => setActiveCategory(cat)}
								className={`px-5 py-2.5 rounded-2xl text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
									activeCategory === cat 
										? 'bg-sky-600 text-white shadow-lg shadow-sky-600/20' 
										: 'text-slate-500 hover:bg-slate-50 hover:text-sky-600'
								}`}
							>
								{cat}
							</button>
						))}
					</div>
          
					<div className="relative w-full md:w-80">
						<i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
						<input 
							type="text" 
							placeholder="Search products..."
							className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all"
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
						/>
					</div>
				</div>
			</div>

			{loading ? (
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
					{[1,2,3,4,5,6,7,8].map(i => (
						<div key={i} className="h-96 bg-white animate-pulse rounded-3xl border border-slate-100 p-4">
							<div className="h-2/3 bg-slate-50 rounded-2xl mb-4"></div>
							<div className="h-4 bg-slate-50 rounded w-2/3 mb-2"></div>
							<div className="h-4 bg-slate-50 rounded w-full"></div>
						</div>
					))}
				</div>
			) : (
				<>
					{filteredProducts.length > 0 ? (
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
							{filteredProducts.map(product => (
								<ProductCard key={product.id} product={product} />
							))}
						</div>
					) : (
						<div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
							<div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300 text-4xl">
								<i className="fas fa-search"></i>
							</div>
							<h3 className="text-2xl font-bold text-slate-800 mb-2">No products found</h3>
							<p className="text-slate-500">Try adjusting your filters or search terms.</p>
							<button 
								onClick={() => { setActiveCategory('All Products'); setSearchQuery(''); }}
								className="mt-6 text-sky-600 font-bold hover:underline"
							>
								Clear all filters
							</button>
						</div>
					)}
				</>
			)}
		</div>
	);
};

export default Products;