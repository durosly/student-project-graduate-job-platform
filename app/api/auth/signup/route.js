import { signupSchema } from "@/schemas/signup-schema";
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export async function POST(req) {
	try {
		const body = await req.json();
		const parse = await signupSchema.safeParseAsync(body);
		if (!parse.success) {
			return new Response(JSON.stringify({ error: "validation", details: parse.error.flatten() }), {
				status: 400,
				headers: { "Content-Type": "application/json" },
			});
		}

		// Build payload for better-auth's signup endpoint. Include name and metadata.
		const { email, password, firstName, lastName, accountType } = parse.data;
		const payload = {
			email,
			password,
			name: `${firstName} ${lastName}`,
			metadata: {
				role: accountType,
				firstName,
				lastName,
			},
		};

		// Call better-auth's handler for the signup path by creating a fresh Request
		const url = new URL(req.url);
		// ensure the pathname ends with /signup so the internal handler routes correctly
		url.pathname = `${url.pathname.replace(/\/$/, "")}`;
		if (!url.pathname.endsWith("/signup")) url.pathname = `${url.pathname.replace(/\/signup$/, "")}/signup`;

		const forwarded = new Request(url.toString(), {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
		});

		const handler = toNextJsHandler(auth);
		// Delegate to better-auth's POST handler which will create the user in the DB
		return await handler.POST(forwarded);
	} catch (err) {
		console.error("Signup route error:", err);
		return new Response(JSON.stringify({ error: "server_error", message: String(err) }), {
			status: 500,
			headers: { "Content-Type": "application/json" },
		});
	}
}
