import React from 'react';
import StarRating from './StarRating';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ProductCard = ({ product }) => {
	// We use local storage to simulate updated ratings per user
	const [userRating, setUserRating] = useLocalStorage(`rating_prod_${product.id}`, 0);
  
	const allRatings = userRating > 0 ? [...product.ratings, userRating] : product.ratings;
	const averageRating = allRatings.length > 0 
		? allRatings.reduce((a, b) => a + b, 0) / allRatings.length 
		: 0;

	return (
		<div className="group bg-white rounded-2xl border border-slate-100 p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
			<div className="relative aspect-square mb-4 bg-slate-50 rounded-xl overflow-hidden">
				<img 
					src={product.image} 
					alt={product.name}
					className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
				/>
				<div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold text-sky-600 uppercase tracking-wider border border-sky-100">
					{product.category}
				</div>
			</div>
      
			<div className="flex-grow">
				<h3 className="font-bold text-slate-900 mb-1 group-hover:text-sky-600 transition-colors line-clamp-1">
					{product.name}
				</h3>
				<p className="text-xs text-slate-500 mb-3 line-clamp-2 leading-relaxed">
					{product.description}
				</p>
			</div>

			<div className="mt-auto pt-4 border-t border-slate-50 space-y-3">
				<div className="flex items-center justify-between">
					<span className="text-lg font-bold text-slate-900">${product.price.toFixed(2)}</span>
					<StarRating 
						rating={Math.round(averageRating)} 
						count={allRatings.length} 
						onRate={(r) => setUserRating(r)}
						size="sm"
					/>
				</div>
        
				<button className="w-full bg-slate-900 hover:bg-sky-600 text-white py-2 rounded-xl text-sm font-semibold transition-colors duration-300 flex items-center justify-center space-x-2">
					<i className="fas fa-cart-plus text-xs"></i>
					<span>Add to Cart</span>
				</button>
			</div>
		</div>
	);
};

export default ProductCard;