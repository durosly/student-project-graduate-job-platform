import Link from "next/link";

export default function ForgotPasswordPage() {
	return (
		<div className="min-h-screen bg-gradient-to-br from-base-100 via-blue-50 to-purple-50 flex items-center justify-center p-4">
			<div className="w-full max-w-md">
				<div className="card bg-white shadow-xl border border-gray-200">
					<div className="card-body">
						<div className="text-center mb-8">
							<h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
								Reset Password
							</h1>
							<p className="text-gray-600 mt-2">Enter your email to receive reset instructions</p>
						</div>

						<form className="space-y-4">
							{/* Email Field */}
							<div className="form-control">
								<label className="label">
									<span className="label-text font-semibold">Email Address</span>
								</label>
								<input
									type="email"
									placeholder="you@example.com"
									className="input input-bordered focus:input-primary w-full"
									required
								/>
								<label className="label">
									<span className="label-text-alt text-xs text-gray-500">
										We'll send password reset instructions to this email
									</span>
								</label>
							</div>

							{/* Submit Button */}
							<button type="submit" className="btn btn-primary w-full text-white font-semibold mt-6">
								Send Reset Link
							</button>
						</form>

						{/* Back to Login */}
						<div className="text-center mt-6">
							<Link href="/auth/login" className="text-primary font-semibold hover:text-primary-focus">
								← Back to Sign In
							</Link>
						</div>
					</div>
				</div>

				{/* Help Text */}
				<div className="alert alert-info mt-6 shadow-lg">
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2"
							d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
					</svg>
					<span>Check your email for reset instructions. Don't see the email? Check your spam folder.</span>
				</div>
			</div>
		</div>
	);
}
