"use client";

import React from "react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// Dummy Data
const jobRecommendations = [
	{ id: 1, title: "Frontend Developer", company: "TechCorp", match: "92%" },
	{ id: 2, title: "Backend Developer", company: "CodeBase", match: "87%" },
	{ id: 3, title: "Data Analyst", company: "DataWorks", match: "80%" },
];

const applicationStats = [
	{ name: "Applied", value: 12 },
	{ name: "Shortlisted", value: 4 },
	{ name: "Interview", value: 2 },
	{ name: "Hired", value: 1 },
];

export default function GraduateDashboard() {
	return (
		<div className="p-6 space-y-6">
			{/* Header */}
			<h1 className="text-2xl font-bold text-green-700">Graduate Dashboard</h1>

			{/* Job Recommendations */}
			<div className="card bg-yellow-100 shadow">
				<div className="card-body">
					<h2 className="card-title text-green-800">Job Recommendations</h2>
					<div className="grid gap-4">
						{jobRecommendations.map((job) => (
							<div key={job.id} className="flex justify-between items-center p-3 bg-white rounded-lg shadow">
								<div>
									<p className="font-medium">{job.title}</p>
									<p className="text-sm text-gray-500">{job.company}</p>
								</div>
								<div className="flex items-center gap-2">
									<span className="text-green-600 font-semibold">{job.match}</span>
									<button className="btn btn-sm bg-green-500 hover:bg-green-600 text-white">Apply</button>
								</div>
							</div>
						))}
					</div>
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
						<Link href="/dashboard/profile" className="btn bg-green-500 text-white hover:bg-green-600">
							Update Profile
						</Link>
						<Link href="/dashboard/applications" className="btn bg-green-500 text-white hover:bg-green-600">
							My Applications
						</Link>
						<Link href="/dashboard/notifications" className="btn bg-green-500 text-white hover:bg-green-600">
							Notifications
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
