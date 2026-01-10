/**
 * Cloudinary Configuration
 * 
 * To use Cloudinary unsigned upload:
 * 1. Go to your Cloudinary dashboard: https://cloudinary.com/console
 * 2. Settings > Upload > Upload presets
 * 3. Create a new unsigned upload preset
 * 4. Replace the UPLOAD_PRESET value below with your preset name
 * 5. Replace CLOUD_NAME with your Cloudinary cloud name
 */

class CloudinaryConfig {
    // Cloudinary cloud name
    public readonly cloudName: string = "dkjfdfju2";
    
    // Cloudinary unsigned upload preset name
    // Update this to match your actual preset name if different
    public readonly uploadPreset: string = "ortal-preset";
    
    /**
     * Get Cloudinary upload URL for unsigned uploads
     * @returns The upload URL string
     */
    public get uploadUrl(): string {
        return `https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`;
    }
}

export const cloudinaryConfig = new CloudinaryConfig();

