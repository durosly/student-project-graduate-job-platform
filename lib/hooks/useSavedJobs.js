"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/axios";

// Fetch saved jobs
export function useSavedJobs(filters = {}) {
	return useQuery({
		queryKey: ["saved-jobs", filters],
		queryFn: async () => {
			const params = new URLSearchParams();
			if (filters.page) params.append("page", filters.page);
			if (filters.limit) params.append("limit", filters.limit);

			const { data } = await apiClient.get(`/api/students/saved-jobs?${params.toString()}`);
			return data;
		},
	});
}

// Save a job
export function useSaveJob() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (jobId) => {
			const { data } = await apiClient.post("/api/students/saved-jobs", { jobId });
			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["saved-jobs"] });
		},
	});
}

// Unsave a job
export function useUnsaveJob() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (jobId) => {
			const { data } = await apiClient.delete(`/api/students/saved-jobs?jobId=${jobId}`);
			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["saved-jobs"] });
		},
	});
}
