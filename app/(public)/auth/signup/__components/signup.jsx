"use client";

import Link from "next/link";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { signupSchema } from "@/schemas/signup-schema";

function SignupForm() {
	const {
		register,
		handleSubmit,
		formState: { errors },
		watch,
	} = useForm({
		resolver: zodResolver(signupSchema),
		defaultValues: {
			accountType: "graduate",
			firstName: "",
			lastName: "",
			email: "",
			password: "",
			confirmPassword: "",
			agreeTerms: false,
		},
	});

	const mutation = useMutation({
		mutationFn: (formData) => axios.post("/api/auth/signup", formData),
		onSuccess: (res) => {
			toast.success("Account created — please check your email if verification is required");
		},
		onError: (err) => {
			const msg = err?.response?.data?.message || err?.response?.data?.error || err.message || "Signup failed";
			toast.error(msg);
		},
	});

	const onSubmit = (data) => {
		mutation.mutate(data);
	};

	const password = watch("password");

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
			{/* Account Type Selection */}
			<div className="form-control">
				<label className="label">
					<span className="label-text font-semibold">I am a...</span>
				</label>
				<div className="flex gap-2">
					<label className="flex-1">
						<input type="radio" {...register("accountType")} className="radio radio-primary" value="graduate" />
						<span className="ml-2">Graduate</span>
					</label>
					<label className="flex-1">
						<input type="radio" {...register("accountType")} className="radio radio-primary" value="employer" />
						<span className="ml-2">Employer</span>
					</label>
				</div>
				{errors.accountType && <span className="text-error text-sm mt-1">{errors.accountType.message}</span>}
			</div>

			{/* First Name */}
			<div className="form-control">
				<label className="label">
					<span className="label-text font-semibold">First Name</span>
				</label>
				<input
					type="text"
					placeholder="John"
					{...register("firstName")}
					className={`input input-bordered focus:input-primary w-full ${errors.firstName ? "input-error" : ""}`}
				/>
				{errors.firstName && <span className="text-error text-sm mt-1">{errors.firstName.message}</span>}
			</div>

			{/* Last Name */}
			<div className="form-control">
				<label className="label">
					<span className="label-text font-semibold">Last Name</span>
				</label>
				<input
					type="text"
					placeholder="Doe"
					{...register("lastName")}
					className={`input input-bordered focus:input-primary w-full ${errors.lastName ? "input-error" : ""}`}
				/>
				{errors.lastName && <span className="text-error text-sm mt-1">{errors.lastName.message}</span>}
			</div>

			{/* Email Field */}
			<div className="form-control">
				<label className="label">
					<span className="label-text font-semibold">Email Address</span>
				</label>
				<input
					type="email"
					placeholder="you@example.com"
					{...register("email")}
					className={`input input-bordered focus:input-primary w-full ${errors.email ? "input-error" : ""}`}
				/>
				{errors.email && <span className="text-error text-sm mt-1">{errors.email.message}</span>}
			</div>

			{/* Password Field */}
			<div className="form-control">
				<label className="label">
					<span className="label-text font-semibold">Password</span>
				</label>
				<input
					type="password"
					placeholder="••••••••"
					{...register("password")}
					className={`input input-bordered focus:input-primary w-full ${errors.password ? "input-error" : ""}`}
				/>
				<label className="label">
					<span className="label-text-alt text-xs text-gray-500">At least 8 characters with uppercase, lowercase, and numbers</span>
				</label>
				{errors.password && <span className="text-error text-sm mt-1">{errors.password.message}</span>}
			</div>

			{/* Confirm Password */}
			<div className="form-control">
				<label className="label">
					<span className="label-text font-semibold">Confirm Password</span>
				</label>
				<input
					type="password"
					placeholder="••••••••"
					{...register("confirmPassword")}
					className={`input input-bordered focus:input-primary w-full ${errors.confirmPassword ? "input-error" : ""}`}
				/>
				{errors.confirmPassword && <span className="text-error text-sm mt-1">{errors.confirmPassword.message}</span>}
			</div>

			{/* Terms Checkbox */}
			<label className="label cursor-pointer gap-2 mt-2">
				<input type="checkbox" {...register("agreeTerms")} className="checkbox checkbox-primary checkbox-sm" />
				<span className="label-text text-sm">
					I agree to the{" "}
					<Link href="/terms-of-service" className="text-primary font-semibold hover:text-primary-focus">
						Terms of Service
					</Link>{" "}
					and{" "}
					<Link href="/privacy-policy" className="text-primary font-semibold hover:text-primary-focus">
						Privacy Policy
					</Link>
				</span>
			</label>
			{errors.agreeTerms && <span className="text-error text-sm mt-1 block">{errors.agreeTerms.message}</span>}

			{/* Sign Up Button */}
			<button type="submit" disabled={mutation.isLoading} className="btn btn-primary w-full text-white font-semibold mt-6">
				{mutation.isLoading ? "Creating account..." : "Create Account"}
			</button>
		</form>
	);
}

export default SignupForm;
