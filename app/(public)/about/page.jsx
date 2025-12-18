import Link from "next/link";

export default function AboutPage() {
	return (
		<div className="min-h-screen bg-white">
			{/* Hero Section */}
			<section className="bg-gradient-to-r from-blue-50 to-purple-50 py-20 px-4">
				<div className="max-w-4xl mx-auto text-center">
					<h1 className="text-5xl font-bold text-gray-900 mb-6">About FUPRE Connect</h1>
					<p className="text-xl text-gray-700">
						Connecting FUPRE graduates with meaningful career opportunities and helping employers find talented professionals
					</p>
				</div>
			</section>

			{/* Mission Section */}
			<section className="py-20 px-4">
				<div className="max-w-4xl mx-auto">
					<div className="grid md:grid-cols-2 gap-12 items-center">
						<div>
							<h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
							<p className="text-gray-700 text-lg leading-relaxed mb-4">
								FUPRE Connect is dedicated to bridging the gap between talented graduates and innovative employers. We believe every
								graduate deserves access to meaningful career opportunities, and every employer deserves access to exceptional
								talent.
							</p>
							<p className="text-gray-700 text-lg leading-relaxed">
								By combining technology with personalized career services, we empower both graduates and employers to achieve their
								goals.
							</p>
						</div>
						<div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl p-8 h-64 flex items-center justify-center">
							<div className="text-center">
								<div className="text-5xl font-bold text-primary mb-2">1000+</div>
								<p className="text-gray-700">Graduates Connected</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Values Section */}
			<section className="bg-base-100 py-20 px-4">
				<div className="max-w-4xl mx-auto">
					<h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
					<div className="grid md:grid-cols-3 gap-8">
						<div className="card bg-white border border-gray-200 shadow-md">
							<div className="card-body">
								<h3 className="card-title text-primary mb-4">Integrity</h3>
								<p className="text-gray-700">
									We believe in transparency and honesty in all our interactions with graduates, employers, and partners.
								</p>
							</div>
						</div>
						<div className="card bg-white border border-gray-200 shadow-md">
							<div className="card-body">
								<h3 className="card-title text-primary mb-4">Excellence</h3>
								<p className="text-gray-700">
									We are committed to delivering high-quality services and continuously improving our platform.
								</p>
							</div>
						</div>
						<div className="card bg-white border border-gray-200 shadow-md">
							<div className="card-body">
								<h3 className="card-title text-primary mb-4">Community</h3>
								<p className="text-gray-700">
									We foster a supportive community where graduates and employers can network, learn, and grow together.
								</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Team Section */}
			<section className="py-20 px-4">
				<div className="max-w-4xl mx-auto text-center">
					<h2 className="text-4xl font-bold text-gray-900 mb-12">Our Team</h2>
					<p className="text-lg text-gray-700 mb-12">Our dedicated team is committed to helping you succeed. Meet the people behind FUPRE Connect.</p>
					<div className="grid md:grid-cols-3 gap-8">
						{[1, 2, 3].map((i) => (
							<div key={i} className="text-center">
								<div className="w-24 h-24 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full mx-auto mb-4"></div>
								<h3 className="text-lg font-bold text-gray-900">Team Member</h3>
								<p className="text-gray-600">Role</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20 px-4 text-white">
				<div className="max-w-4xl mx-auto text-center">
					<h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
					<p className="text-xl mb-8 text-blue-100">Join thousands of graduates and employers already using FUPRE Connect</p>
					<div className="flex gap-4 justify-center flex-wrap">
						<Link href="/auth/signup" className="btn btn-light text-primary font-semibold">
							Get Started Today
						</Link>
						<Link href="/contact" className="btn btn-outline text-white border-white hover:bg-white/10">
							Contact Us
						</Link>
					</div>
				</div>
			</section>
		</div>
	);
}
