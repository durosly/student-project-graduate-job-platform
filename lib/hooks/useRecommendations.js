"use client";

import { useQuery } from "@tanstack/react-query";
import apiClient from "@/lib/axios";

// Fetch recommended jobs for student
export function useRecommendations() {
	return useQuery({
		queryKey: ["recommendations"],
		queryFn: async () => {
			const { data } = await apiClient.get("/api/students/recommendations");
			return data;
		},
	});
}
