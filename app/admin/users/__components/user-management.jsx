"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import toast from "react-hot-toast";

export default function UserManagement() {
	const [filters, setFilters] = useState({ role: "", page: 1 });
	const queryClient = useQueryClient();

	const { data, isLoading, error } = useQuery({
		queryKey: ["admin-users", filters],
		queryFn: async () => {
			const params = new URLSearchParams();
			if (filters.role) params.append("role", filters.role);
			if (filters.page) params.append("page", filters.page.toString());

			const { data } = await apiClient.get(`/api/admin/users?${params.toString()}`);
			return data;
		},
	});

	const deleteUserMutation = useMutation({
		mutationFn: async (userId) => {
			const { data } = await apiClient.delete(`/api/admin/users?userId=${userId}`);
			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["admin-users"] });
			toast.success("User deleted successfully");
		},
		onError: (error) => {
			toast.error(error.message || "Failed to delete user");
		},
	});

	const handleDelete = (userId) => {
		if (confirm("Are you sure you want to delete this user?")) {
			deleteUserMutation.mutate(userId);
		}
	};

	if (isLoading) {
		return (
			<div className="p-6">
				<div className="skeleton h-8 w-64 mb-4"></div>
				<div className="skeleton h-64 w-full"></div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="p-6">
				<div className="alert alert-error">Error loading users</div>
			</div>
		);
	}

	const { users, pagination } = data || { users: [], pagination: {} };

	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-bold text-green-700">User Management</h1>

			{/* Filters */}
			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<div className="flex gap-4">
						<select
							className="select select-bordered"
							value={filters.role}
							onChange={(e) => setFilters({ ...filters, role: e.target.value, page: 1 })}>
							<option value="">All Roles</option>
							<option value="graduate">Graduate</option>
							<option value="employer">Employer</option>
							<option value="admin">Admin</option>
						</select>
					</div>
				</div>
			</div>

			{/* Users Table */}
			<div className="card bg-base-100 shadow">
				<div className="card-body">
					<div className="overflow-x-auto">
						<table className="table w-full">
							<thead>
								<tr>
									<th>Name</th>
									<th>Email</th>
									<th>Role</th>
									<th>Created</th>
									<th>Actions</th>
								</tr>
							</thead>
							<tbody>
								{users.map((user) => (
									<tr key={user._id}>
										<td>{user.name || "N/A"}</td>
										<td>{user.email}</td>
										<td>
											<span className="badge badge-primary">{user.role}</span>
										</td>
										<td>{new Date(user.createdAt).toLocaleDateString()}</td>
										<td>
											<button
												onClick={() => handleDelete(user._id)}
												className="btn btn-sm btn-error"
												disabled={deleteUserMutation.isPending}>
												Delete
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					{/* Pagination */}
					{pagination.pages > 1 && (
						<div className="flex justify-center gap-2 mt-4">
							<button
								className="btn btn-sm"
								disabled={filters.page === 1}
								onClick={() => setFilters({ ...filters, page: filters.page - 1 })}>
								Previous
							</button>
							<span className="self-center">
								Page {filters.page} of {pagination.pages}
							</span>
							<button
								className="btn btn-sm"
								disabled={filters.page >= pagination.pages}
								onClick={() => setFilters({ ...filters, page: filters.page + 1 })}>
								Next
							</button>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
