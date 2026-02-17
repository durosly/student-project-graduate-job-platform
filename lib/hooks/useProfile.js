"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/axios";

// Student: Fetch student profile
export function useStudentProfile() {
	return useQuery({
		queryKey: ["student-profile"],
		queryFn: async () => {
			const { data } = await apiClient.get("/api/students/profile");
			return data;
		},
	});
}

// Student: Update student profile
export function useUpdateStudentProfile() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (profileData) => {
			const { data } = await apiClient.put("/api/students/profile", profileData);
			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["student-profile"] });
		},
	});
}

// Company: Fetch company profile
export function useCompanyProfile() {
	return useQuery({
		queryKey: ["company-profile"],
		queryFn: async () => {
			const { data } = await apiClient.get("/api/companies/profile");
			return data;
		},
	});
}

// Company: Update company profile
export function useUpdateCompanyProfile() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (profileData) => {
			const { data } = await apiClient.put("/api/companies/profile", profileData);
			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["company-profile"] });
		},
	});
}
