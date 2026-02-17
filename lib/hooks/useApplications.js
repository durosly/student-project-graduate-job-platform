"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/axios";

// Student: Fetch student's applications
export function useApplications(filters = {}) {
	return useQuery({
		queryKey: ["applications", filters],
		queryFn: async () => {
			const params = new URLSearchParams();
			if (filters.status) params.append("status", filters.status);
			if (filters.page) params.append("page", filters.page);
			if (filters.limit) params.append("limit", filters.limit);

			const { data } = await apiClient.get(`/api/students/applications?${params.toString()}`);
			return data;
		},
	});
}

// Student: Fetch single application
export function useApplication(applicationId) {
	return useQuery({
		queryKey: ["application", applicationId],
		queryFn: async () => {
			const { data } = await apiClient.get(`/api/students/applications/${applicationId}`);
			return data;
		},
		enabled: !!applicationId,
	});
}

// Student: Apply to job
export function useApplyToJob() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (applicationData) => {
			const { data } = await apiClient.post("/api/students/applications", applicationData);
			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["applications"] });
			queryClient.invalidateQueries({ queryKey: ["saved-jobs"] });
		},
	});
}

// Student: Withdraw application
export function useWithdrawApplication() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (applicationId) => {
			const { data } = await apiClient.delete(`/api/students/applications/${applicationId}`);
			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["applications"] });
		},
	});
}

// Company: Fetch candidates/applications
export function useCandidates(filters = {}) {
	return useQuery({
		queryKey: ["candidates", filters],
		queryFn: async () => {
			const params = new URLSearchParams();
			if (filters.jobId) params.append("jobId", filters.jobId);
			if (filters.status) params.append("status", filters.status);
			if (filters.page) params.append("page", filters.page);
			if (filters.limit) params.append("limit", filters.limit);

			const { data } = await apiClient.get(`/api/companies/candidates?${params.toString()}`);
			return data;
		},
	});
}

// Company: Fetch single candidate
export function useCandidate(candidateId) {
	return useQuery({
		queryKey: ["candidate", candidateId],
		queryFn: async () => {
			const { data } = await apiClient.get(`/api/companies/candidates/${candidateId}`);
			return data;
		},
		enabled: !!candidateId,
	});
}

// Company: Update application status
export function useUpdateApplicationStatus() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async ({ applicationId, status }) => {
			const { data } = await apiClient.put(`/api/companies/candidates/${applicationId}`, { status });
			return data;
		},
		onSuccess: (_, variables) => {
			queryClient.invalidateQueries({ queryKey: ["candidates"] });
			queryClient.invalidateQueries({ queryKey: ["candidate", variables.applicationId] });
		},
	});
}
