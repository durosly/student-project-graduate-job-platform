"use client";

import { useState, useRef } from "react";
import apiClient from "@/lib/axios";
import toast from "react-hot-toast";

export default function ResumeUpload({ value, onChange, label = "Upload Resume" }) {
	const [uploading, setUploading] = useState(false);
	const fileInputRef = useRef(null);
	const maxSize = 5 * 1024 * 1024; // 5MB

	const handleFileSelect = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;

		// Validate file type (PDF only)
		if (file.type !== "application/pdf") {
			toast.error("Please select a PDF file");
			return;
		}

		// Validate file size
		if (file.size > maxSize) {
			toast.error("File size must be less than 5MB");
			return;
		}

		// Upload file
		setUploading(true);
		try {
			const formData = new FormData();
			formData.append("file", file);

			const { data } = await apiClient.post("/api/upload", formData, {
				headers: {
					"Content-Type": "multipart/form-data",
				},
			});

			onChange(data.url);
			toast.success("Resume uploaded successfully");
		} catch (error) {
			console.error("Upload error:", error);
			toast.error(error.message || "Failed to upload resume");
		} finally {
			setUploading(false);
		}
	};

	const handleRemove = () => {
		onChange(null);
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	};

	return (
		<div className="space-y-2">
			{label && <label className="label">{label}</label>}
			<div className="flex items-center gap-4">
				{value && (
					<div className="flex items-center gap-2">
						<a href={value} target="_blank" rel="noopener noreferrer" className="link link-primary">
							View Resume
						</a>
						<button type="button" onClick={handleRemove} className="btn btn-sm btn-error">
							Remove
						</button>
					</div>
				)}
				<div>
					<input
						ref={fileInputRef}
						type="file"
						accept="application/pdf"
						onChange={handleFileSelect}
						disabled={uploading}
						className="file-input file-input-bordered w-full max-w-xs"
					/>
					{uploading && <p className="text-sm text-gray-500 mt-1">Uploading...</p>}
				</div>
			</div>
		</div>
	);
}
