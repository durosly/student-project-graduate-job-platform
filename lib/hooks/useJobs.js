"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/axios";

// Fetch all jobs (public)
export function useJobs(filters = {}) {
	return useQuery({
		queryKey: ["jobs", filters],
		queryFn: async () => {
			const params = new URLSearchParams();
			if (filters.search) params.append("search", filters.search);
			if (filters.location) params.append("location", filters.location);
			if (filters.type) params.append("type", filters.type);
			if (filters.skills) params.append("skills", filters.skills);
			if (filters.page) params.append("page", filters.page);
			if (filters.limit) params.append("limit", filters.limit);

			const { data } = await apiClient.get(`/api/jobs?${params.toString()}`);
			return data;
		},
	});
}

// Fetch single job
export function useJob(jobId) {
	return useQuery({
		queryKey: ["job", jobId],
		queryFn: async () => {
			const { data } = await apiClient.get(`/api/jobs/${jobId}`);
			return data;
		},
		enabled: !!jobId,
	});
}

// Company: Fetch company's jobs
export function useCompanyJobs(filters = {}) {
	return useQuery({
		queryKey: ["company-jobs", filters],
		queryFn: async () => {
			const params = new URLSearchParams();
			if (filters.status) params.append("status", filters.status);
			if (filters.page) params.append("page", filters.page);
			if (filters.limit) params.append("limit", filters.limit);

			const { data } = await apiClient.get(`/api/companies/jobs?${params.toString()}`);
			return data;
		},
	});
}

// Company: Create job
export function useCreateJob() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (jobData) => {
			const { data } = await apiClient.post("/api/companies/jobs", jobData);
			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["company-jobs"] });
			queryClient.invalidateQueries({ queryKey: ["jobs"] });
		},
	});
}

// Company: Update job
export function useUpdateJob() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async ({ jobId, ...jobData }) => {
			const { data } = await apiClient.put(`/api/companies/jobs/${jobId}`, jobData);
			return data;
		},
		onSuccess: (_, variables) => {
			queryClient.invalidateQueries({ queryKey: ["company-jobs"] });
			queryClient.invalidateQueries({ queryKey: ["job", variables.jobId] });
			queryClient.invalidateQueries({ queryKey: ["jobs"] });
		},
	});
}

// Company: Delete job
export function useDeleteJob() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (jobId) => {
			const { data } = await apiClient.delete(`/api/companies/jobs/${jobId}`);
			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["company-jobs"] });
			queryClient.invalidateQueries({ queryKey: ["jobs"] });
		},
	});
}
