import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";

export async function POST(req) {
	try {
		const formData = await req.formData();
		const file = formData.get("file");

		if (!file) {
			return Response.json({ error: "No file provided" }, { status: 400 });
		}

		// Validate file type
		const allowedTypes = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
		if (!allowedTypes.includes(file.type)) {
			return Response.json({ error: "Invalid file type" }, { status: 400 });
		}

		// Validate file size (5MB max)
		const maxSize = 5 * 1024 * 1024; // 5MB
		if (file.size > maxSize) {
			return Response.json({ error: "File size exceeds 5MB limit" }, { status: 400 });
		}

		// Create uploads directory if it doesn't exist
		const uploadsDir = join(process.cwd(), "public", "uploads");
		if (!existsSync(uploadsDir)) {
			await mkdir(uploadsDir, { recursive: true });
		}

		// Generate unique filename
		const timestamp = Date.now();
		const randomString = Math.random().toString(36).substring(2, 15);
		const extension = file.name.split(".").pop();
		const filename = `${timestamp}-${randomString}.${extension}`;
		const filepath = join(uploadsDir, filename);

		// Convert file to buffer and save
		const bytes = await file.arrayBuffer();
		const buffer = Buffer.from(bytes);
		await writeFile(filepath, buffer);

		// Return relative path
		const relativePath = `/uploads/${filename}`;

		return Response.json({
			url: relativePath,
			filename: filename,
			size: file.size,
			type: file.type,
		});
	} catch (error) {
		console.error("Error uploading file:", error);
		return Response.json({ error: "Internal server error" }, { status: 500 });
	}
}
