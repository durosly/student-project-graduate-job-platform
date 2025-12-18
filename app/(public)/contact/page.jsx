import Link from "next/link";

export default function ContactPage() {
	return (
		<div className="min-h-screen bg-white">
			{/* Hero Section */}
			<section className="bg-gradient-to-r from-blue-50 to-purple-50 py-20 px-4">
				<div className="max-w-4xl mx-auto text-center">
					<h1 className="text-5xl font-bold text-gray-900 mb-6">Get in Touch</h1>
					<p className="text-xl text-gray-700">Have questions? We'd love to hear from you. Contact us anytime.</p>
				</div>
			</section>

			{/* Contact Section */}
			<section className="py-20 px-4">
				<div className="max-w-6xl mx-auto">
					<div className="grid md:grid-cols-2 gap-12">
						{/* Contact Form */}
						<div>
							<h2 className="text-3xl font-bold text-gray-900 mb-8">Send us a Message</h2>
							<form className="space-y-4">
								{/* Name */}
								<div className="form-control">
									<label className="label">
										<span className="label-text font-semibold">Full Name</span>
									</label>
									<input
										type="text"
										placeholder="John Doe"
										className="input input-bordered focus:input-primary w-full"
										required
									/>
								</div>

								{/* Email */}
								<div className="form-control">
									<label className="label">
										<span className="label-text font-semibold">Email Address</span>
									</label>
									<input
										type="email"
										placeholder="john@example.com"
										className="input input-bordered focus:input-primary w-full"
										required
									/>
								</div>

								{/* Subject */}
								<div className="form-control">
									<label className="label">
										<span className="label-text font-semibold">Subject</span>
									</label>
									<input
										type="text"
										placeholder="How can we help?"
										className="input input-bordered focus:input-primary w-full"
										required
									/>
								</div>

								{/* Message */}
								<div className="form-control">
									<label className="label">
										<span className="label-text font-semibold">Message</span>
									</label>
									<textarea
										placeholder="Tell us more about your inquiry..."
										className="textarea textarea-bordered focus:textarea-primary w-full h-32"
										required></textarea>
								</div>

								{/* Submit Button */}
								<button type="submit" className="btn btn-primary w-full text-white font-semibold">
									Send Message
								</button>
							</form>
						</div>

						{/* Contact Information */}
						<div className="space-y-8">
							<h2 className="text-3xl font-bold text-gray-900">Contact Information</h2>

							{/* Email */}
							<div className="card bg-white border border-gray-200 shadow-md">
								<div className="card-body">
									<h3 className="card-title text-lg text-primary mb-2">Email</h3>
									<a href="mailto:support@fupreconnect.com" className="text-gray-700 hover:text-primary font-semibold">
										support@fupreconnect.com
									</a>
									<p className="text-sm text-gray-600 mt-2">We'll respond within 24 hours</p>
								</div>
							</div>

							{/* Phone */}
							<div className="card bg-white border border-gray-200 shadow-md">
								<div className="card-body">
									<h3 className="card-title text-lg text-primary mb-2">Phone</h3>
									<a href="tel:+234123456789" className="text-gray-700 hover:text-primary font-semibold">
										+234 (1) 234-5678
									</a>
									<p className="text-sm text-gray-600 mt-2">Monday - Friday, 9AM - 6PM WAT</p>
								</div>
							</div>

							{/* Office */}
							<div className="card bg-white border border-gray-200 shadow-md">
								<div className="card-body">
									<h3 className="card-title text-lg text-primary mb-2">Office</h3>
									<address className="text-gray-700 not-italic leading-relaxed">
										Federal University of Petroleum Resources
										<br />
										Effurun, Delta State
										<br />
										Nigeria
									</address>
								</div>
							</div>

							{/* Social Links */}
							<div className="card bg-white border border-gray-200 shadow-md">
								<div className="card-body">
									<h3 className="card-title text-lg text-primary mb-4">Follow Us</h3>
									<div className="flex gap-4">
										<a href="#" className="btn btn-circle btn-outline btn-primary btn-sm">
											<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
												<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
											</svg>
										</a>
										<a href="#" className="btn btn-circle btn-outline btn-primary btn-sm">
											<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
												<path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7s-1.1 2-5.5 2M5 21s-1-9 7-13" />
											</svg>
										</a>
										<a href="#" className="btn btn-circle btn-outline btn-primary btn-sm">
											<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
												<path d="M0 1.146C0 .513.526 0 1.175 0h21.65C23.474 0 24 .513 24 1.146v21.708C24 23.487 23.474 24 22.825 24H1.175C.526 24 0 23.487 0 22.854V1.146zM4.943 9.726v9.578H2.226V9.726h2.717zm-1.386-1.494c.926 0 1.504-.615 1.504-1.383-.017-.784-.578-1.383-1.488-1.383-.91 0-1.504.599-1.504 1.383 0 .768.578 1.383 1.472 1.383h.016zm10.906 1.494v9.578h-2.716v-4.718c0-1.185-.425-1.994-1.486-1.994-.81 0-1.291.545-1.502 1.071-.078.19-.097.456-.097.723v4.918h-2.717V9.726h2.717v1.348c.42-.648 1.173-1.569 2.852-1.569 2.08 0 3.637 1.36 3.637 4.286v5.513z" />
											</svg>
										</a>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Newsletter Section */}
			<section className="bg-base-100 py-20 px-4">
				<div className="max-w-4xl mx-auto text-center">
					<h2 className="text-3xl font-bold text-gray-900 mb-6">Subscribe to Our Newsletter</h2>
					<p className="text-lg text-gray-700 mb-8">Get the latest updates, job opportunities, and career tips delivered to your inbox.</p>
					<form className="flex gap-4 max-w-md mx-auto flex-col md:flex-row">
						<input type="email" placeholder="your@email.com" className="input input-bordered focus:input-primary flex-1" required />
						<button type="submit" className="btn btn-primary text-white font-semibold">
							Subscribe
						</button>
					</form>
				</div>
			</section>
		</div>
	);
}
