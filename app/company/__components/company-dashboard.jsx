"use client";

import { useQuery } from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import Link from "next/link";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#34d399", "#facc15", "#60a5fa", "#f87171"];

export default function CompanyDashboard() {
	const { data: jobsData } = useQuery({
		queryKey: ["company-jobs"],
		queryFn: async () => {
			const { data } = await apiClient.get("/api/companies/jobs");
			return data;
		},
	});

	const { data: candidatesData } = useQuery({
		queryKey: ["candidates"],
		queryFn: async () => {
			const { data } = await apiClient.get("/api/companies/candidates");
			return data;
		},
	});

	const jobs = jobsData?.jobs || [];
	const applications = candidatesData?.applications || [];

	const candidateStats = [
		{ name: "Applications", value: applications.filter((app) => app.status === "pending").length },
		{ name: "Shortlisted", value: applications.filter((app) => app.status === "shortlisted").length },
		{ name: "Interviewed", value: applications.filter((app) => app.status === "interview").length },
		{ name: "Hired", value: applications.filter((app) => app.status === "hired").length },
	];

	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-bold text-green-700">Company Dashboard</h1>

			{/* Stats Cards */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="card bg-green-50 shadow">
					<div className="card-body">
						<h2 className="card-title text-green-800">Active Jobs</h2>
						<p className="text-3xl font-bold text-green-600">{jobs.filter((job) => job.status === "active").length}</p>
					</div>
				</div>
				<div className="card bg-blue-50 shadow">
					<div className="card-body">
						<h2 className="card-title text-blue-800">Total Applications</h2>
						<p className="text-3xl font-bold text-blue-600">{applications.length}</p>
					</div>
				</div>
				<div className="card bg-purple-50 shadow">
					<div className="card-body">
						<h2 className="card-title text-purple-800">Hired Candidates</h2>
						<p className="text-3xl font-bold text-purple-600">{applications.filter((app) => app.status === "hired").length}</p>
					</div>
				</div>
			</div>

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
						<Link href="/company/jobs/new" className="btn bg-green-500 text-white hover:bg-green-600">
							Post a Job
						</Link>
						<Link href="/company/jobs" className="btn bg-green-500 text-white hover:bg-green-600">
							Manage Jobs
						</Link>
						<Link href="/company/candidates" className="btn bg-green-500 text-white hover:bg-green-600">
							View Candidates
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
