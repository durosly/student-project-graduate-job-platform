"use client";

import { useQuery } from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function StudentDashboard() {
	const { data: applicationsData } = useQuery({
		queryKey: ["applications"],
		queryFn: async () => {
			const { data } = await apiClient.get("/api/students/applications");
			return data;
		},
	});

	const { data: recommendationsData } = useQuery({
		queryKey: ["recommendations"],
		queryFn: async () => {
			const { data } = await apiClient.get("/api/students/recommendations");
			return data;
		},
	});

	const applications = applicationsData?.applications || [];
	const recommendations = recommendationsData?.jobs?.slice(0, 3) || [];

	const applicationStats = [
		{ name: "Applied", value: applications.filter((app) => app.status === "pending").length },
		{ name: "Shortlisted", value: applications.filter((app) => app.status === "shortlisted").length },
		{ name: "Interview", value: applications.filter((app) => app.status === "interview").length },
		{ name: "Hired", value: applications.filter((app) => app.status === "hired").length },
	];

	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-bold text-green-700">Student Dashboard</h1>

			{/* Job Recommendations */}
			<div className="card bg-yellow-100 shadow">
				<div className="card-body">
					<h2 className="card-title text-green-800">Job Recommendations</h2>
					<div className="grid gap-4">
						{recommendations.map((job) => (
							<div key={job._id} className="flex justify-between items-center p-3 bg-white rounded-lg shadow">
								<div>
									<p className="font-medium">{job.title}</p>
									<p className="text-sm text-gray-500">{job.company?.name || "N/A"}</p>
								</div>
								<div className="flex items-center gap-2">
									<span className="text-green-600 font-semibold">{job.matchScore || 0}% match</span>
									<Link href={`/student/jobs/${job._id}`} className="btn btn-sm bg-green-500 hover:bg-green-600 text-white">
										View
									</Link>
								</div>
							</div>
						))}
					</div>
					{recommendations.length === 0 && <p className="text-gray-500">No recommendations available. Complete your profile to get personalized recommendations.</p>}
				</div>
			</div>

			{/* Applications Overview */}
			<div className="card bg-green-50 shadow">
				<div className="card-body">
					<h2 className="card-title text-green-800">Application Overview</h2>
					<div className="h-64">
						<ResponsiveContainer width="100%" height="100%">
							<BarChart data={applicationStats}>
								<XAxis dataKey="name" />
								<YAxis />
								<Tooltip />
								<Bar dataKey="value" fill="#34d399" />
							</BarChart>
						</ResponsiveContainer>
					</div>
				</div>
			</div>

			{/* Quick Links */}
			<div className="card bg-yellow-50 shadow">
				<div className="card-body">
					<h2 className="card-title text-green-800">Quick Links</h2>
					<div className="flex flex-wrap gap-4">
						<Link href="/student/profile" className="btn bg-green-500 text-white hover:bg-green-600">
							Update Profile
						</Link>
						<Link href="/student/applications" className="btn bg-green-500 text-white hover:bg-green-600">
							My Applications
						</Link>
						<Link href="/student/jobs" className="btn bg-green-500 text-white hover:bg-green-600">
							Browse Jobs
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
