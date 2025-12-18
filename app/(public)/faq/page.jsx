import Link from "next/link";

export default function FAQPage() {
	const faqs = [
		{
			category: "Getting Started",
			questions: [
				{
					q: "How do I create an account?",
					a: "Click the 'Get Started' button on the homepage, choose your account type (Graduate or Employer), and fill in your information. You can sign up using your email or social media accounts.",
				},
				{
					q: "Is FUPRE Connect really free?",
					a: "Yes! Our Free plan includes access to job listings, basic profile creation, and application tracking. We also offer premium plans with additional features.",
				},
				{
					q: "How long does account verification take?",
					a: "Most accounts are verified within 24 hours. Check your email for verification links and follow the instructions.",
				},
			],
		},
		{
			category: "For Graduates",
			questions: [
				{
					q: "How do I upload my resume?",
					a: "Go to your profile settings and click on 'Upload Resume'. You can upload PDF, DOC, or DOCX files up to 5MB.",
				},
				{
					q: "Can I apply for multiple jobs?",
					a: "Yes! On the Free plan, you can apply for up to 5 jobs per month. Premium members can apply to unlimited jobs.",
				},
				{
					q: "How do job matches work?",
					a: "Our AI algorithm analyzes your skills, experience, and preferences to recommend the most suitable jobs. The more complete your profile, the better the recommendations.",
				},
				{
					q: "Can I track my applications?",
					a: "Yes, you can track all your applications in the 'My Applications' section. You'll receive notifications for status updates.",
				},
			],
		},
		{
			category: "For Employers",
			questions: [
				{
					q: "How do I post a job listing?",
					a: "Create an account as an employer, go to 'Post a Job', fill in the job details, and publish. Your listing will appear immediately.",
				},
				{
					q: "How much does it cost to post jobs?",
					a: "Posting jobs on FUPRE Connect is free! You can post unlimited job listings with our Professional plan.",
				},
				{
					q: "Can I see applications in real-time?",
					a: "Yes, you'll receive instant notifications when candidates apply. View all applications in your employer dashboard.",
				},
				{
					q: "How do I schedule interviews?",
					a: "Use our built-in scheduling tool to send interview invitations. Candidates will receive notifications and can confirm their availability.",
				},
			],
		},
		{
			category: "Account & Security",
			questions: [
				{
					q: "How do I reset my password?",
					a: "Click 'Forgot Password' on the login page, enter your email, and follow the reset instructions sent to your inbox.",
				},
				{
					q: "Is my data secure?",
					a: "We use enterprise-grade encryption and follow industry best practices to protect your personal information.",
				},
				{
					q: "Can I delete my account?",
					a: "Yes, you can delete your account from settings. Note that this action cannot be undone.",
				},
				{
					q: "How do I change my subscription?",
					a: "Go to your account settings and click 'Manage Subscription' to upgrade, downgrade, or cancel your plan.",
				},
			],
		},
		{
			category: "Technical Support",
			questions: [
				{
					q: "What browsers do you support?",
					a: "FUPRE Connect works best on Chrome, Firefox, Safari, and Edge. We recommend keeping your browser updated.",
				},
				{
					q: "Is there a mobile app?",
					a: "Our platform is fully responsive and works great on mobile devices. Native apps are coming soon!",
				},
				{
					q: "How do I report a bug?",
					a: "Contact our support team at support@fupreconnect.com with details about the issue.",
				},
				{
					q: "What's your uptime guarantee?",
					a: "We maintain 99.9% uptime. If you experience issues, our support team is available 24/7.",
				},
			],
		},
	];

	return (
		<div className="min-h-screen bg-white">
			{/* Hero Section */}
			<section className="bg-gradient-to-r from-blue-50 to-purple-50 py-20 px-4">
				<div className="max-w-4xl mx-auto text-center">
					<h1 className="text-5xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h1>
					<p className="text-xl text-gray-700">Find answers to common questions about FUPRE Connect</p>
				</div>
			</section>

			{/* FAQ Section */}
			<section className="py-20 px-4">
				<div className="max-w-4xl mx-auto">
					<div className="space-y-12">
						{faqs.map((section, sidx) => (
							<div key={sidx}>
								<h2 className="text-3xl font-bold text-gray-900 mb-6">{section.category}</h2>
								<div className="space-y-4">
									{section.questions.map((item, qidx) => (
										<div
											key={qidx}
											className="collapse collapse-plus bg-base-100 border border-gray-200 hover:border-primary transition-colors">
											<input type="radio" name={`faq-${sidx}`} />
											<div className="collapse-title text-lg font-semibold text-gray-900">{item.q}</div>
											<div className="collapse-content">
												<p className="text-gray-700 leading-relaxed">{item.a}</p>
											</div>
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Contact Support */}
			<section className="bg-base-100 py-20 px-4">
				<div className="max-w-4xl mx-auto">
					<div className="card bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl">
						<div className="card-body text-center">
							<h2 className="card-title text-3xl text-white justify-center mb-4">Didn't find your answer?</h2>
							<p className="mb-6 text-blue-100">
								Our support team is ready to help. Contact us and we'll get back to you within 24 hours.
							</p>
							<div className="card-actions justify-center">
								<Link href="/contact" className="btn btn-light text-primary font-semibold">
									Contact Support
								</Link>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Quick Links */}
			<section className="py-20 px-4">
				<div className="max-w-6xl mx-auto">
					<h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Helpful Resources</h2>
					<div className="grid md:grid-cols-4 gap-6">
						{[
							{
								title: "Getting Started Guide",
								description: "New to FUPRE Connect? Start here",
								icon: "📘",
							},
							{
								title: "Resume Builder",
								description: "Create a professional resume",
								icon: "📄",
							},
							{
								title: "Interview Prep",
								description: "Prepare for your interviews",
								icon: "🎤",
							},
							{
								title: "Career Resources",
								description: "Tips and guides for success",
								icon: "🎓",
							},
						].map((item, idx) => (
							<div key={idx} className="card bg-white border border-gray-200 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
								<div className="card-body">
									<div className="text-4xl mb-2">{item.icon}</div>
									<h3 className="card-title text-gray-900 text-lg">{item.title}</h3>
									<p className="text-gray-600 text-sm">{item.description}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>
		</div>
	);
}
