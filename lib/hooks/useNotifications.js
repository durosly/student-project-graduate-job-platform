"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/axios";

// Fetch notifications (placeholder - would need API route)
export function useNotifications(filters = {}) {
	return useQuery({
		queryKey: ["notifications", filters],
		queryFn: async () => {
			// TODO: Implement notifications API route
			return { notifications: [], unreadCount: 0 };
		},
		refetchInterval: 30000, // Poll every 30 seconds
	});
}
