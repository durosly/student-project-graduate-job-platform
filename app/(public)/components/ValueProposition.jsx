import { CheckCircle2, Target, Zap } from "lucide-react";

export default function ValueProposition() {
	return (
		<section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
			<div className="container mx-auto px-4 md:px-6">
				<div className="max-w-3xl mx-auto text-center mb-16">
					<p className="text-blue-600 font-semibold text-lg mb-3">WHY CHOOSE FUPRE CONNECT</p>
					<h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">The Bridge Between Opportunity and Excellence</h2>
					<p className="text-xl text-gray-600">
						We're not just another job board. We're the trusted platform connecting FUPRE's talented graduates with companies seeking excellence
						and innovation.
					</p>
				</div>

				<div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
					{/* For Students */}
					<div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8 border-l-4 border-blue-500">
						<div className="flex items-center gap-4 mb-6">
							<div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
								<Target className="w-6 h-6 text-blue-600" />
							</div>
							<h3 className="text-2xl font-bold text-gray-900">For Students</h3>
						</div>
						<ul className="space-y-4">
							<li className="flex gap-3">
								<CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
								<span className="text-gray-700">
									<strong>Land Your Dream Job:</strong> Access opportunities at top companies nationwide
								</span>
							</li>
							<li className="flex gap-3">
								<CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
								<span className="text-gray-700">
									<strong>Fair & Transparent:</strong> No hidden fees, honest reviews, real experiences
								</span>
							</li>
							<li className="flex gap-3">
								<CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
								<span className="text-gray-700">
									<strong>Career Growth:</strong> Internships, graduate roles, and long-term opportunities
								</span>
							</li>
							<li className="flex gap-3">
								<CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
								<span className="text-gray-700">
									<strong>FUPRE Advantage:</strong> Trusted by companies who value our graduates
								</span>
							</li>
						</ul>
					</div>

					{/* For Companies */}
					<div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8 border-l-4 border-purple-500">
						<div className="flex items-center gap-4 mb-6">
							<div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
								<Zap className="w-6 h-6 text-purple-600" />
							</div>
							<h3 className="text-2xl font-bold text-gray-900">For Companies</h3>
						</div>
						<ul className="space-y-4">
							<li className="flex gap-3">
								<CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
								<span className="text-gray-700">
									<strong>Access Premium Talent:</strong> Recruit from Nigeria's top university
								</span>
							</li>
							<li className="flex gap-3">
								<CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
								<span className="text-gray-700">
									<strong>Faster Hiring:</strong> Pre-screened candidates reduce your time-to-hire
								</span>
							</li>
							<li className="flex gap-3">
								<CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
								<span className="text-gray-700">
									<strong>Cost Effective:</strong> Lower recruitment costs compared to traditional agencies
								</span>
							</li>
							<li className="flex gap-3">
								<CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
								<span className="text-gray-700">
									<strong>Build Your Employer Brand:</strong> Attract top talent and grow with us
								</span>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
}
