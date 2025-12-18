import { ArrowRight, Zap } from "lucide-react";
import Link from "next/link";

export default function CTA() {
	return (
		<section className="py-20 md:py-28 bg-white">
			<div className="container mx-auto px-4 md:px-6">
				<div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-12 md:p-20 text-white relative overflow-hidden">
					{/* Decorative elements */}
					<div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
					<div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -ml-40 -mb-40"></div>

					<div className="relative z-10 max-w-3xl mx-auto text-center">
						<div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full mb-6">
							<Zap className="w-4 h-4" />
							<span className="text-sm font-semibold">LIMITED TIME OFFER</span>
						</div>

						<h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Your Future Starts Today</h2>

						<p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
							Join the platform that's changing how graduates get hired and companies build their teams. Be part of the FUPRE Connect
							revolution.
						</p>

						{/* Two-column stats */}
						<div className="grid md:grid-cols-2 gap-8 mb-12 bg-white/10 backdrop-blur rounded-xl p-8">
							<div className="text-left">
								<p className="text-2xl font-bold mb-2">For Students</p>
								<p className="text-blue-100 mb-4">Get your perfect job match in weeks, not months.</p>
								<ul className="space-y-2 text-sm text-blue-50">
									<li>✓ 1000+ active job listings</li>
									<li>✓ AI-powered recommendations</li>
									<li>✓ Free career resources</li>
									<li>✓ Direct company communication</li>
								</ul>
							</div>
							<div className="text-left">
								<p className="text-2xl font-bold mb-2">For Companies</p>
								<p className="text-blue-100 mb-4">Hire top talent 3x faster than traditional methods.</p>
								<ul className="space-y-2 text-sm text-blue-50">
									<li>✓ Pre-screened graduates</li>
									<li>✓ Advanced filtering tools</li>
									<li>✓ Bulk hiring capability</li>
									<li>✓ Dedicated support team</li>
								</ul>
							</div>
						</div>

						{/* CTA Buttons */}
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Link
								href="/auth/register?role=student"
								className="btn btn-lg bg-white text-blue-600 hover:bg-blue-50 border-0 font-bold shadow-lg">
								Start Your Journey
								<ArrowRight className="w-5 h-5" />
							</Link>
							<Link
								href="/auth/register?role=company"
								className="btn btn-lg btn-outline text-white border-white hover:bg-white/10 font-bold">
								Hire Top Talent
								<ArrowRight className="w-5 h-5" />
							</Link>
						</div>

						{/* Trust signal */}
						<p className="text-sm text-blue-100 mt-8">
							🔒 <strong>Free to join.</strong> Secure & verified platform. No credit card required.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
