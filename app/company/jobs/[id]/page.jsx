import React from "react";
import JobForm from "../__components/job-form";

function EditJobPage({ params }) {
	return <JobForm jobId={params.id} />;
}

export default EditJobPage;
