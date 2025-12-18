"use client";

import { useState } from "react";
import { Bookmark, CheckCircle2 } from "lucide-react";

const DUMMY_JOBS = [
	{
		id: 1,
		title: "Frontend Developer",
		company: "Skyline Technologies",
		location: "Lagos, Nigeria",
		skills: ["React", "CSS", "JavaScript"],
		description: "Entry-level role for graduates with strong React skills.",
		image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop",
	},
	{
		id: 2,
		title: "IT Support Assistant",
		company: "GreenField Oil & Gas",
		location: "Delta, Nigeria",
		skills: ["Hardware", "Networking"],
		description: "Graduate trainee role for computer science graduates.",
		image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop",
	},
	{
		id: 3,
		title: "Data Analyst",
		company: "MTN Nigeria",
		location: "Abuja, Nigeria",
		skills: ["Python", "SQL", "Excel"],
		description: "Analyze business data and create insightful reports for decision-making.",
		image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop",
	},
	{
		id: 4,
		title: "Backend Developer",
		company: "Andela",
		location: "Remote, Nigeria",
		skills: ["Node.js", "PostgreSQL", "Docker"],
		description: "Build scalable backend systems for global enterprises.",
		image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop",
	},
	{
		id: 5,
		title: "QA Engineer",
		company: "Interswitch",
		location: "Lagos, Nigeria",
		skills: ["Testing", "Automation", "Java"],
		description: "Ensure software quality through comprehensive testing strategies.",
		image: "https://images.unsplash.com/photo-1516534775068-bb57177e20f5?w=400&h=250&fit=crop",
	},
	{
		id: 6,
		title: "UI/UX Designer",
		company: "BudPay",
		location: "Lagos, Nigeria",
		skills: ["Figma", "Design", "Prototyping"],
		description: "Create beautiful and intuitive user interfaces for fintech applications.",
		image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
	},
];

export default function RecommendedJobs() {
	const [savedJobs, setSavedJobs] = useState(new Set());

	const toggleSaveJob = (jobId) => {
		const newSaved = new Set(savedJobs);
		if (newSaved.has(jobId)) {
			newSaved.delete(jobId);
		} else {
			newSaved.add(jobId);
		}
		setSavedJobs(newSaved);
	};

	const handleApplyNow = (jobTitle) => {
		alert(`Application submitted for ${jobTitle}`);
	};

	return (
		<div className="w-full px-4 py-8">
			<div className="mb-8">
				<h1 className="text-3xl font-bold text-base-900 mb-2">Recommended Jobs</h1>
				<p className="text-base-600">Explore job opportunities tailored for you</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{DUMMY_JOBS.map((job) => (
					<div key={job.id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
						{/* Image */}
						<figure className="h-48 bg-gray-200 overflow-hidden">
							<img src={job.image} alt={job.title} className="w-full h-full object-cover" />
						</figure>

						{/* Content */}
						<div className="card-body">
							{/* Job Title */}
							<h2 className="card-title text-lg font-bold text-base-900">{job.title}</h2>

							{/* Company and Location */}
							<div className="space-y-1">
								<p className="text-sm font-semibold text-primary">{job.company}</p>
								<p className="text-sm text-base-600">{job.location}</p>
							</div>

							{/* Skills */}
							<div className="mt-3">
								<p className="text-xs font-semibold text-base-700 mb-2">Required Skills</p>
								<div className="flex flex-wrap gap-2">
									{job.skills.map((skill, idx) => (
										<span key={idx} className="badge badge-primary badge-outline text-xs">
											{skill}
										</span>
									))}
								</div>
							</div>

							{/* Description */}
							<p className="text-sm text-base-600 mt-3 line-clamp-2">{job.description}</p>

							{/* Actions */}
							<div className="card-actions justify-between mt-4">
								<button
									onClick={() => toggleSaveJob(job.id)}
									className={`btn btn-sm btn-ghost gap-2 ${savedJobs.has(job.id) ? "text-warning" : ""}`}
									title="Save Job">
									<Bookmark size={18} fill={savedJobs.has(job.id) ? "currentColor" : "none"} />
								</button>
								<button onClick={() => handleApplyNow(job.title)} className="btn btn-sm btn-primary">
									Apply Now
								</button>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
