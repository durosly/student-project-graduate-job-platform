import React from "react";
import AdminDashboard from "./__components/admin-dashboard";
import RecommendedJobs from "./__components/RecommendedJobs";
import EmployedGraduates from "./__components/EmployedGraduates";
// import EmployerDashboard from "./__components/employer-dashboard";
// import GraduateDashboard from "./__components/graduate-dashboard";

function DashboardPage() {
	const role = "Admin";
	return (
		<>
			{/* <GraduateDashboard /> */}
			{/* <EmployerDashboard /> */}
			{/* <AdminDashboard /> */}
			{/* <RecommendedJobs /> */}
			<EmployedGraduates />
		</>
	);
}

export default DashboardPage;
