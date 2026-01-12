import React from "react";
import { Menu } from "lucide-react";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth-middleware";
import { redirect } from "next/navigation";

const studentRoutes = [
	{ path: "/student", label: "Overview" },
	{ path: "/student/profile", label: "My Profile" },
	{ path: "/student/jobs", label: "Browse Jobs" },
	{ path: "/student/recommendations", label: "Recommended Jobs" },
	{ path: "/student/applications", label: "My Applications" },
	{ path: "/student/saved", label: "Saved Jobs" },
];

async function StudentLayout({ children }) {
	const user = await getCurrentUser();

	if (!user) {
		redirect("/auth/login");
	}

	if (user.role !== "graduate") {
		redirect("/dashboard");
	}

	return (
		<div className="drawer lg:drawer-open">
			<input id="student-drawer" type="checkbox" className="drawer-toggle" />
			<div className="drawer-content">
				<div className="navbar bg-base-100 shadow-sm">
					<div className="flex-1">
						<label htmlFor="student-drawer" className="btn btn-ghost drawer-button lg:hidden">
							<Menu className="size-5" />
						</label>
						<Link href="/student" className="btn btn-ghost text-xl">
							FUPRE Connect - Student
						</Link>
					</div>
					<div className="flex gap-2">
						<div className="dropdown dropdown-end">
							<div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
								<div className="w-10 rounded-full">
									<img alt="User avatar" src={user.image || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"} />
								</div>
							</div>
							<ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
								<li>
									<Link href="/student/profile">Profile</Link>
								</li>
								<li>
									<a>Settings</a>
								</li>
								<li>
									<a href="/api/auth/sign-out">Logout</a>
								</li>
							</ul>
						</div>
					</div>
				</div>
				{children}
			</div>
			<div className="drawer-side">
				<label htmlFor="student-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
				<div className="bg-base-200 text-base-content min-h-full w-80 p-4">
					<ul className="menu w-full">
						{studentRoutes.map((route) => (
							<li key={route.path}>
								<Link href={route.path}>{route.label}</Link>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}

export default StudentLayout;
