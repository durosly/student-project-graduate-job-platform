import React from "react";
import { dashboardRoutes } from "./route-list";
import { Menu } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

function DashboardLayout({ children }) {
	const role = "Admin";
	return (
		<div className="drawer lg:drawer-open">
			<input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
			<div className="drawer-content">
				<div className="navbar bg-base-100 shadow-sm">
					<div className="flex-1">
						<label htmlFor="my-drawer-2" className="btn btn-ghost drawer-button lg:hidden">
							<Menu className="size-5" />
						</label>
						<Link href="/dashboard" className="btn btn-ghost text-xl">
							<Image src="/logo.png" alt="Logo" width={100} height={32} className="mr-2" />
						</Link>
					</div>
					<div className="flex gap-2">
						<div className="dropdown dropdown-end">
							<div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
								<div className="w-10 rounded-full">
									<img
										alt="Tailwind CSS Navbar component"
										src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
									/>
								</div>
							</div>
							<ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
								<li>
									<a className="justify-between">
										Profile
										<span className="badge">New</span>
									</a>
								</li>
								<li>
									<a>Settings</a>
								</li>
								<li>
									<a>Logout</a>
								</li>
							</ul>
						</div>
					</div>
				</div>
				{/* Page content here */}
				{children}
			</div>
			<div className="drawer-side">
				<label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
				<div className="bg-base-200 text-base-content min-h-full w-80 p-4">
					<ul className="menu w-full">
						{/* Sidebar content here */}
						{dashboardRoutes
							.filter((route) => route.roles.includes(role))
							.map((route) => (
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

export default DashboardLayout;
