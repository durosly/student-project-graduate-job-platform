export default function PrivacyPolicyPage() {
	return (
		<div className="min-h-screen bg-white">
			{/* Hero Section */}
			<section className="bg-gradient-to-r from-blue-50 to-purple-50 py-20 px-4">
				<div className="max-w-4xl mx-auto">
					<h1 className="text-5xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
					<p className="text-gray-600">Last updated: December 2024</p>
				</div>
			</section>

			{/* Content */}
			<section className="py-20 px-4">
				<div className="max-w-4xl mx-auto prose prose-lg max-w-none">
					<div className="space-y-8 text-gray-700">
						<div>
							<h2 className="text-3xl font-bold text-gray-900 mb-4">1. Introduction</h2>
							<p className="leading-relaxed">
								FUPRE Connect ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
							</p>
						</div>

						<div>
							<h2 className="text-3xl font-bold text-gray-900 mb-4">2. Information We Collect</h2>
							<p className="mb-4 leading-relaxed">We may collect information about you in a variety of ways:</p>
							<ul className="list-disc list-inside space-y-2 ml-4">
								<li>Information you provide directly (name, email, phone, resume)</li>
								<li>Automatically collected information (IP address, browser type, pages visited)</li>
								<li>Information from cookies and similar tracking technologies</li>
								<li>Information from third-party services (Google, GitHub)</li>
							</ul>
						</div>

						<div>
							<h2 className="text-3xl font-bold text-gray-900 mb-4">3. Use of Your Information</h2>
							<p className="mb-4 leading-relaxed">We use the information we collect to:</p>
							<ul className="list-disc list-inside space-y-2 ml-4">
								<li>Create and manage your account</li>
								<li>Provide and improve our services</li>
								<li>Send you service-related announcements</li>
								<li>Respond to your inquiries and requests</li>
								<li>Analyze usage patterns and trends</li>
								<li>Comply with legal obligations</li>
							</ul>
						</div>

						<div>
							<h2 className="text-3xl font-bold text-gray-900 mb-4">4. Disclosure of Your Information</h2>
							<p className="leading-relaxed">
								We do not sell, trade, or rent your personal information to third parties. We may share information with service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.
							</p>
						</div>

						<div>
							<h2 className="text-3xl font-bold text-gray-900 mb-4">5. Security of Your Information</h2>
							<p className="leading-relaxed">
								We use administrative, technical, and physical security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.
							</p>
						</div>

						<div>
							<h2 className="text-3xl font-bold text-gray-900 mb-4">6. Your Rights</h2>
							<p className="mb-4 leading-relaxed">You have the right to:</p>
							<ul className="list-disc list-inside space-y-2 ml-4">
								<li>Access your personal information</li>
								<li>Correct inaccurate data</li>
								<li>Request deletion of your data</li>
								<li>Opt-out of marketing communications</li>
							</ul>
						</div>

						<div>
							<h2 className="text-3xl font-bold text-gray-900 mb-4">7. Contact Us</h2>
							<p className="leading-relaxed">
								If you have questions about this Privacy Policy, please contact us at support@fupreconnect.com or write to us at Federal University of Petroleum Resources, Effurun, Delta State, Nigeria.
							</p>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
