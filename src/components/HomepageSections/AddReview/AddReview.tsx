import React, { useState } from "react";
import "./AddReview.css";
import iziToast from "izitoast";
import { reviewService } from "../../../Services/ReviewService";

export function AddReview() {

    const [name, setName] = useState("");
    const [service, setService] = useState("עיצוב שיער");
    const [content, setContent] = useState("");
    const [improvements, setImprovements] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string>("");

    const defaultImages: {[kay: string]: string} = {
        "עיצוב שיער": "https://mit4mit.s3.amazonaws.com/uploads/blog/2018-02-15/pic/5a853d4f1ea33ccb5a8b5208-compressed.jpeg",
        "הרמת ריסים": "https://www.sergio.co.il/wp-content/uploads/2023/05/%D7%94%D7%A8%D7%9E%D7%AA-%D7%A8%D7%99%D7%A1%D7%99%D7%9D.jpg",
        "הרמת גבות": "https://www.thepositiv.com/wp-content/uploads/2024/10/18977-780x470.jpg"
    };

    function handleImageFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            setImageUrl(""); // Clear URL input when file is selected
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    }

    function handleImageUrlChange(e: React.ChangeEvent<HTMLInputElement>) {
        const url = e.target.value;
        setImageUrl(url);
        if (url) {
            setImageFile(null); // Clear file when URL is entered
            setImagePreview(url);
        } else {
            setImagePreview("");
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        try {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("serviceType", service);
            formData.append("content", content);
            formData.append("improvements", improvements);

            if (imageFile) {
                formData.append("image", imageFile);
            } else {
                const finalImage = imageUrl || defaultImages[service];
                formData.append("imageUrl", finalImage);
            }

            await reviewService.addReview(formData);

            iziToast.success({
                title: 'הצלחה!',
                message: 'תודה על ההמלצה שלך!',
                position: 'topRight'
            });

            sendEmailToOrtal(service, name, improvements);

            // Reset form
            setName("");
            setService("עיצוב שיער");
            setContent("");
            setImprovements("");
            setImageUrl("");
            setImageFile(null);
            setImagePreview("");

            // Reset file input
            const fileInput = document.getElementById("imageFile") as HTMLInputElement;
            if (fileInput) fileInput.value = "";
        } catch (err) {
            console.error("שגיאה:", err);
            iziToast.error({
                title: 'שגיאה',
                message: 'לא הצלחנו לשלוח את ההמלצה, נסי שוב מאוחר יותר',
                position: 'topRight'
            });
        }
    };

    const sendEmailToOrtal = (service: string, name: string, improve: string) => {
        console.log(`שולח אימייל לאורטל: "יש נקודות לשיפור ב${service}: ${improve} ${name}"`);
    };

    return (
        <div className="AddReview">

			<h3>כתבי המלצה</h3>
            <form onSubmit={handleSubmit}>

                <label>השם שלך:</label>
                <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label>סוג השירות:</label>
                <select value={service} onChange={(e) => setService(e.target.value)} required>
                    <option value="עיצוב שיער">עיצוב שיער</option>
                    <option value="הרמת ריסים">הרמת ריסים</option>
                    <option value="גבות">גבות</option>
                </select>

                <label>חווית הלקוחה:</label>
                <textarea 
                    required 
                    value={content} 
                    onChange={(e) => setContent(e.target.value)} 
                    placeholder="איך הייתה החוויה שלך?"
                />

                <label>תמונה (אופציונלי):</label>
                <input
                    id="imageFile"
                    type="file"
                    accept="image/*"
                    onChange={handleImageFileChange}
                    style={{ marginBottom: "10px" }}
                />
                
                <input 
                    type="text" 
                    value={imageUrl} 
                    onChange={handleImageUrlChange} 
                    placeholder="או הדביקי קישור לתמונה"
                />

                {imagePreview && (
                    <div className="image-preview-wrapper">
                        <img src={imagePreview} alt="Preview" className="image-preview" />
                    </div>
                )}

                <label>נקודות לשיפור:</label>
                <textarea 
                    value={improvements} 
                    onChange={(e) => setImprovements(e.target.value)} 
                    placeholder="משהו שנוכל להשתפר בו?"
                />

                <button type="submit">שלחי המלצה</button>
            </form>

        </div>
    );
}
