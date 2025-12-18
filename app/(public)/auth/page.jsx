import Link from "next/link";

export default function AuthPage() {
	return (
		<div className="min-h-screen bg-gradient-to-br from-base-100 via-blue-50 to-purple-50 flex items-center justify-center p-4">
			<div className="w-full max-w-md">
				<div className="card bg-white shadow-xl border border-gray-200">
					<div className="card-body">
						<div className="text-center mb-6">
							<h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
								FUPRE Connect
							</h1>
							<p className="text-gray-600 mt-2">Welcome back</p>
						</div>

						<div className="flex gap-2">
							<Link href="/auth/login" className="flex-1">
								<button className="btn btn-primary w-full text-white">Sign In</button>
							</Link>
							<Link href="/auth/signup" className="flex-1">
								<button className="btn btn-outline btn-primary w-full">Sign Up</button>
							</Link>
						</div>
					</div>
				</div>

				<div className="text-center mt-6 text-sm text-gray-600">
					<p>Continue exploring as a guest or create an account</p>
				</div>
			</div>
		</div>
	);
}
