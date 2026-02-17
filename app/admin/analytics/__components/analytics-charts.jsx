"use client";

import { useQuery } from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const COLORS = ["#34d399", "#facc15", "#60a5fa", "#f87171"];

export default function AnalyticsCharts() {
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
				<div className="alert alert-error">Error loading analytics data</div>
			</div>
		);
	}

	const { stats, employmentTracking } = data || {};

	const pieData = [
		{ name: "Employers", value: stats?.totalEmployers || 0 },
		{ name: "Graduates", value: stats?.totalGraduates || 0 },
	];

	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-bold text-green-700">Analytics</h1>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				{/* Employment Tracking Chart */}
				<div className="card bg-green-50 shadow">
					<div className="card-body">
						<h2 className="card-title text-green-800">Employment Tracking</h2>
						<div className="h-64">
							<ResponsiveContainer width="100%" height="100%">
								<BarChart data={employmentTracking || []}>
									<XAxis dataKey="month" />
									<YAxis />
									<Tooltip />
									<Bar dataKey="employed" fill="#34d399" />
								</BarChart>
							</ResponsiveContainer>
						</div>
					</div>
				</div>

				{/* User Distribution */}
				<div className="card bg-blue-50 shadow">
					<div className="card-body">
						<h2 className="card-title text-blue-800">User Distribution</h2>
						<div className="h-64">
							<ResponsiveContainer width="100%" height="100%">
								<PieChart>
									<Pie data={pieData} dataKey="value" nameKey="name" outerRadius={100} label>
										{pieData.map((entry, index) => (
											<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
										))}
									</Pie>
									<Tooltip />
								</PieChart>
							</ResponsiveContainer>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
