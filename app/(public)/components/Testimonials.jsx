import { Star } from "lucide-react";

const testimonials = [
	{
		name: "Chioma Okonkwo",
		role: "Software Engineer at Google",
		company: "FUPRE 2022 Graduate",
		content: "FUPRE Connect helped me land my first job right after graduation. The platform is intuitive, and I got responses from companies within days. Best decision I made!",
		rating: 5,
		image: "👩‍💼",
	},
	{
		name: "Amara Adeleke",
		role: "Data Scientist at Microsoft",
		company: "FUPRE 2021 Graduate",
		content: "Coming out of university, I didn't know how to market myself. This platform made it easy to showcase my projects and skills. Companies literally found me!",
		rating: 5,
		image: "👩‍🔬",
	},
	{
		name: "Lagos Recruitment Team",
		role: "HR Manager",
		company: "Leading Tech Startup",
		content: "We've hired 15+ talented developers through FUPRE Connect. The quality of graduates is exceptional. We now have a dedicated relationship manager which is fantastic.",
		rating: 5,
		image: "👔",
	},
	{
		name: "Tunde Okafor",
		role: "Product Manager",
		company: "FUPRE 2020 Graduate",
		content: "From my first internship through my current role, FUPRE Connect has been my trusted partner. The community here is incredible and truly supportive.",
		rating: 5,
		image: "👨‍💼",
	},
	{
		name: "Zainab Mohammed",
		role: "HR Director",
		company: "Fortune 500 Company",
		content: "We've transformed our graduate recruitment program using this platform. Faster hiring, better candidates, and lower costs. A win-win for everyone.",
		rating: 5,
		image: "👩‍🔧",
	},
	{
		name: "David Ekpo",
		role: "Entrepreneur",
		company: "FUPRE 2023 Graduate",
		content: "Even as I started my own venture, FUPRE Connect helped me build my professional network. The platform culture is authentic and inspiring.",
		rating: 5,
		image: "👨‍💼",
	},
];

export default function Testimonials() {
	return (
		<section className="py-20 md:py-28 bg-gradient-to-b from-white to-blue-50">
			<div className="container mx-auto px-4 md:px-6">
				<div className="max-w-3xl mx-auto text-center mb-16">
					<p className="text-blue-600 font-semibold text-lg mb-3">SUCCESS STORIES</p>
					<h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Trusted by Thousands</h2>
					<p className="text-xl text-gray-600">
						Hear from real students and companies who've transformed their careers and hiring with FUPRE Connect.
					</p>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
					{testimonials.map((testimonial, index) => (
						<div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 flex flex-col">
							{/* Stars */}
							<div className="flex gap-1 mb-4">
								{[...Array(testimonial.rating)].map((_, i) => (
									<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
								))}
							</div>

							{/* Quote */}
							<p className="text-gray-700 mb-6 flex-grow leading-relaxed">"{testimonial.content}"</p>

							{/* Author */}
							<div className="border-t pt-4 flex items-center gap-3">
								<div className="text-3xl">{testimonial.image}</div>
								<div>
									<p className="font-bold text-gray-900">{testimonial.name}</p>
									<p className="text-sm text-blue-600 font-semibold">{testimonial.role}</p>
									<p className="text-xs text-gray-500">{testimonial.company}</p>
								</div>
							</div>
						</div>
					))}
				</div>

				{/* Stats */}
				<div className="mt-20 grid md:grid-cols-4 gap-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-12 max-w-5xl mx-auto">
					<div className="text-center">
						<p className="text-4xl md:text-5xl font-bold mb-2">10K+</p>
						<p className="text-blue-100">Successful Placements</p>
					</div>
					<div className="text-center">
						<p className="text-4xl md:text-5xl font-bold mb-2">98%</p>
						<p className="text-blue-100">Satisfaction Rate</p>
					</div>
					<div className="text-center">
						<p className="text-4xl md:text-5xl font-bold mb-2">500+</p>
						<p className="text-blue-100">Companies Hiring</p>
					</div>
					<div className="text-center">
						<p className="text-4xl md:text-5xl font-bold mb-2">30 Days</p>
						<p className="text-blue-100">Average Time to Hire</p>
					</div>
				</div>
			</div>
		</section>
	);
}
