"use client";

import { useState, useRef } from "react";
import apiClient from "@/lib/axios";
import toast from "react-hot-toast";

export default function ImageUpload({ value, onChange, label = "Upload Image", accept = "image/*", maxSize = 5 * 1024 * 1024 }) {
	const [uploading, setUploading] = useState(false);
	const [preview, setPreview] = useState(value || null);
	const fileInputRef = useRef(null);

	const handleFileSelect = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;

		// Validate file type
		if (!file.type.startsWith("image/")) {
			toast.error("Please select an image file");
			return;
		}

		// Validate file size
		if (file.size > maxSize) {
			toast.error(`File size must be less than ${maxSize / 1024 / 1024}MB`);
			return;
		}

		// Create preview
		const reader = new FileReader();
		reader.onloadend = () => {
			setPreview(reader.result);
		};
		reader.readAsDataURL(file);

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
			toast.success("Image uploaded successfully");
		} catch (error) {
			console.error("Upload error:", error);
			toast.error(error.message || "Failed to upload image");
			setPreview(null);
		} finally {
			setUploading(false);
		}
	};

	const handleRemove = () => {
		setPreview(null);
		onChange(null);
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	};

	return (
		<div className="space-y-2">
			{label && <label className="label">{label}</label>}
			<div className="flex items-center gap-4">
				{preview && (
					<div className="relative">
						<img src={preview} alt="Preview" className="w-32 h-32 object-cover rounded-lg" />
						<button type="button" onClick={handleRemove} className="absolute -top-2 -right-2 btn btn-sm btn-circle btn-error">
							×
						</button>
					</div>
				)}
				<div>
					<input
						ref={fileInputRef}
						type="file"
						accept={accept}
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
