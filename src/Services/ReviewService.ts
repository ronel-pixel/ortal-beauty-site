import { 
    collection, 
    getDocs, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    doc,
    query,
    orderBy,
    Timestamp 
} from "firebase/firestore";
import { db } from "../Firebase/FirebaseConfig";
import { ReviewModel } from "../Models/ReviewModel";
import { cloudinaryService } from "./CloudinaryService";

class ReviewService {
    private readonly COLLECTION_NAME = "reviews";

    /**
     * Get all reviews from Firestore
     * @returns Array of ReviewModel objects
     */
    public async getAllReviews(): Promise<ReviewModel[]> {
        try {
            console.log("📖 Fetching all reviews from Firestore...");
            
            const reviewsCollection = collection(db, this.COLLECTION_NAME);
            
            // Try to order by createdAt, but fallback to simple query if field doesn't exist
            let querySnapshot;
            try {
                const q = query(reviewsCollection, orderBy("createdAt", "desc"));
                querySnapshot = await getDocs(q);
            } catch (orderError: any) {
                // If orderBy fails (e.g., no createdAt field), fetch without ordering
                console.warn("⚠️ Could not order by createdAt, fetching all reviews:", orderError.message);
                querySnapshot = await getDocs(reviewsCollection);
            }
            
            const reviews: ReviewModel[] = [];
            querySnapshot.forEach((docSnapshot) => {
                const data = docSnapshot.data();
                // Firestore IDs are strings, but keep as string for consistency
                // Components can handle both string and number IDs
                reviews.push({
                    id: docSnapshot.id, // Firestore document ID (string)
                    name: data.name,
                    serviceType: data.serviceType,
                    content: data.content,
                    imageUrl: data.imageUrl,
                    improvements: data.improvements,
                });
            });

            console.log(`✅ Fetched ${reviews.length} reviews from Firestore`);
            return reviews;
        } catch (error: any) {
            console.error("❌ Error fetching reviews from Firestore:", error);
            throw new Error(`Failed to fetch reviews: ${error.message}`);
        }
    }

    /**
     * Login - Keep existing logic for hardcoded password
     * @param password The password to verify
     * @returns Promise<boolean> indicating if login is successful
     */
    public async login(password: string): Promise<boolean> {
        // For now, verify against hardcoded password
        // In production, this would be an API call or Firebase Auth
        return password === "Ortal123";
    }

    /**
     * Add a new review to Firestore
     * If an image file is provided, upload it to Cloudinary first
     * @param formData FormData containing review fields and optional image file
     * @returns Promise<ReviewModel> The created review
     */
    public async addReview(formData: FormData): Promise<ReviewModel> {
        try {
            console.log("=== FormData Entries (Add Review) ===");
            formData.forEach((value, key) => {
                if (value instanceof File) {
                    console.log(`${key}: [File] ${value.name}, size: ${value.size} bytes, type: ${value.type}`);
                } else {
                    console.log(`${key}: ${value}`);
                }
            });
            console.log("=====================================");

            // Extract data from FormData
            const name = formData.get("name") as string;
            const serviceType = formData.get("serviceType") as string;
            const content = formData.get("content") as string;
            const improvements = formData.get("improvements") as string || "";
            const imageFile = formData.get("image") as File | null;
            const imageUrl = formData.get("imageUrl") as string | null;

            let finalImageUrl = imageUrl || "";

            // Upload image to Cloudinary if a file is provided
            if (imageFile && imageFile instanceof File) {
                console.log("📤 Uploading image to Cloudinary...");
                if (!cloudinaryService.isConfigured()) {
                    throw new Error("Cloudinary is not configured. Please update CloudinaryConfig.ts");
                }
                finalImageUrl = await cloudinaryService.uploadImage(imageFile);
                console.log("✅ Image uploaded to Cloudinary:", finalImageUrl);
            }

            // Create review object for Firestore
            const reviewData: any = {
                name: name,
                serviceType: serviceType,
                content: content,
                imageUrl: finalImageUrl,
                improvements: improvements,
                createdAt: Timestamp.now(),
                updatedAt: Timestamp.now()
            };

            // Add document to Firestore
            console.log("💾 Saving review to Firestore...");
            const reviewsCollection = collection(db, this.COLLECTION_NAME);
            const docRef = await addDoc(reviewsCollection, reviewData);
            
            console.log("✅ Review added to Firestore with ID:", docRef.id);

            // Return the created review
            const createdReview: ReviewModel = {
                id: docRef.id,
                name: reviewData.name,
                serviceType: reviewData.serviceType,
                content: reviewData.content,
                imageUrl: reviewData.imageUrl,
                improvements: reviewData.improvements,
            };

            return createdReview;
        } catch (error: any) {
            console.error("❌ Add Review Error:", error);
            throw error;
        }
    }

    /**
     * Update an existing review in Firestore
     * If a new image file is provided, upload it to Cloudinary first
     * @param id The document ID of the review to update
     * @param formData FormData containing review fields and optional image file
     * @returns Promise<ReviewModel> The updated review
     */
    public async updateReview(id: string | number, formData: FormData): Promise<ReviewModel> {
        try {
            console.log("=== FormData Entries (Update Review) ===");
            formData.forEach((value, key) => {
                if (value instanceof File) {
                    console.log(`${key}: [File] ${value.name}, size: ${value.size} bytes, type: ${value.type}`);
                } else {
                    console.log(`${key}: ${value}`);
                }
            });
            console.log("========================================");

            // Convert id to string (Firestore uses string IDs)
            const docId = typeof id === "number" ? id.toString() : id;

            // Extract data from FormData
            const name = formData.get("name") as string;
            const serviceType = formData.get("serviceType") as string;
            const content = formData.get("content") as string;
            const improvements = formData.get("improvements") as string || "";
            const imageFile = formData.get("image") as File | null;
            const imageUrl = formData.get("imageUrl") as string | null;

            // Build update object
            const updateData: any = {
                name: name,
                serviceType: serviceType,
                content: content,
                improvements: improvements,
                updatedAt: Timestamp.now()
            };

            // Handle image: upload new file or keep existing URL
            if (imageFile && imageFile instanceof File) {
                console.log("📤 Uploading new image to Cloudinary...");
                if (!cloudinaryService.isConfigured()) {
                    throw new Error("Cloudinary is not configured. Please update CloudinaryConfig.ts");
                }
                const uploadedUrl = await cloudinaryService.uploadImage(imageFile);
                updateData.imageUrl = uploadedUrl;
                console.log("✅ New image uploaded to Cloudinary:", uploadedUrl);
            } else if (imageUrl) {
                // Keep existing or provided URL
                updateData.imageUrl = imageUrl;
            }
            // If neither imageFile nor imageUrl, keep existing imageUrl in Firestore (don't update)

            // Update document in Firestore
            console.log("💾 Updating review in Firestore...");
            const reviewDocRef = doc(db, this.COLLECTION_NAME, docId);
            await updateDoc(reviewDocRef, updateData);
            
            console.log("✅ Review updated in Firestore:", docId);

            // Return the updated review
            const updatedReview: ReviewModel = {
                id: docId,
                name: updateData.name,
                serviceType: updateData.serviceType,
                content: updateData.content,
                imageUrl: updateData.imageUrl,
                improvements: updateData.improvements,
            };

            return updatedReview;
        } catch (error: any) {
            console.error("❌ Update Review Error:", error);
            if (error.code === "not-found") {
                throw new Error(`Review with ID ${id} not found`);
            }
            throw error;
        }
    }

    /**
     * Delete a review from Firestore
     * @param id The document ID of the review to delete
     * @returns Promise<void>
     */
    public async deleteReview(id: string | number): Promise<void> {
        try {
            // Convert id to string (Firestore uses string IDs)
            const docId = typeof id === "number" ? id.toString() : id;
            
            console.log("🗑️ Deleting review from Firestore:", docId);
            const reviewDocRef = doc(db, this.COLLECTION_NAME, docId);
            await deleteDoc(reviewDocRef);
            
            console.log("✅ Review deleted from Firestore:", docId);
        } catch (error: any) {
            console.error("❌ Delete Review Error:", error);
            if (error.code === "not-found") {
                throw new Error(`Review with ID ${id} not found`);
            }
            throw error;
        }
    }
}

export const reviewService = new ReviewService();
