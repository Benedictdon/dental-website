import React, { useState } from 'react';

const StarRating = ({ rating, count, onRate, size = 'md', readonly = false }) => {
	const [hover, setHover] = useState(0);

	const starSizeClasses = {
		sm: 'text-sm',
		md: 'text-base',
		lg: 'text-xl'
	};

	return (
		<div className="flex items-center space-x-1">
			<div className="flex">
				{[1, 2, 3, 4, 5].map((star) => (
					<button
						key={star}
						type="button"
						disabled={readonly}
						className={`${starSizeClasses[size]} transition-colors duration-200 ${
							star <= (hover || rating) ? 'text-amber-400' : 'text-slate-200'
						} ${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'}`}
						onMouseEnter={() => !readonly && setHover(star)}
						onMouseLeave={() => !readonly && setHover(0)}
						onClick={() => !readonly && onRate && onRate(star)}
					>
						<i className={`fa${star <= (hover || rating) ? 's' : 'r'} fa-star`}></i>
					</button>
				))}
			</div>
			{count !== undefined && (
				<span className="text-xs text-slate-400 font-medium ml-1">({count})</span>
			)}
		</div>
	);
};

export default StarRating;