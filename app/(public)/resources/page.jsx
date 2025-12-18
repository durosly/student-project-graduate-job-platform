import Link from "next/link";

export default function ResourcesPage() {
	const resources = [
		{
			title: "Resume Building Guide",
			description: "Learn how to create a compelling resume that stands out to employers",
			category: "Career Tips",
			icon: "📄",
		},
		{
			title: "Interview Preparation",
			description: "Master the most common interview questions and techniques",
			category: "Interview Prep",
			icon: "🎤",
		},
		{
			title: "LinkedIn Optimization",
			description: "Boost your LinkedIn profile to attract recruiters",
			category: "Social Media",
			icon: "💼",
		},
		{
			title: "Salary Negotiation",
			description: "Negotiate your salary with confidence",
			category: "Career Tips",
			icon: "💰",
		},
		{
			title: "Cover Letter Template",
			description: "Download our professional cover letter templates",
			category: "Templates",
			icon: "✉️",
		},
		{
			title: "Portfolio Showcase",
			description: "Create a portfolio that showcases your best work",
			category: "Career Tips",
			icon: "🎨",
		},
		{
			title: "Industry Trends 2024",
			description: "Stay updated with the latest industry trends and insights",
			category: "Market Research",
			icon: "📈",
		},
		{
			title: "Networking Guide",
			description: "Build meaningful professional relationships",
			category: "Networking",
			icon: "🤝",
		},
		{
			title: "Skill Development",
			description: "Discover courses and resources to develop in-demand skills",
			category: "Learning",
			icon: "🎓",
		},
	];

	const categories = ["All", "Career Tips", "Interview Prep", "Templates", "Social Media", "Market Research", "Networking", "Learning"];

	return (
		<div className="min-h-screen bg-white">
			{/* Hero Section */}
			<section className="bg-gradient-to-r from-blue-50 to-purple-50 py-20 px-4">
				<div className="max-w-4xl mx-auto text-center">
					<h1 className="text-5xl font-bold text-gray-900 mb-6">Career Resources</h1>
					<p className="text-xl text-gray-700">Everything you need to succeed in your career journey</p>
				</div>
			</section>

			{/* Filter Section */}
			<section className="py-12 px-4">
				<div className="max-w-6xl mx-auto">
					<div className="flex flex-wrap gap-2 justify-center">
						{categories.map((cat, idx) => (
							<button key={idx} className={`btn btn-sm ${idx === 0 ? "btn-primary text-white" : "btn-outline btn-primary"}`}>
								{cat}
							</button>
						))}
					</div>
				</div>
			</section>

			{/* Resources Grid */}
			<section className="py-12 px-4">
				<div className="max-w-6xl mx-auto">
					<div className="grid md:grid-cols-3 gap-6">
						{resources.map((resource, idx) => (
							<div key={idx} className="card bg-white border border-gray-200 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
								<div className="card-body">
									<div className="text-4xl mb-4">{resource.icon}</div>
									<h3 className="card-title text-gray-900">{resource.title}</h3>
									<p className="text-gray-600 text-sm">{resource.description}</p>
									<div className="card-actions justify-between items-center mt-4">
										<span className="badge badge-outline badge-primary">{resource.category}</span>
										<button className="btn btn-sm btn-ghost text-primary">View →</button>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Featured Resource */}
			<section className="bg-base-100 py-20 px-4">
				<div className="max-w-6xl mx-auto">
					<div className="grid md:grid-cols-2 gap-12 items-center">
						<div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl p-12 h-64 flex items-center justify-center">
							<div className="text-center">
								<div className="text-6xl mb-4">🚀</div>
								<p className="text-xl font-bold text-gray-900">Career Accelerator</p>
								<p className="text-gray-700 text-sm mt-2">30-day intensive program</p>
							</div>
						</div>
						<div>
							<h2 className="text-4xl font-bold text-gray-900 mb-6">Featured: Career Accelerator Program</h2>
							<p className="text-gray-700 text-lg leading-relaxed mb-6">
								Our exclusive 30-day program is designed to help you land your dream job. Learn directly from industry experts,
								practice interview skills, and get personalized feedback.
							</p>
							<ul className="space-y-3 mb-8">
								<li className="flex items-center gap-3">
									<svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
										<path
											fillRule="evenodd"
											d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
											clipRule="evenodd"
										/>
									</svg>
									<span className="text-gray-700">Live workshops twice a week</span>
								</li>
								<li className="flex items-center gap-3">
									<svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
										<path
											fillRule="evenodd"
											d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
											clipRule="evenodd"
										/>
									</svg>
									<span className="text-gray-700">1-on-1 career coaching</span>
								</li>
								<li className="flex items-center gap-3">
									<svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
										<path
											fillRule="evenodd"
											d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
											clipRule="evenodd"
										/>
									</svg>
									<span className="text-gray-700">Mock interviews and feedback</span>
								</li>
								<li className="flex items-center gap-3">
									<svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
										<path
											fillRule="evenodd"
											d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
											clipRule="evenodd"
										/>
									</svg>
									<span className="text-gray-700">Lifetime access to resources</span>
								</li>
							</ul>
							<button className="btn btn-primary text-white font-semibold">Enroll Now</button>
						</div>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20 px-4 text-white">
				<div className="max-w-4xl mx-auto text-center">
					<h2 className="text-4xl font-bold mb-6">Start Learning Today</h2>
					<p className="text-xl mb-8 text-blue-100">Access all resources for free as a FUPRE Connect member</p>
					<Link href="/auth/signup" className="btn btn-light text-primary font-semibold">
						Get Started
					</Link>
				</div>
			</section>
		</div>
	);
}
