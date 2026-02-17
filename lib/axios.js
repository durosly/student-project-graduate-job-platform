import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_BASE_URL || process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000";

export const apiClient = axios.create({
	baseURL,
	headers: {
		"Content-Type": "application/json",
	},
	withCredentials: true,
});

// Request interceptor - add auth token if available
apiClient.interceptors.request.use(
	(config) => {
		// Better Auth handles cookies automatically, so we don't need to add tokens manually
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

// Response interceptor - handle errors
apiClient.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response) {
			// Server responded with error status
			const { status, data } = error.response;

			if (status === 401) {
				// Unauthorized - redirect to login
				if (typeof window !== "undefined") {
					window.location.href = "/auth/login";
				}
			}

			return Promise.reject({
				message: data?.error || data?.message || "An error occurred",
				status,
				data,
			});
		} else if (error.request) {
			// Request made but no response
			return Promise.reject({
				message: "Network error. Please check your connection.",
				status: 0,
			});
		} else {
			// Something else happened
			return Promise.reject({
				message: error.message || "An unexpected error occurred",
				status: 0,
			});
		}
	}
);

export default apiClient;
