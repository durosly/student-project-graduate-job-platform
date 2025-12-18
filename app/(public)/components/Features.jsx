import { Search, FileText, Send, Award } from "lucide-react";

const features = [
	{
		icon: Search,
		title: "Smart Job Discovery",
		description: "AI-powered recommendations match your skills with perfect opportunities tailored just for you.",
		color: "bg-blue-500",
	},
	{
		icon: FileText,
		title: "One-Click Application",
		description: "Apply to multiple positions with your profile. Streamlined applications mean faster responses.",
		color: "bg-purple-500",
	},
	{
		icon: Send,
		title: "Real-Time Communication",
		description: "Direct messaging with recruiters. No delays. No confusion. Just pure opportunity.",
		color: "bg-pink-500",
	},
	{
		icon: Award,
		title: "Verified Reviews & Ratings",
		description: "Honest insights from current employees. Make informed decisions about where you work.",
		color: "bg-green-500",
	},
	{
		icon: Search,
		title: "Advanced Recruiter Tools",
		description: "Filter, rank, and manage candidates effortlessly. Get your team assembled in days, not months.",
		color: "bg-indigo-500",
	},
	{
		icon: FileText,
		title: "Career Resources",
		description: "Interview prep, resume tips, and career guides. We help you succeed at every stage.",
		color: "bg-orange-500",
	},
];

export default function Features() {
	return (
		<section className="py-20 md:py-28 bg-white">
			<div className="container mx-auto px-4 md:px-6">
				<div className="max-w-3xl mx-auto text-center mb-16">
					<p className="text-blue-600 font-semibold text-lg mb-3">POWERFUL FEATURES</p>
					<h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Everything You Need to Succeed</h2>
					<p className="text-xl text-gray-600">
						Designed for both job seekers and employers. Powerful tools that make hiring and job hunting effortless.
					</p>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
					{features.map((feature, index) => {
						const Icon = feature.icon;
						return (
							<div
								key={index}
								className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
								<div
									className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
									<Icon className="w-6 h-6" />
								</div>
								<h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
								<p className="text-gray-600 leading-relaxed">{feature.description}</p>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
