import { useEffect, useState } from "react";
import "./AdminPage.css";
import { useNavigate } from "react-router-dom";
import { ReviewModel } from "../../../Models/ReviewModel";
import { reviewService } from "../../../Services/ReviewService";
import { ReviewCard } from "../../ElementsArea/ReviewCard/ReviewCard";
import { EditReviewModal } from "../EditReviewModal/EditReviewModal";
import iziToast from "izitoast";

export function AdminPage() {
    const navigate = useNavigate();
    const [reviews, setReviews] = useState<ReviewModel[]>([]);
    const [selectedReview, setSelectedReview] = useState<ReviewModel | null>(null);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const auth = sessionStorage.getItem("isLoggedIn");
        if (auth !== "true") {
            navigate("/admin/login");
            return;
        }
        loadReviews();
    }, [navigate]);

    async function loadReviews() {
        try {
            setLoading(true);
            const data = await reviewService.getAllReviews();
            setReviews(data);
        } catch (error) {
            console.error("שגיאה בטעינת המלצות:", error);
            iziToast.error({
                title: 'שגיאה',
                message: 'לא הצלחנו לטעון את ההמלצות',
                position: 'topRight'
            });
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(reviewId: number | string | undefined) {
        if (!reviewId) return;
        
        const confirmed = window.confirm("האם את בטוחה שברצונך למחוק המלצה זו?");
        if (!confirmed) return;

        try {
            await reviewService.deleteReview(reviewId);
            iziToast.success({
                title: 'הצלחה!',
                message: 'ההמלצה נמחקה בהצלחה',
                position: 'topRight'
            });
            loadReviews(); // Reload the list
        } catch (error) {
            console.error("שגיאה במחיקת המלצה:", error);
            iziToast.error({
                title: 'שגיאה',
                message: 'לא הצלחנו למחוק את ההמלצה',
                position: 'topRight'
            });
        }
    }

    function handleEditClick(review: ReviewModel) {
        setSelectedReview(review);
        setShowEditModal(true);
    }

    function handleCloseModal() {
        setShowEditModal(false);
        setShowAddModal(false);
        setSelectedReview(null);
    }

    function handleReviewSaved() {
        loadReviews();
        handleCloseModal();
    }

    function handleLogout() {
        sessionStorage.removeItem("isLoggedIn");
        navigate("/admin/login");
    }

    if (loading) {
        return (
            <div className="AdminPage">
                <div className="loading">טוען...</div>
            </div>
        );
    }

    return (
        <div className="AdminPage">
            <div className="admin-header">
                <h1>אזור ניהול המלצות</h1>
                <div className="header-actions">
                    <button className="btn-add" onClick={() => setShowAddModal(true)}>
                        הוסף המלצה חדשה
                    </button>
                    <button className="btn-logout" onClick={handleLogout}>
                        התנתקי
                    </button>
                </div>
            </div>

            <div className="reviews-grid">
                {reviews.length === 0 ? (
                    <p className="empty-message">אין המלצות להצגה</p>
                ) : (
                    reviews.map(review => (
                        <div key={review.id} className="admin-review-card">
                            <ReviewCard review={review} />
                            <div className="card-actions">
                                <button 
                                    className="btn-edit" 
                                    onClick={() => handleEditClick(review)}
                                >
                                    ערוך
                                </button>
                                <button 
                                    className="btn-delete" 
                                    onClick={() => handleDelete(review.id)}
                                >
                                    מחק
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {showEditModal && selectedReview && (
                <EditReviewModal
                    review={selectedReview}
                    onClose={handleCloseModal}
                    onSave={handleReviewSaved}
                />
            )}

            {showAddModal && (
                <EditReviewModal
                    review={null}
                    onClose={handleCloseModal}
                    onSave={handleReviewSaved}
                />
            )}
        </div>
    );
}
