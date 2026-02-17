"use client";

import { useJob, useApplyToJob, useSaveJob, useUnsaveJob, useSavedJobs } from "@/lib/hooks";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { applicationSchema } from "@/schemas/application-schema";
import ResumeUpload from "@/app/components/ResumeUpload";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function JobDetail({ jobId }) {
	const router = useRouter();
	const { data, isLoading } = useJob(jobId);
	const { data: savedJobsData } = useSavedJobs();
	const applyMutation = useApplyToJob();
	const saveMutation = useSaveJob();
	const unsaveMutation = useUnsaveJob();

	const job = data?.job;
	const savedJobIds = savedJobsData?.savedJobs?.map((sj) => sj.job._id.toString()) || [];
	const isSaved = savedJobIds.includes(jobId);

	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
		watch,
	} = useForm({
		resolver: zodResolver(applicationSchema),
		defaultValues: {
			jobId,
			coverLetter: "",
			resume: "",
		},
	});

	const resume = watch("resume");

	useEffect(() => {
		setValue("jobId", jobId);
	}, [jobId, setValue]);

	const onSubmit = async (formData) => {
		try {
			await applyMutation.mutateAsync(formData);
			toast.success("Application submitted successfully");
			router.push("/student/applications");
		} catch (error) {
			toast.error(error.message || "Failed to submit application");
		}
	};

	const handleSave = async () => {
		try {
			if (isSaved) {
				await unsaveMutation.mutateAsync(jobId);
				toast.success("Job unsaved");
			} else {
				await saveMutation.mutateAsync(jobId);
				toast.success("Job saved");
			}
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

	if (!job) {
		return (
			<div className="p-6">
				<div className="alert alert-error">Job not found</div>
			</div>
		);
	}

	return (
		<div className="p-6 space-y-6">
			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<div className="flex justify-between items-start">
						<div>
							<h1 className="text-3xl font-bold">{job.title}</h1>
							<p className="text-lg font-semibold text-primary mt-2">{job.company?.name || "N/A"}</p>
							<p className="text-gray-500 mt-1">
								{job.location} • {job.type}
							</p>
							{(job.salaryMin || job.salaryMax) && (
								<p className="text-gray-500">
									Salary: {job.salaryMin ? `₦${job.salaryMin.toLocaleString()}` : "Not specified"} - {job.salaryMax ? `₦${job.salaryMax.toLocaleString()}` : "Not specified"}
								</p>
							)}
						</div>
						<button onClick={handleSave} className="btn btn-ghost">
							{isSaved ? "✓ Saved" : "Save Job"}
						</button>
					</div>

					<div className="divider"></div>

					<h2 className="text-xl font-semibold">Description</h2>
					<p className="whitespace-pre-wrap">{job.description}</p>

					<div className="divider"></div>

					<h2 className="text-xl font-semibold">Required Skills</h2>
					<div className="flex flex-wrap gap-2 mt-2">
						{job.requiredSkills?.map((skill, idx) => (
							<span key={idx} className="badge badge-primary badge-outline">
								{skill}
							</span>
						))}
					</div>
				</div>
			</div>

			{/* Application Form */}
			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<h2 className="text-xl font-semibold mb-4">Apply for this Job</h2>
					<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
						<ResumeUpload value={resume} onChange={(url) => setValue("resume", url)} />

						<div className="form-control">
							<label className="label">
								<span className="label-text">Cover Letter</span>
							</label>
							<textarea className="textarea textarea-bordered" rows="6" {...register("coverLetter")}></textarea>
						</div>

						<div className="form-control mt-6">
							<button type="submit" className="btn btn-primary" disabled={applyMutation.isPending}>
								{applyMutation.isPending ? "Submitting..." : "Submit Application"}
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
}
