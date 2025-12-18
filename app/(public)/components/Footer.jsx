import { Mail, Linkedin, Twitter, Facebook } from "lucide-react";
import Link from "next/link";

export default function Footer() {
	return (
		<footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
			<div className="container mx-auto px-4 md:px-6">
				{/* Main footer content */}
				<div className="grid md:grid-cols-5 gap-8 mb-12">
					{/* Brand column */}
					<div className="md:col-span-1">
						<h3 className="text-2xl font-bold text-white mb-4">
							FUPRE<span className="text-blue-500">Connect</span>
						</h3>
						<p className="text-sm text-gray-400 mb-6">
							Connecting FUPRE graduates with their dream careers and companies with exceptional talent.
						</p>
						<div className="flex gap-4">
							<a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 transition rounded-lg flex items-center justify-center">
								<Linkedin className="w-5 h-5" />
							</a>
							<a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 transition rounded-lg flex items-center justify-center">
								<Twitter className="w-5 h-5" />
							</a>
							<a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 transition rounded-lg flex items-center justify-center">
								<Facebook className="w-5 h-5" />
							</a>
						</div>
					</div>

					{/* For Students */}
					<div>
						<h4 className="text-white font-bold mb-4">For Students</h4>
						<ul className="space-y-3">
							<li>
								<Link href="/dashboard" className="hover:text-blue-400 transition">
									Browse Jobs
								</Link>
							</li>
							<li>
								<Link href="/resources" className="hover:text-blue-400 transition">
									Career Resources
								</Link>
							</li>
							<li>
								<Link href="/resources" className="hover:text-blue-400 transition">
									Interview Prep
								</Link>
							</li>
							<li>
								<Link href="/resources" className="hover:text-blue-400 transition">
									Alumni Network
								</Link>
							</li>
							<li>
								<Link href="/dashboard" className="hover:text-blue-400 transition">
									Internships
								</Link>
							</li>
						</ul>
					</div>

					{/* For Companies */}
					<div>
						<h4 className="text-white font-bold mb-4">For Companies</h4>
						<ul className="space-y-3">
							<li>
								<Link href="/dashboard" className="hover:text-blue-400 transition">
									Post a Job
								</Link>
							</li>
							<li>
								<Link href="/dashboard" className="hover:text-blue-400 transition">
									Browse Talent
								</Link>
							</li>
							<li>
								<Link href="/pricing" className="hover:text-blue-400 transition">
									Pricing
								</Link>
							</li>
							<li>
								<Link href="/resources" className="hover:text-blue-400 transition">
									Success Stories
								</Link>
							</li>
							<li>
								<Link href="/contact" className="hover:text-blue-400 transition">
									Contact Sales
								</Link>
							</li>
						</ul>
					</div>

					{/* Company */}
					<div>
						<h4 className="text-white font-bold mb-4">Company</h4>
						<ul className="space-y-3">
							<li>
								<Link href="/about" className="hover:text-blue-400 transition">
									About Us
								</Link>
							</li>
							<li>
								<Link href="/resources" className="hover:text-blue-400 transition">
									Blog
								</Link>
							</li>
							<li>
								<Link href="/contact" className="hover:text-blue-400 transition">
									Contact
								</Link>
							</li>
							<li>
								<Link href="/faq" className="hover:text-blue-400 transition">
									FAQ
								</Link>
							</li>
							<li>
								<Link href="/" className="hover:text-blue-400 transition">
									Sitemap
								</Link>
							</li>
						</ul>
					</div>

					{/* Legal */}
					<div>
						<h4 className="text-white font-bold mb-4">Legal</h4>
						<ul className="space-y-3">
							<li>
								<Link href="/legal/privacy-policy" className="hover:text-blue-400 transition">
									Privacy Policy
								</Link>
							</li>
							<li>
								<Link href="/legal/terms-of-service" className="hover:text-blue-400 transition">
									Terms of Service
								</Link>
							</li>
							<li>
								<Link href="/contact" className="hover:text-blue-400 transition">
									Security
								</Link>
							</li>
							<li>
								<Link href="/contact" className="hover:text-blue-400 transition">
									Accessibility
								</Link>
							</li>
							<li>
								<Link href="/contact" className="hover:text-blue-400 transition">
									Cookies
								</Link>
							</li>
						</ul>
					</div>
				</div>

				{/* Newsletter signup */}
				<div className="bg-gray-800 rounded-lg p-8 mb-12">
					<div className="max-w-2xl mx-auto">
						<h3 className="text-xl font-bold text-white mb-2">Stay Updated</h3>
						<p className="text-gray-400 mb-4">Get exclusive job opportunities and career tips delivered to your inbox.</p>
						<div className="flex flex-col sm:flex-row gap-3">
							<input
								type="email"
								placeholder="Enter your email"
								className="flex-grow bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
							/>
							<button className="btn bg-blue-600 hover:bg-blue-700 text-white border-0 font-bold">
								<Mail className="w-5 h-5" />
								Subscribe
							</button>
						</div>
					</div>
				</div>

				{/* Divider */}
				<div className="border-t border-gray-800 pt-8">
					<div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
						<p>&copy; 2024 FUPRE Connect. All rights reserved.</p>
						<div className="flex gap-6">
							<Link href="/legal/privacy-policy" className="hover:text-blue-400 transition">
								Privacy
							</Link>
							<Link href="/legal/terms-of-service" className="hover:text-blue-400 transition">
								Terms
							</Link>
							<Link href="/contact" className="hover:text-blue-400 transition">
								Cookies
							</Link>
							<Link href="/contact" className="hover:text-blue-400 transition">
								Contact
							</Link>
						</div>
					</div>
				</div>

				{/* Bottom branding */}
				<div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
					<p className="text-xs text-gray-500">Federal University of Petroleum Resources Effurun (FUPRE) - Empowering Our Graduates</p>
					<div className="flex items-center gap-2 text-xs text-gray-500">
						<span className="w-2 h-2 bg-green-500 rounded-full"></span>
						All systems operational
					</div>
				</div>
			</div>
		</footer>
	);
}
