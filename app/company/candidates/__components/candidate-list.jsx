"use client";

import { useState } from "react";
import { useCandidates, useUpdateApplicationStatus } from "@/lib/hooks";
import Link from "next/link";
import toast from "react-hot-toast";

export default function CandidateList() {
	const [filters, setFilters] = useState({ status: "", page: 1 });
	const { data, isLoading, error } = useCandidates(filters);
	const updateStatusMutation = useUpdateApplicationStatus();

	const applications = data?.applications || [];

	const handleStatusUpdate = async (applicationId, newStatus) => {
		try {
			await updateStatusMutation.mutateAsync({ applicationId, status: newStatus });
			toast.success("Application status updated");
		} catch (error) {
			toast.error(error.message || "Failed to update status");
		}
	};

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
				<div className="alert alert-error">Error loading candidates</div>
			</div>
		);
	}

	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-bold text-green-700">Candidates</h1>

			{/* Filters */}
			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<select
						className="select select-bordered w-full max-w-xs"
						value={filters.status}
						onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}>
						<option value="">All Status</option>
						<option value="pending">Pending</option>
						<option value="shortlisted">Shortlisted</option>
						<option value="rejected">Rejected</option>
						<option value="hired">Hired</option>
					</select>
				</div>
			</div>

			{/* Applications List */}
			<div className="grid gap-4">
				{applications.map((app) => (
					<div key={app._id} className="card bg-base-100 shadow">
						<div className="card-body">
							<div className="flex justify-between items-start">
								<div>
									<h2 className="card-title">{app.student?.name || "N/A"}</h2>
									<p className="text-sm text-gray-500">{app.student?.email}</p>
									<p className="mt-2">
										Applied for: <strong>{app.job?.title}</strong>
									</p>
									<p className="text-sm text-gray-500">Applied on: {new Date(app.appliedAt).toLocaleDateString()}</p>
								</div>
								<div className="flex flex-col gap-2">
									<span className={`badge ${app.status === "hired" ? "badge-success" : app.status === "shortlisted" ? "badge-info" : app.status === "rejected" ? "badge-error" : "badge-warning"}`}>
										{app.status}
									</span>
								</div>
							</div>
							<div className="card-actions justify-end mt-4">
								<Link href={`/company/candidates/${app._id}`} className="btn btn-sm btn-primary">
									View Details
								</Link>
								{app.status !== "hired" && (
									<select
										className="select select-bordered select-sm"
										value={app.status}
										onChange={(e) => handleStatusUpdate(app._id, e.target.value)}>
										<option value="pending">Pending</option>
										<option value="shortlisted">Shortlisted</option>
										<option value="rejected">Rejected</option>
										<option value="hired">Hired</option>
									</select>
								)}
							</div>
						</div>
					</div>
				))}
			</div>

			{applications.length === 0 && (
				<div className="card bg-base-100 shadow">
					<div className="card-body text-center">
						<p>No applications found.</p>
					</div>
				</div>
			)}
		</div>
	);
}
