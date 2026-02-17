import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "./query-client";

/**
 * Prefetch data on the server and return dehydrated state
 * @param {Function} queryFn - Function that returns a promise with data
 * @param {string|Array} queryKey - Query key for TanStack Query
 * @returns {Promise<Object>} Dehydrated state
 */
export async function prefetchQuery(queryFn, queryKey) {
	const queryClient = getQueryClient();
	await queryClient.prefetchQuery({
		queryKey: Array.isArray(queryKey) ? queryKey : [queryKey],
		queryFn,
	});
	return dehydrate(queryClient);
}

/**
 * Create a hydration boundary component
 * @param {Object} dehydratedState - Dehydrated state from prefetchQuery
 * @param {React.ReactNode} children - Children to hydrate
 * @returns {React.Component}
 */
export function createHydrationBoundary(dehydratedState, children) {
	return <HydrationBoundary state={dehydratedState}>{children}</HydrationBoundary>;
}
