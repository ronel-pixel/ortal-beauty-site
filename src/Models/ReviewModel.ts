export class ReviewModel {
	public id?: number | string; // Support both number (legacy) and string (Firestore)
    public name?: string;
    public serviceType?: string;
    public content?: string;
    public imageUrl?: string;
    public imageFile?: File | Blob; // For file uploads
    public improvements?: string; 
}
