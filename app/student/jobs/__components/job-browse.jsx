"use client";

import { useState } from "react";
import { useJobs } from "@/lib/hooks";
import Link from "next/link";

export default function JobBrowse() {
	const [filters, setFilters] = useState({ search: "", location: "", type: "", page: 1 });
	const { data, isLoading, error } = useJobs(filters);

	const jobs = data?.jobs || [];

	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-bold text-green-700">Browse Jobs</h1>

			{/* Filters */}
			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<input
							type="text"
							placeholder="Search jobs..."
							className="input input-bordered"
							value={filters.search}
							onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
						/>
						<input
							type="text"
							placeholder="Location"
							className="input input-bordered"
							value={filters.location}
							onChange={(e) => setFilters({ ...filters, location: e.target.value, page: 1 })}
						/>
						<select
							className="select select-bordered"
							value={filters.type}
							onChange={(e) => setFilters({ ...filters, type: e.target.value, page: 1 })}>
							<option value="">All Types</option>
							<option value="full-time">Full-time</option>
							<option value="part-time">Part-time</option>
							<option value="contract">Contract</option>
							<option value="internship">Internship</option>
						</select>
					</div>
				</div>
			</div>

			{/* Jobs Grid */}
			{isLoading ? (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{[...Array(6)].map((_, i) => (
						<div key={i} className="card bg-base-100 shadow-xl">
							<div className="skeleton h-48"></div>
							<div className="card-body">
								<div className="skeleton h-4 w-3/4"></div>
								<div className="skeleton h-4 w-1/2"></div>
							</div>
						</div>
					))}
				</div>
			) : error ? (
				<div className="alert alert-error">Error loading jobs</div>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{jobs.map((job) => (
						<div key={job._id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
							<div className="card-body">
								<h2 className="card-title">{job.title}</h2>
								<p className="text-sm font-semibold text-primary">{job.company?.name || "N/A"}</p>
								<p className="text-sm text-gray-500">{job.location} • {job.type}</p>
								<p className="text-sm line-clamp-2">{job.description}</p>
								<div className="flex flex-wrap gap-2 mt-2">
									{job.requiredSkills?.slice(0, 3).map((skill, idx) => (
										<span key={idx} className="badge badge-primary badge-outline text-xs">
											{skill}
										</span>
									))}
								</div>
								<div className="card-actions justify-end mt-4">
									<Link href={`/student/jobs/${job._id}`} className="btn btn-sm btn-primary">
										View Details
									</Link>
								</div>
							</div>
						</div>
					))}
				</div>
			)}

			{jobs.length === 0 && !isLoading && (
				<div className="card bg-base-100 shadow">
					<div className="card-body text-center">
						<p>No jobs found. Try adjusting your filters.</p>
					</div>
				</div>
			)}
		</div>
	);
}
