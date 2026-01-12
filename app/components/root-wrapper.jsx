"use client";
import { getQueryClient } from "@/lib/query-client";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import NextTopLoader from "nextjs-toploader";

function RootWrapper({ children }) {
	const queryClient = getQueryClient();

	return (
		<QueryClientProvider client={queryClient}>
			<NextTopLoader color="var(--color-primary)" />
			{children}
			<Toaster />
		</QueryClientProvider>
	);
}

export default RootWrapper;
