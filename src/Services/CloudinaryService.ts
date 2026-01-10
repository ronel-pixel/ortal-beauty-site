import { cloudinaryConfig } from "../Utils/CloudinaryConfig";

class CloudinaryService {
    /**
     * Upload an image file to Cloudinary using unsigned upload preset
     * @param file The image file to upload
     * @returns Promise with the secure URL of the uploaded image
     */
    public async uploadImage(file: File): Promise<string> {
        try {
            console.log("☁️ Uploading image to Cloudinary:", {
                fileName: file.name,
                fileSize: file.size,
                fileType: file.type
            });

            // Create FormData for Cloudinary upload
            const formData = new FormData();
            formData.append("file", file);
            formData.append("upload_preset", cloudinaryConfig.uploadPreset);
            
            // Optional: Add folder to organize uploads
            // formData.append("folder", "reviews");

            // Upload to Cloudinary
            const response = await fetch(cloudinaryConfig.uploadUrl, {
                method: "POST",
                body: formData
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ error: { message: "Unknown error" } }));
                console.error("❌ Cloudinary upload error:", errorData);
                throw new Error(errorData.error?.message || `Upload failed with status: ${response.status}`);
            }

            const data = await response.json();
            console.log("✅ Cloudinary upload success:", {
                publicId: data.public_id,
                secureUrl: data.secure_url,
                width: data.width,
                height: data.height
            });

            // Return the secure URL
            return data.secure_url;
        } catch (error: any) {
            console.error("❌ Cloudinary upload failed:", error);
            throw new Error(`Failed to upload image: ${error.message}`);
        }
    }

    /**
     * Validate that Cloudinary is configured
     * @returns boolean indicating if configuration is valid
     */
    public isConfigured(): boolean {
        const isConfigured = !!(
            cloudinaryConfig.cloudName &&
            cloudinaryConfig.cloudName !== "YOUR_CLOUD_NAME" &&
            cloudinaryConfig.uploadPreset &&
            cloudinaryConfig.uploadPreset !== "YOUR_UPLOAD_PRESET"
        );
        
        if (!isConfigured) {
            console.warn("⚠️ Cloudinary is not properly configured. Please verify CloudinaryConfig.ts has valid credentials.");
            console.warn("Current values:", {
                cloudName: cloudinaryConfig.cloudName,
                uploadPreset: cloudinaryConfig.uploadPreset
            });
        }
        
        return isConfigured;
    }
}

export const cloudinaryService = new CloudinaryService();

