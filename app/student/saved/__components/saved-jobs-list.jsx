"use client";

import { useSavedJobs, useUnsaveJob } from "@/lib/hooks";
import Link from "next/link";
import toast from "react-hot-toast";

export default function SavedJobsList() {
	const { data, isLoading, error } = useSavedJobs();
	const unsaveMutation = useUnsaveJob();

	const savedJobs = data?.savedJobs || [];

	const handleUnsave = async (jobId) => {
		try {
			await unsaveMutation.mutateAsync(jobId);
			toast.success("Job unsaved");
		} catch (error) {
			toast.error(error.message || "Failed to unsave job");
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
				<div className="alert alert-error">Error loading saved jobs</div>
			</div>
		);
	}

	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-bold text-green-700">Saved Jobs</h1>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{savedJobs.map((savedJob) => {
					const job = savedJob.job;
					return (
						<div key={savedJob._id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
							<div className="card-body">
								<h2 className="card-title">{job?.title || "N/A"}</h2>
								<p className="text-sm font-semibold text-primary">{job?.company?.name || "N/A"}</p>
								<p className="text-sm text-gray-500">{job?.location || "N/A"} • {job?.type || "N/A"}</p>
								<p className="text-sm line-clamp-2">{job?.description || ""}</p>
								<div className="flex flex-wrap gap-2 mt-2">
									{job?.requiredSkills?.slice(0, 3).map((skill, idx) => (
										<span key={idx} className="badge badge-primary badge-outline text-xs">
											{skill}
										</span>
									))}
								</div>
								<div className="card-actions justify-end mt-4">
									<Link href={`/student/jobs/${job?._id}`} className="btn btn-sm btn-primary">
										View Details
									</Link>
									<button onClick={() => handleUnsave(job?._id)} className="btn btn-sm btn-error" disabled={unsaveMutation.isPending}>
										Unsave
									</button>
								</div>
							</div>
						</div>
					);
				})}
			</div>

			{savedJobs.length === 0 && (
				<div className="card bg-base-100 shadow">
					<div className="card-body text-center">
						<p>No saved jobs. <Link href="/student/jobs" className="link link-primary">Browse jobs</Link> to save them.</p>
					</div>
				</div>
			)}
		</div>
	);
}
