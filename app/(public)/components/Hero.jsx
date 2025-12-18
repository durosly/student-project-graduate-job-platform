import { ArrowRight, Briefcase, Users } from "lucide-react";
import Link from "next/link";

export default function Hero() {
	return (
		<section className="relative bg-gradient-to-br from-primary/60 via-primary/50 to-secondary/60 text-white py-20 md:py-32 overflow-hidden">
			{/* Decorative elements */}
			<div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
			<div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -ml-40 -mb-40"></div>

			<div className="relative container mx-auto px-4 md:px-6 z-10">
				<div className="grid md:grid-cols-2 gap-12 items-center">
					{/* Left column - Copy */}
					<div className="space-y-8">
						<div className="space-y-4">
							<h1 className="text-5xl md:text-6xl font-bold leading-tight">Your Future Starts Here</h1>
							<p className="text-xl md:text-2xl text-primary-content font-light">
								Connect FUPRE graduates with their dream careers. Discover top talent. Build exceptional teams.
							</p>
						</div>

						<p className="text-lg text-blue-50 leading-relaxed">
							Join thousands of students and leading companies in Nigeria's fastest-growing talent marketplace for university graduates.
						</p>

						{/* CTA Buttons */}
						<div className="flex flex-col sm:flex-row gap-4 pt-4">
							<Link
								href="/auth/register?role=student"
								className="btn btn-lg bg-white text-primary hover:bg-blue-50 border-0 font-bold shadow-lg">
								<Users className="w-5 h-5" />
								I'm a Student
								<ArrowRight className="w-5 h-5" />
							</Link>
							<Link
								href="/auth/register?role=company"
								className="btn btn-lg btn-outline text-white border-white hover:bg-white/10 font-bold">
								<Briefcase className="w-5 h-5" />
								I'm Hiring
								<ArrowRight className="w-5 h-5" />
							</Link>
						</div>

						{/* Trust signals */}
						<div className="flex items-center gap-6 pt-8 border-t border-white/20">
							<div>
								<p className="text-3xl font-bold">10K+</p>
								<p className="text-sm text-blue-100">Active Students</p>
							</div>
							<div className="w-px h-12 bg-white/20"></div>
							<div>
								<p className="text-3xl font-bold">500+</p>
								<p className="text-sm text-blue-100">Partner Companies</p>
							</div>
							<div className="w-px h-12 bg-white/20"></div>
							<div>
								<p className="text-3xl font-bold">8.5K+</p>
								<p className="text-sm text-blue-100">Jobs Posted</p>
							</div>
						</div>
					</div>

					{/* Right column - Visual */}
					<div className="hidden md:block relative">
						<div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-8 space-y-6">
							<div className="space-y-4">
								<div className="h-12 bg-gradient-to-r from-primary/40 to-secondary/40 rounded-lg animate-pulse"></div>
								<div className="space-y-3">
									<div className="h-3 bg-white/20 rounded w-full"></div>
									<div className="h-3 bg-white/20 rounded w-5/6"></div>
									<div className="h-3 bg-white/20 rounded w-4/6"></div>
								</div>
							</div>
							<div className="space-y-4">
								<div
									className="h-12 bg-gradient-to-r from-secondary/40 to-tertiary/40 rounded-lg animate-pulse"
									style={{ animationDelay: "0.2s" }}></div>
								<div className="space-y-3">
									<div className="h-3 bg-white/20 rounded w-full"></div>
									<div className="h-3 bg-white/20 rounded w-5/6"></div>
									<div className="h-3 bg-white/20 rounded w-4/6"></div>
								</div>
							</div>
							<div className="space-y-4">
								<div
									className="h-12 bg-gradient-to-r from-tertiary/40 to-neutral/40 rounded-lg animate-pulse"
									style={{ animationDelay: "0.4s" }}></div>
								<div className="space-y-3">
									<div className="h-3 bg-white/20 rounded w-full"></div>
									<div className="h-3 bg-white/20 rounded w-5/6"></div>
									<div className="h-3 bg-white/20 rounded w-4/6"></div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
