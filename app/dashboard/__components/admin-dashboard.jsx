"use client";
import React from "react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// Dummy Data for Admin Dashboard
const employmentTracking = [
	{ month: "Jan", employed: 20, seeking: 80 },
	{ month: "Feb", employed: 35, seeking: 65 },
	{ month: "Mar", employed: 40, seeking: 60 },
	{ month: "Apr", employed: 50, seeking: 50 },
];

function AdminDashboard() {
	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-bold text-green-700">Admin Dashboard</h1>

			{/* Employment Tracking */}
			<div className="card bg-green-50 shadow">
				<div className="card-body">
					<h2 className="card-title text-green-800">Employment Tracking</h2>
					<div className="h-64">
						<ResponsiveContainer width="100%" height="100%">
							<BarChart data={employmentTracking}>
								<XAxis dataKey="month" />
								<YAxis />
								<Tooltip />
								<Bar dataKey="employed" fill="#34d399" />
								<Bar dataKey="seeking" fill="#facc15" />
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
						<Link href="/dashboard/users" className="btn bg-green-500 text-white hover:bg-green-600">
							User Management
						</Link>
						<Link href="/dashboard/reports" className="btn bg-green-500 text-white hover:bg-green-600">
							Reports
						</Link>
						<Link href="/dashboard/settings" className="btn bg-green-500 text-white hover:bg-green-600">
							System Settings
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}

export default AdminDashboard;
