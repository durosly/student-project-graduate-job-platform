"use client";

import { useRecommendations, useSaveJob } from "@/lib/hooks";
import Link from "next/link";
import toast from "react-hot-toast";

export default function RecommendedJobs() {
	const { data, isLoading, error } = useRecommendations();
	const saveMutation = useSaveJob();

	const jobs = data?.jobs || [];

	const handleSave = async (jobId) => {
		try {
			await saveMutation.mutateAsync(jobId);
			toast.success("Job saved");
		} catch (error) {
			toast.error(error.message || "Failed to save job");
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
				<div className="alert alert-error">Error loading recommendations</div>
			</div>
		);
	}

	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-bold text-green-700">Recommended Jobs</h1>
			<p className="text-gray-600">Jobs tailored to your skills and profile</p>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{jobs.map((job) => (
					<div key={job._id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
						<div className="card-body">
							<div className="flex justify-between items-start">
								<div>
									<h2 className="card-title">{job.title}</h2>
									<p className="text-sm font-semibold text-primary">{job.company?.name || "N/A"}</p>
									<p className="text-sm text-gray-500">{job.location} • {job.type}</p>
								</div>
								<span className="badge badge-success">{job.matchScore || 0}% match</span>
							</div>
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
								<button onClick={() => handleSave(job._id)} className="btn btn-sm btn-ghost" disabled={saveMutation.isPending}>
									Save
								</button>
							</div>
						</div>
					</div>
				))}
			</div>

			{jobs.length === 0 && (
				<div className="card bg-base-100 shadow">
					<div className="card-body text-center">
						<p>No recommendations available. Complete your profile to get personalized job recommendations.</p>
						<Link href="/student/profile" className="btn btn-primary mt-4">
							Complete Profile
						</Link>
					</div>
				</div>
			)}
		</div>
	);
}
