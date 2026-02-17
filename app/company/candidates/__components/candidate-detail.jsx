"use client";

import { useCandidate, useUpdateApplicationStatus } from "@/lib/hooks";
import Link from "next/link";
import toast from "react-hot-toast";

export default function CandidateDetail({ candidateId }) {
	const { data, isLoading, error } = useCandidate(candidateId);
	const updateStatusMutation = useUpdateApplicationStatus();

	const { application, studentProfile } = data || {};

	const handleStatusUpdate = async (newStatus) => {
		try {
			await updateStatusMutation.mutateAsync({ applicationId: candidateId, status: newStatus });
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

	if (error || !application) {
		return (
			<div className="p-6">
				<div className="alert alert-error">Error loading candidate details</div>
			</div>
		);
	}

	return (
		<div className="p-6 space-y-6">
			<Link href="/company/candidates" className="btn btn-ghost">
				← Back to Candidates
			</Link>

			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<h1 className="text-2xl font-bold">{application.student?.name || "N/A"}</h1>
					<p className="text-gray-500">{application.student?.email}</p>

					<div className="divider"></div>

					<h2 className="text-xl font-semibold">Application Details</h2>
					<p>
						<strong>Job:</strong> {application.job?.title}
					</p>
					<p>
						<strong>Status:</strong>{" "}
						<span className={`badge ${application.status === "hired" ? "badge-success" : application.status === "shortlisted" ? "badge-info" : application.status === "rejected" ? "badge-error" : "badge-warning"}`}>
							{application.status}
						</span>
					</p>
					<p>
						<strong>Applied:</strong> {new Date(application.appliedAt).toLocaleDateString()}
					</p>

					{application.coverLetter && (
						<div className="mt-4">
							<h3 className="font-semibold">Cover Letter</h3>
							<p className="mt-2 whitespace-pre-wrap">{application.coverLetter}</p>
						</div>
					)}

					{application.resume && (
						<div className="mt-4">
							<h3 className="font-semibold">Resume</h3>
							<a href={application.resume} target="_blank" rel="noopener noreferrer" className="link link-primary">
								View Resume
							</a>
						</div>
					)}

					{studentProfile && (
						<>
							<div className="divider"></div>
							<h2 className="text-xl font-semibold">Student Profile</h2>
							<p>
								<strong>Degree:</strong> {studentProfile.degree || "N/A"}
							</p>
							<p>
								<strong>Graduation Year:</strong> {studentProfile.graduationYear || "N/A"}
							</p>
							{studentProfile.skills && studentProfile.skills.length > 0 && (
								<div className="mt-2">
									<strong>Skills:</strong>
									<div className="flex flex-wrap gap-2 mt-2">
										{studentProfile.skills.map((skill, idx) => (
											<span key={idx} className="badge badge-primary badge-outline">
												{skill}
											</span>
										))}
									</div>
								</div>
							)}
							{studentProfile.bio && (
								<div className="mt-4">
									<strong>Bio:</strong>
									<p className="mt-2">{studentProfile.bio}</p>
								</div>
							)}
						</>
					)}

					<div className="card-actions justify-end mt-6">
						{application.status !== "hired" && (
							<select className="select select-bordered" value={application.status} onChange={(e) => handleStatusUpdate(e.target.value)}>
								<option value="pending">Pending</option>
								<option value="shortlisted">Shortlisted</option>
								<option value="rejected">Rejected</option>
								<option value="hired">Hired</option>
							</select>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
