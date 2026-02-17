import React from "react";
import JobDetail from "../__components/job-detail";

function JobDetailPage({ params }) {
	return <JobDetail jobId={params.id} />;
}

export default JobDetailPage;
