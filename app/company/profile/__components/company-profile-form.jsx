"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { companyProfileSchema } from "@/schemas/profile-schema";
import { useCompanyProfile, useUpdateCompanyProfile } from "@/lib/hooks";
import ImageUpload from "@/app/components/ImageUpload";
import toast from "react-hot-toast";

export default function CompanyProfileForm() {
	const { data, isLoading } = useCompanyProfile();
	const updateMutation = useUpdateCompanyProfile();

	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
		watch,
	} = useForm({
		resolver: zodResolver(companyProfileSchema),
		defaultValues: data?.profile || {},
	});

	const logo = watch("logo");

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
			<h1 className="text-2xl font-bold text-green-700 mb-4">Company Profile</h1>
			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
						<div className="form-control">
							<label className="label">
								<span className="label-text">Company Name *</span>
							</label>
							<input type="text" className={`input input-bordered ${errors.companyName ? "input-error" : ""}`} {...register("companyName")} />
							{errors.companyName && <span className="label-text-alt text-error">{errors.companyName.message}</span>}
						</div>

						<div className="form-control">
							<label className="label">
								<span className="label-text">Industry</span>
							</label>
							<input type="text" className="input input-bordered" {...register("industry")} />
						</div>

						<div className="form-control">
							<label className="label">
								<span className="label-text">Website</span>
							</label>
							<input type="url" className="input input-bordered" {...register("website")} />
						</div>

						<div className="form-control">
							<label className="label">
								<span className="label-text">Description</span>
							</label>
							<textarea className="textarea textarea-bordered" rows="5" {...register("description")}></textarea>
						</div>

						<ImageUpload label="Company Logo" value={logo} onChange={(url) => setValue("logo", url)} />

						<div className="form-control">
							<label className="label">
								<span className="label-text">Location</span>
							</label>
							<input type="text" className="input input-bordered" {...register("location")} />
						</div>

						<div className="form-control">
							<label className="label">
								<span className="label-text">Company Size</span>
							</label>
							<select className="select select-bordered" {...register("size")}>
								<option value="">Select size</option>
								<option value="1-10">1-10</option>
								<option value="11-50">11-50</option>
								<option value="51-200">51-200</option>
								<option value="201-500">201-500</option>
								<option value="501-1000">501-1000</option>
								<option value="1000+">1000+</option>
							</select>
						</div>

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
