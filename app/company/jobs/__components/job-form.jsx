"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobSchema } from "@/schemas/job-schema";
import { useJob, useCreateJob, useUpdateJob } from "@/lib/hooks";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useEffect } from "react";

export default function JobForm({ jobId }) {
	const router = useRouter();
	const isEdit = !!jobId;
	const { data, isLoading: loadingJob } = useJob(jobId);
	const createMutation = useCreateJob();
	const updateMutation = useUpdateJob();

	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
	} = useForm({
		resolver: zodResolver(jobSchema),
		defaultValues: {
			title: "",
			description: "",
			location: "",
			type: "full-time",
			requiredSkills: [],
		},
	});

	useEffect(() => {
		if (data?.job) {
			setValue("title", data.job.title);
			setValue("description", data.job.description);
			setValue("location", data.job.location);
			setValue("type", data.job.type);
			setValue("salaryMin", data.job.salaryMin);
			setValue("salaryMax", data.job.salaryMax);
			setValue("requiredSkills", data.job.requiredSkills || []);
			setValue("status", data.job.status);
		}
	}, [data, setValue]);

	const onSubmit = async (formData) => {
		try {
			if (isEdit) {
				await updateMutation.mutateAsync({ jobId, ...formData });
				toast.success("Job updated successfully");
			} else {
				await createMutation.mutateAsync(formData);
				toast.success("Job created successfully");
			}
			router.push("/company/jobs");
		} catch (error) {
			toast.error(error.message || `Failed to ${isEdit ? "update" : "create"} job`);
		}
	};

	if (loadingJob && isEdit) {
		return (
			<div className="p-6">
				<div className="skeleton h-8 w-64 mb-4"></div>
				<div className="skeleton h-64 w-full"></div>
			</div>
		);
	}

	return (
		<div className="p-6">
			<h1 className="text-2xl font-bold text-green-700 mb-4">{isEdit ? "Edit Job" : "Post New Job"}</h1>
			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
						<div className="form-control">
							<label className="label">
								<span className="label-text">Job Title *</span>
							</label>
							<input type="text" className={`input input-bordered ${errors.title ? "input-error" : ""}`} {...register("title")} />
							{errors.title && <span className="label-text-alt text-error">{errors.title.message}</span>}
						</div>

						<div className="form-control">
							<label className="label">
								<span className="label-text">Description *</span>
							</label>
							<textarea className={`textarea textarea-bordered ${errors.description ? "textarea-error" : ""}`} rows="6" {...register("description")}></textarea>
							{errors.description && <span className="label-text-alt text-error">{errors.description.message}</span>}
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="form-control">
								<label className="label">
									<span className="label-text">Location *</span>
								</label>
								<input type="text" className={`input input-bordered ${errors.location ? "input-error" : ""}`} {...register("location")} />
								{errors.location && <span className="label-text-alt text-error">{errors.location.message}</span>}
							</div>

							<div className="form-control">
								<label className="label">
									<span className="label-text">Job Type *</span>
								</label>
								<select className={`select select-bordered ${errors.type ? "select-error" : ""}`} {...register("type")}>
									<option value="full-time">Full-time</option>
									<option value="part-time">Part-time</option>
									<option value="contract">Contract</option>
									<option value="internship">Internship</option>
								</select>
								{errors.type && <span className="label-text-alt text-error">{errors.type.message}</span>}
							</div>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="form-control">
								<label className="label">
									<span className="label-text">Minimum Salary</span>
								</label>
								<input type="number" className="input input-bordered" {...register("salaryMin", { valueAsNumber: true })} />
							</div>

							<div className="form-control">
								<label className="label">
									<span className="label-text">Maximum Salary</span>
								</label>
								<input type="number" className="input input-bordered" {...register("salaryMax", { valueAsNumber: true })} />
								{errors.salaryMax && <span className="label-text-alt text-error">{errors.salaryMax.message}</span>}
							</div>
						</div>

						<div className="form-control">
							<label className="label">
								<span className="label-text">Required Skills (comma-separated) *</span>
							</label>
							<input
								type="text"
								className={`input input-bordered ${errors.requiredSkills ? "input-error" : ""}`}
								placeholder="React, Node.js, MongoDB"
								{...register("requiredSkills", {
									setValueAs: (value) => (value ? value.split(",").map((s) => s.trim()).filter(Boolean) : []),
								})}
							/>
							{errors.requiredSkills && <span className="label-text-alt text-error">{errors.requiredSkills.message}</span>}
						</div>

						{isEdit && (
							<div className="form-control">
								<label className="label">
									<span className="label-text">Status</span>
								</label>
								<select className="select select-bordered" {...register("status")}>
									<option value="active">Active</option>
									<option value="closed">Closed</option>
								</select>
							</div>
						)}

						<div className="form-control mt-6">
							<button type="submit" className="btn btn-primary" disabled={createMutation.isPending || updateMutation.isPending}>
								{createMutation.isPending || updateMutation.isPending ? "Saving..." : isEdit ? "Update Job" : "Post Job"}
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
}
