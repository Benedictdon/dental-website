import React, { useState } from 'react';

const ContactUs = () => {
	const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
	const [status, setStatus] = useState('idle');

	const handleSubmit = (e) => {
		e.preventDefault();
		setStatus('submitting');
		// Simulate API call
		setTimeout(() => {
			setStatus('success');
			setFormData({ name: '', email: '', subject: '', message: '' });
		}, 1500);
	};

	return (
		<div className="container mx-auto px-4 md:px-6">
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
				<div className="space-y-12">
					<div className="space-y-4">
						<h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">Get in Touch</h1>
						<p className="text-lg text-slate-500 leading-relaxed">
							Have questions about our professional courses, products, or need to schedule a consultation? Our team is here to help.
						</p>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
						<div className="p-8 bg-sky-50 rounded-3xl space-y-4">
							<div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center text-xl">
								<i className="fas fa-phone-alt"></i>
							</div>
							<div>
								<h3 className="font-bold text-slate-900">Phone Support</h3>
								<p className="text-sm text-sky-700/70">Mon-Fri: 9am - 6pm</p>
								<p className="font-bold text-sky-600 mt-2">+1 (555) 123-4567</p>
							</div>
						</div>
						<div className="p-8 bg-emerald-50 rounded-3xl space-y-4">
							<div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center text-xl">
								<i className="fas fa-envelope"></i>
							</div>
							<div>
								<h3 className="font-bold text-slate-900">Email Address</h3>
								<p className="text-sm text-emerald-700/70">Support within 24h</p>
								<p className="font-bold text-emerald-600 mt-2">hello@bellevilledental.com</p>
							</div>
						</div>
						<div className="p-8 bg-indigo-50 rounded-3xl space-y-4 col-span-1 sm:col-span-2">
							<div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-xl">
								<i className="fas fa-map-marker-alt"></i>
							</div>
							<div>
								<h3 className="font-bold text-slate-900">Global Headquarters</h3>
								<p className="text-sm text-indigo-700/70">123 Dental Plaza, Medical District, NY 10001, USA</p>
							</div>
						</div>
					</div>
				</div>

				<div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
					{status === 'success' ? (
						<div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20">
							<div className="w-24 h-24 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center text-4xl animate-bounce">
								<i className="fas fa-check"></i>
							</div>
							<h2 className="text-3xl font-bold text-slate-900">Message Sent!</h2>
							<p className="text-slate-500">Thank you for reaching out. One of our specialists will contact you shortly.</p>
							<button 
								onClick={() => setStatus('idle')}
								className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-sky-600 transition-colors"
							>
								Send Another
							</button>
						</div>
					) : (
						<form onSubmit={handleSubmit} className="space-y-6">
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
								<div className="space-y-2">
									<label className="text-sm font-bold text-slate-700 ml-2">Full Name</label>
									<input 
										required
										type="text" 
										placeholder="John Doe"
										className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/20"
										value={formData.name}
										onChange={(e) => setFormData({...formData, name: e.target.value})}
									/>
								</div>
								<div className="space-y-2">
									<label className="text-sm font-bold text-slate-700 ml-2">Email Address</label>
									<input 
										required
										type="email" 
										placeholder="john@example.com"
										className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/20"
										value={formData.email}
										onChange={(e) => setFormData({...formData, email: e.target.value})}
									/>
								</div>
							</div>
							<div className="space-y-2">
								<label className="text-sm font-bold text-slate-700 ml-2">Subject</label>
								<select 
									className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/20"
									value={formData.subject}
									onChange={(e) => setFormData({...formData, subject: e.target.value})}
								>
									<option value="">Select a topic</option>
									<option value="appointment">Book Appointment</option>
									<option value="product">Product Inquiry</option>
									<option value="education">Professional Courses</option>
									<option value="other">General Question</option>
								</select>
							</div>
							<div className="space-y-2">
								<label className="text-sm font-bold text-slate-700 ml-2">Message</label>
								<textarea 
									required
									rows={5}
									placeholder="How can we help you?"
									className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 resize-none"
									value={formData.message}
									onChange={(e) => setFormData({...formData, message: e.target.value})}
								></textarea>
							</div>
							<button 
								disabled={status === 'submitting'}
								className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white py-5 rounded-2xl font-bold transition-all shadow-xl shadow-sky-500/20 flex items-center justify-center space-x-2"
							>
								{status === 'submitting' ? (
									<i className="fas fa-spinner fa-spin"></i>
								) : (
									<>
										<span>Send Message</span>
										<i className="fas fa-paper-plane text-sm"></i>
									</>
								)}
							</button>
						</form>
					)}
				</div>
			</div>
		</div>
	);
};

export default ContactUs;