import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import AboutUs from './pages/AboutUs.jsx';
import ContactUs from './pages/ContactUs.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import PatientEducation from './pages/PatientEducation.jsx';
import Products from './pages/Products.jsx';
import ProfessionalEducation from './pages/ProfessionalEducation.jsx';
import Research from './pages/Research.jsx';
import SiteMap from './pages/SiteMap.jsx';

const App = () => {
	return (
		<Router>
			<div className="flex flex-col min-h-screen bg-slate-50">
				<Header />
				<main className="flex-1 pt-20 pb-8">
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/about" element={<AboutUs />} />
						<Route path="/contact" element={<ContactUs />} />
						<Route path="/gallery" element={<GalleryPage />} />
						<Route path="/patient-education" element={<PatientEducation />} />
						<Route path="/products" element={<Products />} />
						<Route path="/professional-education" element={<ProfessionalEducation />} />
						<Route path="/research" element={<Research />} />
						<Route path="/sitemap" element={<SiteMap />} />
					</Routes>
				</main>
				<Footer />
			</div>
		</Router>
	);
};

export default App;