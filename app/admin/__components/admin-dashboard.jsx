"use client";

import { useQuery } from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function AdminDashboard() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["admin-analytics"],
		queryFn: async () => {
			const { data } = await apiClient.get("/api/admin/analytics");
			return data;
		},
	});

	if (isLoading) {
		return (
			<div className="p-6">
				<div className="skeleton h-8 w-64 mb-4"></div>
				<div className="skeleton h-64 w-full"></div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="p-6">
				<div className="alert alert-error">Error loading dashboard data</div>
			</div>
		);
	}

	const { stats, employmentTracking } = data || {};

	const chartData = employmentTracking || [];

	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-bold text-green-700">Admin Dashboard</h1>

			{/* Stats Cards */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="card bg-green-50 shadow">
					<div className="card-body">
						<h2 className="card-title text-green-800">Total Users</h2>
						<p className="text-3xl font-bold text-green-600">{stats?.totalUsers || 0}</p>
					</div>
				</div>
				<div className="card bg-blue-50 shadow">
					<div className="card-body">
						<h2 className="card-title text-blue-800">Total Jobs</h2>
						<p className="text-3xl font-bold text-blue-600">{stats?.totalJobs || 0}</p>
					</div>
				</div>
				<div className="card bg-purple-50 shadow">
					<div className="card-body">
						<h2 className="card-title text-purple-800">Employed Graduates</h2>
						<p className="text-3xl font-bold text-purple-600">{stats?.employedGraduates || 0}</p>
					</div>
				</div>
			</div>

			{/* Employment Tracking */}
			<div className="card bg-green-50 shadow">
				<div className="card-body">
					<h2 className="card-title text-green-800">Employment Tracking</h2>
					<div className="h-64">
						<ResponsiveContainer width="100%" height="100%">
							<BarChart data={chartData}>
								<XAxis dataKey="month" />
								<YAxis />
								<Tooltip />
								<Bar dataKey="employed" fill="#34d399" />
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
						<Link href="/admin/users" className="btn bg-green-500 text-white hover:bg-green-600">
							User Management
						</Link>
						<Link href="/admin/reports" className="btn bg-green-500 text-white hover:bg-green-600">
							Reports
						</Link>
						<Link href="/admin/settings" className="btn bg-green-500 text-white hover:bg-green-600">
							System Settings
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
