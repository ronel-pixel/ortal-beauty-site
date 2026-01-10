import { useState, useEffect } from "react";
import "./EditReviewModal.css";
import { ReviewModel } from "../../../Models/ReviewModel";
import { reviewService } from "../../../Services/ReviewService";
import iziToast from "izitoast";

type EditReviewModalProps = {
    review: ReviewModel | null; // null means it's a new review
    onClose: () => void;
    onSave: () => void;
};

export function EditReviewModal({ review, onClose, onSave }: EditReviewModalProps) {
    const [name, setName] = useState("");
    const [service, setService] = useState("עיצוב שיער");
    const [content, setContent] = useState("");
    const [improvements, setImprovements] = useState("");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string>("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (review) {
            setName(review.name || "");
            setService(review.serviceType || "עיצוב שיער");
            setContent(review.content || "");
            setImprovements(review.improvements || "");
            setImagePreview(review.imageUrl || "");
        }
    }, [review]);

    function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true);

        try {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("serviceType", service);
            formData.append("content", content);
            formData.append("improvements", improvements);
            
            if (imageFile) {
                formData.append("image", imageFile);
            } else if (!review && imagePreview) {
                // If it's a new review and no file but has preview (URL), keep the URL
                formData.append("imageUrl", imagePreview);
            } else if (review && imagePreview && !imageFile) {
                // If editing and no new file, keep existing URL
                formData.append("imageUrl", imagePreview);
            }

            if (review?.id) {
                // Update existing review
                await reviewService.updateReview(review.id, formData);
                iziToast.success({
                    title: 'הצלחה!',
                    message: 'ההמלצה עודכנה בהצלחה',
                    position: 'topRight'
                });
            } else {
                // Create new review
                await reviewService.addReview(formData);
                iziToast.success({
                    title: 'הצלחה!',
                    message: 'ההמלצה נוספה בהצלחה',
                    position: 'topRight'
                });
            }

            onSave();
        } catch (error) {
            console.error("שגיאה בשמירת המלצה:", error);
            iziToast.error({
                title: 'שגיאה',
                message: 'לא הצלחנו לשמור את ההמלצה',
                position: 'topRight'
            });
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{review ? "ערוך המלצה" : "הוסף המלצה חדשה"}</h2>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>

                <form onSubmit={handleSubmit} className="edit-form">
                    <label>שם הלקוחה:</label>
                    <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="הזיני שם"
                    />

                    <label>סוג השירות:</label>
                    <select 
                        value={service} 
                        onChange={(e) => setService(e.target.value)} 
                        required
                    >
                        <option value="עיצוב שיער">עיצוב שיער</option>
                        <option value="הרמת ריסים">הרמת ריסים</option>
                        <option value="גבות">גבות</option>
                    </select>

                    <label>תוכן ההמלצה:</label>
                    <textarea
                        required
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="תוכן ההמלצה"
                        rows={5}
                    />

                    <label>נקודות לשיפור:</label>
                    <textarea
                        value={improvements}
                        onChange={(e) => setImprovements(e.target.value)}
                        placeholder="נקודות לשיפור (אופציונלי)"
                        rows={3}
                    />

                    <label>תמונה:</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                    />
                    {imagePreview && (
                        <div className="image-preview-container">
                            <img src={imagePreview} alt="Preview" className="image-preview" />
                        </div>
                    )}

                    <div className="form-actions">
                        <button type="button" className="btn-cancel" onClick={onClose}>
                            ביטול
                        </button>
                        <button type="submit" className="btn-save" disabled={saving}>
                            {saving ? "שומר..." : "שמור"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

