export const dashboardRoutes = [
	// Graduate Routes
	{ path: "/dashboard", label: "Overview", roles: ["Graduate", "Employer", "Admin"] },
	{ path: "/dashboard/jobs", label: "Job Listings", roles: ["Graduate"] },
	{ path: "/dashboard/recommendations", label: "Recommended Jobs", roles: ["Graduate"] },
	{ path: "/dashboard/applications", label: "My Applications", roles: ["Graduate"] },
	{ path: "/dashboard/profile", label: "My Profile", roles: ["Graduate"] },

	// Employer Routes
	{ path: "/dashboard/post-job", label: "Post a Job", roles: ["Employer"] },
	{ path: "/dashboard/manage-jobs", label: "Manage Job Posts", roles: ["Employer"] },
	{ path: "/dashboard/candidates", label: "View Candidates", roles: ["Employer"] },

	// Admin / Career Office Routes
	{ path: "/dashboard/analytics", label: "Analytics", roles: ["Admin"] },
	{ path: "/dashboard/employment-tracking", label: "Employment Tracking", roles: ["Admin"] },
	{ path: "/dashboard/reports", label: "Reports", roles: ["Admin"] },
	{ path: "/dashboard/users", label: "User Management", roles: ["Admin"] },
	{ path: "/dashboard/settings", label: "System Settings", roles: ["Admin"] },

	// Shared (optional)
	{ path: "/dashboard/notifications", label: "Notifications", roles: ["Graduate", "Employer", "Admin"] },
];
