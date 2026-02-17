"use client";

import { useState } from "react";
import { useCompanyJobs, useDeleteJob } from "@/lib/hooks";
import Link from "next/link";
import toast from "react-hot-toast";

export default function JobList() {
	const [filters, setFilters] = useState({ status: "", page: 1 });
	const { data, isLoading, error } = useCompanyJobs(filters);
	const deleteMutation = useDeleteJob();

	const jobs = data?.jobs || [];

	const handleDelete = async (jobId) => {
		if (confirm("Are you sure you want to delete this job?")) {
			try {
				await deleteMutation.mutateAsync(jobId);
				toast.success("Job deleted successfully");
			} catch (error) {
				toast.error(error.message || "Failed to delete job");
			}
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
				<div className="alert alert-error">Error loading jobs</div>
			</div>
		);
	}

	return (
		<div className="p-6 space-y-6">
			<div className="flex justify-between items-center">
				<h1 className="text-2xl font-bold text-green-700">My Jobs</h1>
				<Link href="/company/jobs/new" className="btn btn-primary">
					Post New Job
				</Link>
			</div>

			{/* Filters */}
			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<select
						className="select select-bordered w-full max-w-xs"
						value={filters.status}
						onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}>
						<option value="">All Status</option>
						<option value="active">Active</option>
						<option value="closed">Closed</option>
					</select>
				</div>
			</div>

			{/* Jobs List */}
			<div className="grid gap-4">
				{jobs.map((job) => (
					<div key={job._id} className="card bg-base-100 shadow">
						<div className="card-body">
							<div className="flex justify-between items-start">
								<div>
									<h2 className="card-title">{job.title}</h2>
									<p className="text-sm text-gray-500">{job.location} • {job.type}</p>
									<p className="mt-2 line-clamp-2">{job.description}</p>
									<div className="flex flex-wrap gap-2 mt-2">
										{job.requiredSkills?.slice(0, 5).map((skill, idx) => (
											<span key={idx} className="badge badge-primary badge-outline">
												{skill}
											</span>
										))}
									</div>
								</div>
								<div className="flex gap-2">
									<span className={`badge ${job.status === "active" ? "badge-success" : "badge-error"}`}>{job.status}</span>
								</div>
							</div>
							<div className="card-actions justify-end mt-4">
								<Link href={`/company/jobs/${job._id}`} className="btn btn-sm btn-primary">
									Edit
								</Link>
								<button onClick={() => handleDelete(job._id)} className="btn btn-sm btn-error" disabled={deleteMutation.isPending}>
									Delete
								</button>
							</div>
						</div>
					</div>
				))}
			</div>

			{jobs.length === 0 && (
				<div className="card bg-base-100 shadow">
					<div className="card-body text-center">
						<p>No jobs found. <Link href="/company/jobs/new" className="link link-primary">Post your first job</Link></p>
					</div>
				</div>
			)}
		</div>
	);
}
