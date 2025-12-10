"use client";
import React from "react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

// Dummy Data for Graduate Dashboard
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

// Dummy Data for Employer Dashboard
const candidateStats = [
	{ name: "Applications", value: 30 },
	{ name: "Shortlisted", value: 10 },
	{ name: "Interviewed", value: 5 },
	{ name: "Hired", value: 2 },
];

const COLORS = ["#34d399", "#facc15", "#60a5fa", "#f87171"];

// Dummy Data for Admin Dashboard
const employmentTracking = [
	{ month: "Jan", employed: 20, seeking: 80 },
	{ month: "Feb", employed: 35, seeking: 65 },
	{ month: "Mar", employed: 40, seeking: 60 },
	{ month: "Apr", employed: 50, seeking: 50 },
];

function EmployerDashboard() {
	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-bold text-green-700">Employer Dashboard</h1>

			{/* Candidate Stats */}
			<div className="card bg-green-50 shadow">
				<div className="card-body">
					<h2 className="card-title text-green-800">Candidate Statistics</h2>
					<div className="h-64">
						<ResponsiveContainer width="100%" height="100%">
							<PieChart>
								<Pie data={candidateStats} dataKey="value" nameKey="name" outerRadius={100} label>
									{candidateStats.map((entry, index) => (
										<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
									))}
								</Pie>
								<Tooltip />
							</PieChart>
						</ResponsiveContainer>
					</div>
				</div>
			</div>

			{/* Quick Links */}
			<div className="card bg-yellow-50 shadow">
				<div className="card-body">
					<h2 className="card-title text-green-800">Quick Links</h2>
					<div className="flex flex-wrap gap-4">
						<Link href="/dashboard/post-job" className="btn bg-green-500 text-white hover:bg-green-600">
							Post a Job
						</Link>
						<Link href="/dashboard/manage-jobs" className="btn bg-green-500 text-white hover:bg-green-600">
							Manage Jobs
						</Link>
						<Link href="/dashboard/candidates" className="btn bg-green-500 text-white hover:bg-green-600">
							View Candidates
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}

export default EmployerDashboard;
