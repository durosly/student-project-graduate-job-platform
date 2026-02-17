import { auth } from "./auth";
import { User } from "@/models";
import { headers } from "next/headers";

/**
 * Get current user from session (for server components)
 * @returns {Promise<Object|null>} User object or null
 */
export async function getCurrentUser() {
	try {
		const headersList = await headers();
		const session = await auth.api.getSession({
			headers: headersList,
		});
		if (!session || !session.user) {
			return null;
		}

		const user = await User.findById(session.user.id);
		return user;
	} catch (error) {
		console.error("Error getting current user:", error);
		return null;
	}
}

/**
 * Get current user from request (for API routes)
 * @param {Request} req - Next.js request object
 * @returns {Promise<Object|null>} User object or null
 */
export async function getCurrentUserFromRequest(req) {
	try {
		const session = await auth.api.getSession({
			headers: req.headers,
		});
		if (!session || !session.user) {
			return null;
		}

		const user = await User.findById(session.user.id);
		return user;
	} catch (error) {
		console.error("Error getting current user:", error);
		return null;
	}
}

/**
 * Require authentication - throws error if not authenticated (for API routes)
 * @param {Request} req - Next.js request object
 * @returns {Promise<Object>} User object
 * @throws {Response} 401 if not authenticated
 */
export async function requireAuth(req) {
	const user = await getCurrentUserFromRequest(req);
	if (!user) {
		throw new Response(JSON.stringify({ error: "Unauthorized", message: "Authentication required" }), {
			status: 401,
			headers: { "Content-Type": "application/json" },
		});
	}
	return user;
}

/**
 * Require specific role(s) - throws error if user doesn't have required role
 * @param {Object} user - User object
 * @param {string|string[]} roles - Required role(s)
 * @throws {Response} 403 if user doesn't have required role
 */
export function requireRole(user, roles) {
	const userRole = user.role;
	const allowedRoles = Array.isArray(roles) ? roles : [roles];

	// Map role names for compatibility
	const roleMap = {
		graduate: "graduate",
		student: "graduate",
		employer: "employer",
		company: "employer",
		admin: "admin",
	};

	const mappedUserRole = roleMap[userRole] || userRole;

	if (!allowedRoles.includes(mappedUserRole)) {
		throw new Response(
			JSON.stringify({
				error: "Forbidden",
				message: `Access denied. Required role: ${allowedRoles.join(" or ")}`,
			}),
			{
				status: 403,
				headers: { "Content-Type": "application/json" },
			}
		);
	}
}

/**
 * Helper to check if user has role
 * @param {Object} user - User object
 * @param {string|string[]} roles - Role(s) to check
 * @returns {boolean}
 */
export function hasRole(user, roles) {
	if (!user) return false;
	const userRole = user.role;
	const allowedRoles = Array.isArray(roles) ? roles : [roles];

	const roleMap = {
		graduate: "graduate",
		student: "graduate",
		employer: "employer",
		company: "employer",
		admin: "admin",
	};

	const mappedUserRole = roleMap[userRole] || userRole;
	return allowedRoles.includes(mappedUserRole);
}
