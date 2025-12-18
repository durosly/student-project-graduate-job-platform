import Link from "next/link";

export default function FeaturesPage() {
	const features = [
		{
			title: "Smart Job Matching",
			description: "AI-powered recommendations that match your skills with the right opportunities",
			icon: "🎯",
		},
		{
			title: "Profile Building",
			description: "Create a comprehensive profile showcasing your skills, experience, and achievements",
			icon: "📋",
		},
		{
			title: "Application Tracking",
			description: "Track all your applications in one place with real-time updates",
			icon: "📊",
		},
		{
			title: "Interview Preparation",
			description: "Access resources, guides, and mock interviews to prepare for success",
			icon: "🎓",
		},
		{
			title: "Networking Tools",
			description: "Connect with other professionals, mentors, and industry experts",
			icon: "🤝",
		},
		{
			title: "Career Resources",
			description: "Comprehensive guides, templates, and tips for career growth",
			icon: "📚",
		},
		{
			title: "Employer Dashboard",
			description: "Manage postings, review applicants, and hire top talent efficiently",
			icon: "💼",
		},
		{
			title: "Analytics & Insights",
			description: "Data-driven insights to optimize your hiring and recruitment process",
			icon: "📈",
		},
		{
			title: "24/7 Support",
			description: "Get help whenever you need it with our responsive support team",
			icon: "💬",
		},
	];

	return (
		<div className="min-h-screen bg-white">
			{/* Hero Section */}
			<section className="bg-gradient-to-r from-blue-50 to-purple-50 py-20 px-4">
				<div className="max-w-4xl mx-auto text-center">
					<h1 className="text-5xl font-bold text-gray-900 mb-6">Powerful Features for Success</h1>
					<p className="text-xl text-gray-700">Everything you need to advance your career or find the right talent</p>
				</div>
			</section>

			{/* Features Grid */}
			<section className="py-20 px-4">
				<div className="max-w-6xl mx-auto">
					<div className="grid md:grid-cols-3 gap-8">
						{features.map((feature, idx) => (
							<div key={idx} className="card bg-white border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
								<div className="card-body">
									<div className="text-5xl mb-4">{feature.icon}</div>
									<h3 className="card-title text-lg text-gray-900">{feature.title}</h3>
									<p className="text-gray-600">{feature.description}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Detailed Features Section */}
			<section className="bg-base-100 py-20 px-4">
				<div className="max-w-4xl mx-auto">
					<h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Why Choose FUPRE Connect?</h2>

					<div className="space-y-12">
						{/* Feature 1 */}
						<div className="flex flex-col md:flex-row gap-8 items-center">
							<div className="flex-1 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-8 h-64 flex items-center justify-center">
								<div className="text-6xl">🚀</div>
							</div>
							<div className="flex-1">
								<h3 className="text-2xl font-bold text-gray-900 mb-4">Fast & Reliable</h3>
								<p className="text-gray-700 leading-relaxed">
									Our platform is built on cutting-edge technology to ensure speed and reliability. Get matched with
									opportunities faster and manage your applications effortlessly.
								</p>
							</div>
						</div>

						{/* Feature 2 */}
						<div className="flex flex-col md:flex-row-reverse gap-8 items-center">
							<div className="flex-1 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-8 h-64 flex items-center justify-center">
								<div className="text-6xl">🔒</div>
							</div>
							<div className="flex-1">
								<h3 className="text-2xl font-bold text-gray-900 mb-4">Secure & Private</h3>
								<p className="text-gray-700 leading-relaxed">
									Your data security is our top priority. We use enterprise-grade encryption and follow best practices to
									protect your personal information.
								</p>
							</div>
						</div>

						{/* Feature 3 */}
						<div className="flex flex-col md:flex-row gap-8 items-center">
							<div className="flex-1 bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl p-8 h-64 flex items-center justify-center">
								<div className="text-6xl">👥</div>
							</div>
							<div className="flex-1">
								<h3 className="text-2xl font-bold text-gray-900 mb-4">Community-Driven</h3>
								<p className="text-gray-700 leading-relaxed">
									Join a vibrant community of graduates and employers. Network, share experiences, and grow together with
									thousands of professionals.
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Comparison Table */}
			<section className="py-20 px-4">
				<div className="max-w-6xl mx-auto">
					<h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Compare Plans</h2>
					<div className="overflow-x-auto">
						<table className="table table-sm md:table-md w-full">
							<thead>
								<tr className="bg-gradient-to-r from-blue-100 to-purple-100">
									<th className="text-gray-900">Feature</th>
									<th className="text-center text-primary">Free</th>
									<th className="text-center text-primary">Pro</th>
									<th className="text-center text-primary">Enterprise</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>Job Matching</td>
									<td className="text-center">✓</td>
									<td className="text-center">✓</td>
									<td className="text-center">✓</td>
								</tr>
								<tr>
									<td>Profile Building</td>
									<td className="text-center">✓</td>
									<td className="text-center">✓</td>
									<td className="text-center">✓</td>
								</tr>
								<tr>
									<td>Application Tracking</td>
									<td className="text-center">Limited</td>
									<td className="text-center">✓</td>
									<td className="text-center">✓</td>
								</tr>
								<tr>
									<td>Interview Prep</td>
									<td className="text-center">-</td>
									<td className="text-center">✓</td>
									<td className="text-center">✓</td>
								</tr>
								<tr>
									<td>Priority Support</td>
									<td className="text-center">-</td>
									<td className="text-center">-</td>
									<td className="text-center">✓</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20 px-4 text-white">
				<div className="max-w-4xl mx-auto text-center">
					<h2 className="text-4xl font-bold mb-6">Ready to Unlock These Features?</h2>
					<p className="text-xl mb-8 text-blue-100">Start your journey with FUPRE Connect today</p>
					<Link href="/auth/signup" className="btn btn-light text-primary font-semibold">
						Get Started Free
					</Link>
				</div>
			</section>
		</div>
	);
}
