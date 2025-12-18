import { ArrowRight } from "lucide-react";

const steps = [
	{
		number: "01",
		title: "Create Your Profile",
		description: "Sign up in 60 seconds. Add your skills, experience, and career goals. Let companies discover you.",
		highlight: "Fast & Simple",
	},
	{
		number: "02",
		title: "Explore Opportunities",
		description: "Browse curated job listings. Get personalized recommendations based on your profile and preferences.",
		highlight: "Tailored Matches",
	},
	{
		number: "03",
		title: "Apply & Connect",
		description: "Apply with one click. Chat directly with recruiters. Show them why you're the perfect fit.",
		highlight: "Direct Connection",
	},
	{
		number: "04",
		title: "Land Your Dream Role",
		description: "Ace the interview with our preparation resources. Start your career journey with confidence.",
		highlight: "Success Ready",
	},
];

export default function HowItWorks() {
	return (
		<section className="py-20 md:py-28 bg-gradient-to-b from-gray-900 via-blue-900 to-purple-900 text-white">
			<div className="container mx-auto px-4 md:px-6">
				<div className="max-w-3xl mx-auto text-center mb-16">
					<p className="text-blue-300 font-semibold text-lg mb-3">HOW IT WORKS</p>
					<h2 className="text-4xl md:text-5xl font-bold mb-6">Your Path to Success in 4 Steps</h2>
					<p className="text-xl text-gray-300">
						Whether you're a student seeking your first opportunity or a company looking for talent, we've made the process simple and
						effective.
					</p>
				</div>

				<div className="max-w-5xl mx-auto">
					<div className="grid md:grid-cols-4 gap-6 relative">
						{/* Connection lines - desktop only */}
						<div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-30"></div>

						{steps.map((step, index) => (
							<div key={index} className="relative">
								<div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all">
									{/* Step number */}
									<div className="flex items-center gap-3 mb-4">
										<div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
											{step.number}
										</div>
										<span className="text-xs font-semibold bg-blue-500/30 text-blue-200 px-3 py-1 rounded-full whitespace-nowrap">
											{step.highlight}
										</span>
									</div>

									<h3 className="text-lg font-bold mb-2">{step.title}</h3>
									<p className="text-gray-300 text-sm leading-relaxed">{step.description}</p>
								</div>

								{/* Arrow for mobile */}
								{index < steps.length - 1 && (
									<div className="md:hidden flex justify-center my-4">
										<ArrowRight className="w-5 h-5 text-blue-400 rotate-90" />
									</div>
								)}
							</div>
						))}
					</div>
				</div>

				{/* Bottom CTA */}
				<div className="mt-16 text-center">
					<p className="text-gray-300 mb-6">Ready to get started?</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<button className="btn btn-lg bg-white text-blue-900 hover:bg-blue-50 border-0 font-bold">
							Start as Student
							<ArrowRight className="w-5 h-5" />
						</button>
						<button className="btn btn-lg btn-outline text-white border-white hover:bg-white/10">
							Start as Company
							<ArrowRight className="w-5 h-5" />
						</button>
					</div>
				</div>
			</div>
		</section>
	);
}
