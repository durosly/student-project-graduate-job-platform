import React from "react";
import CandidateDetail from "../__components/candidate-detail";

function CandidateDetailPage({ params }) {
	return <CandidateDetail candidateId={params.id} />;
}

export default CandidateDetailPage;
