"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { studentProfileSchema } from "@/schemas/profile-schema";
import { useStudentProfile, useUpdateStudentProfile } from "@/lib/hooks";
import ImageUpload from "@/app/components/ImageUpload";
import ResumeUpload from "@/app/components/ResumeUpload";
import toast from "react-hot-toast";
import { useEffect } from "react";

export default function StudentProfileForm() {
	const { data, isLoading } = useStudentProfile();
	const updateMutation = useUpdateStudentProfile();

	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
		watch,
	} = useForm({
		resolver: zodResolver(studentProfileSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			degree: "",
			graduationYear: null,
			skills: [],
			bio: "",
			location: "",
			phone: "",
		},
	});

	useEffect(() => {
		if (data?.profile) {
			setValue("firstName", data.profile.firstName || "");
			setValue("lastName", data.profile.lastName || "");
			setValue("degree", data.profile.degree || "");
			setValue("graduationYear", data.profile.graduationYear || null);
			setValue("skills", data.profile.skills || []);
			setValue("bio", data.profile.bio || "");
			setValue("location", data.profile.location || "");
			setValue("phone", data.profile.phone || "");
			setValue("profileImage", data.profile.profileImage || "");
			setValue("resume", data.profile.resume || "");
		}
	}, [data, setValue]);

	const profileImage = watch("profileImage");
	const resume = watch("resume");

	if (isLoading) {
		return (
			<div className="p-6">
				<div className="skeleton h-8 w-64 mb-4"></div>
				<div className="skeleton h-64 w-full"></div>
			</div>
		);
	}

	const onSubmit = async (formData) => {
		try {
			await updateMutation.mutateAsync(formData);
			toast.success("Profile updated successfully");
		} catch (error) {
			toast.error(error.message || "Failed to update profile");
		}
	};

	return (
		<div className="p-6">
			<h1 className="text-2xl font-bold text-green-700 mb-4">Student Profile</h1>
			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="form-control">
								<label className="label">
									<span className="label-text">First Name *</span>
								</label>
								<input type="text" className={`input input-bordered ${errors.firstName ? "input-error" : ""}`} {...register("firstName")} />
								{errors.firstName && <span className="label-text-alt text-error">{errors.firstName.message}</span>}
							</div>

							<div className="form-control">
								<label className="label">
									<span className="label-text">Last Name *</span>
								</label>
								<input type="text" className={`input input-bordered ${errors.lastName ? "input-error" : ""}`} {...register("lastName")} />
								{errors.lastName && <span className="label-text-alt text-error">{errors.lastName.message}</span>}
							</div>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="form-control">
								<label className="label">
									<span className="label-text">Degree</span>
								</label>
								<input type="text" className="input input-bordered" {...register("degree")} />
							</div>

							<div className="form-control">
								<label className="label">
									<span className="label-text">Graduation Year</span>
								</label>
								<input type="number" className="input input-bordered" {...register("graduationYear", { valueAsNumber: true })} />
							</div>
						</div>

						<div className="form-control">
							<label className="label">
								<span className="label-text">Skills (comma-separated)</span>
							</label>
							<input
								type="text"
								className="input input-bordered"
								placeholder="React, Node.js, MongoDB"
								{...register("skills", {
									setValueAs: (value) => (value ? value.split(",").map((s) => s.trim()).filter(Boolean) : []),
								})}
							/>
						</div>

						<div className="form-control">
							<label className="label">
								<span className="label-text">Bio</span>
							</label>
							<textarea className="textarea textarea-bordered" rows="4" {...register("bio")}></textarea>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="form-control">
								<label className="label">
									<span className="label-text">Location</span>
								</label>
								<input type="text" className="input input-bordered" {...register("location")} />
							</div>

							<div className="form-control">
								<label className="label">
									<span className="label-text">Phone</span>
								</label>
								<input type="tel" className="input input-bordered" {...register("phone")} />
							</div>
						</div>

						<ImageUpload label="Profile Image" value={profileImage} onChange={(url) => setValue("profileImage", url)} />
						<ResumeUpload value={resume} onChange={(url) => setValue("resume", url)} />

						<div className="form-control mt-6">
							<button type="submit" className="btn btn-primary" disabled={updateMutation.isPending}>
								{updateMutation.isPending ? "Saving..." : "Save Profile"}
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	);
}
