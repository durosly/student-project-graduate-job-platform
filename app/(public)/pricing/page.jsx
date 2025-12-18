import Link from "next/link";

export default function PricingPage() {
	const plans = [
		{
			name: "Free",
			price: "0",
			description: "Perfect for getting started",
			features: ["Job Matching", "Basic Profile", "Up to 5 Applications", "Email Support", "Access to Resources"],
			highlighted: false,
		},
		{
			name: "Professional",
			price: "99",
			description: "For serious job seekers",
			features: [
				"Everything in Free",
				"Unlimited Applications",
				"Advanced Profile",
				"Interview Prep Resources",
				"Application Tracking",
				"Priority Support",
				"Networking Tools",
			],
			highlighted: true,
		},
		{
			name: "Enterprise",
			price: "Custom",
			description: "For teams and organizations",
			features: [
				"Everything in Professional",
				"Team Management",
				"Advanced Analytics",
				"Custom Integration",
				"Dedicated Account Manager",
				"24/7 Priority Support",
				"Custom Features",
			],
			highlighted: false,
		},
	];

	return (
		<div className="min-h-screen bg-white">
			{/* Hero Section */}
			<section className="bg-gradient-to-r from-blue-50 to-purple-50 py-20 px-4">
				<div className="max-w-4xl mx-auto text-center">
					<h1 className="text-5xl font-bold text-gray-900 mb-6">Simple, Transparent Pricing</h1>
					<p className="text-xl text-gray-700">Choose the plan that works best for you. Always flexible, always fair.</p>
				</div>
			</section>

			{/* Pricing Cards */}
			<section className="py-20 px-4">
				<div className="max-w-6xl mx-auto">
					<div className="grid md:grid-cols-3 gap-8">
						{plans.map((plan, idx) => (
							<div
								key={idx}
								className={`card shadow-lg border-2 transition-transform hover:scale-105 ${
									plan.highlighted
										? "border-primary bg-gradient-to-br from-blue-50 to-purple-50 md:scale-105"
										: "border-gray-200 bg-white"
								}`}>
								<div className="card-body">
									{plan.highlighted && <div className="badge badge-primary mb-2 w-fit">Most Popular</div>}

									<h2 className="card-title text-2xl text-gray-900">{plan.name}</h2>
									<p className="text-gray-600 text-sm mb-4">{plan.description}</p>

									<div className="my-6">
										<span className="text-5xl font-bold text-primary">${plan.price}</span>
										<span className="text-gray-600">{plan.price !== "Custom" && "/month"}</span>
									</div>

									<button
										className={`btn w-full mb-6 ${
											plan.highlighted ? "btn-primary text-white" : "btn-outline btn-primary"
										}`}>
										{plan.price === "Custom" ? "Contact Sales" : "Get Started"}
									</button>

									<div className="space-y-3">
										{plan.features.map((feature, fidx) => (
											<div key={fidx} className="flex items-start gap-3">
												<svg
													className="w-5 h-5 text-success flex-shrink-0 mt-0.5"
													fill="currentColor"
													viewBox="0 0 20 20">
													<path
														fillRule="evenodd"
														d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
														clipRule="evenodd"
													/>
												</svg>
												<span className="text-gray-700 text-sm">{feature}</span>
											</div>
										))}
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* FAQ Section */}
			<section className="bg-base-100 py-20 px-4">
				<div className="max-w-4xl mx-auto">
					<h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Frequently Asked Questions</h2>

					<div className="space-y-4">
						{[
							{
								q: "Can I change my plan anytime?",
								a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.",
							},
							{
								q: "Is there a free trial?",
								a: "Yes! Our Free plan includes all the basics. Upgrade to Professional anytime to access advanced features.",
							},
							{
								q: "What payment methods do you accept?",
								a: "We accept all major credit cards, debit cards, and digital payment methods for your convenience.",
							},
							{
								q: "Do you offer refunds?",
								a: "Yes, we offer a 30-day money-back guarantee if you're not satisfied with our service.",
							},
						].map((item, idx) => (
							<div key={idx} className="collapse collapse-plus bg-white border border-gray-200">
								<input type="radio" name="faq" />
								<div className="collapse-title text-lg font-semibold text-gray-900">{item.q}</div>
								<div className="collapse-content">
									<p className="text-gray-700">{item.a}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20 px-4 text-white">
				<div className="max-w-4xl mx-auto text-center">
					<h2 className="text-4xl font-bold mb-6">Start Your Journey Today</h2>
					<p className="text-xl mb-8 text-blue-100">Join thousands of professionals already using FUPRE Connect</p>
					<Link href="/auth/signup" className="btn btn-light text-primary font-semibold">
						Get Started Free
					</Link>
				</div>
			</section>
		</div>
	);
}
