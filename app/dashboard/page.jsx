import React from "react";
import AdminDashboard from "./__components/admin-dashboard";
// import EmployerDashboard from "./__components/employer-dashboard";
// import GraduateDashboard from "./__components/graduate-dashboard";

function DashboardPage() {
	const role = "Admin";
	return (
		<>
			{/* <GraduateDashboard /> */}
			{/* <EmployerDashboard /> */}
			<AdminDashboard />
		</>
	);
}

export default DashboardPage;
