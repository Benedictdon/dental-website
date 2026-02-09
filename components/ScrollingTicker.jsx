import React, { useState, useEffect } from 'react';
import { useGeolocation } from '../hooks/useGeolocation';
import { DENTAL_TIPS } from '../constants.jsx';

const ScrollingTicker = () => {
	const [time, setTime] = useState(new Date());
	const geo = useGeolocation();

	useEffect(() => {
		const timer = setInterval(() => setTime(new Date()), 1000);
		return () => clearInterval(timer);
	}, []);

	const formattedTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
	const formattedDate = time.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

	const tickerContent = [
		`\u23F0 ${formattedDate}, ${formattedTime}`,
		`\uD83D\uDCCD ${geo.city}${geo.country ? ', ' + geo.country : ''}`,
		...DENTAL_TIPS.map(tip => `\uD83E\uDDB7 Tip: ${tip}`),
		"\uD83D\uDCE2 Announcement: Free checkup for children under 5 every Sunday!",
		"\u2728 Professional Tip: Flossing daily can extend your life expectancy by up to 6 years!"
	].join(' | ');

	return (
		<div className="bg-sky-900 text-sky-100 py-1 overflow-hidden border-t border-sky-800/50">
			<div className="animate-ticker">
				<span className="px-4 text-xs font-medium uppercase tracking-wider opacity-90">
					{tickerContent} — {tickerContent}
				</span>
			</div>
		</div>
	);
};

export default ScrollingTicker;