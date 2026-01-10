import { useEffect, useState } from "react";
import "./About.css";
import { reviewService } from "../../../Services/ReviewService";

export function About() {

    const [reviewsCount, setReviewsCount] = useState(0);

    useEffect(() => {
        reviewService.getAllReviews()
            .then(reviews => setReviewsCount(reviews.length))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="About">

            <div className="profile-header">
                <div className="profile-image">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop" alt="אורטל" />
                </div>
                <div className="profile-title">
                    <h1>אורטל רחל מדר</h1>
                    <p>אמנית שיער, גבות וריסים</p>
                </div>
            </div>
            <div className="professional-info">
                <div>
                    <h3>הניסיון שלי</h3>
                    <p>אחרי שנים בתעשיית היופי, התמחיתי בשיטות המתקדמות ביותר לשלמות המראה והפנים. הניסיון שלי כולל עבודה עם מאות לקוחות, והפקות אופנה מובילות.</p>
                </div>
                <div>
                    <h3>השכלה והכשרות</h3>
                    <p>התחלתי את דרכי במוסדות המובילים בארץ ובעולם. אני מאמינה בלמידה מתמדת ומשתתפת בהשתלמויות מקצועיות בכל שנה כדי להביא ללקוחותיי את הטרנדים והטכנולוגיות החדשניות ביותר.</p>
                </div>
                <div>
                    <h3>התשוקה שלי</h3>
                    <p>עבורי, יופי הוא לא רק איפור – הוא ביטחון עצמי. התשוקה שלי היא לראות את החיוך של הלקוחה במראה כשהיא רואה את הגרסה הכי טובה של עצמה, תוך שמירה על מראה טבעי ויוקרתי.</p>
                </div>
            </div>
            <div className="stats-container">
                <div className="stat-box">
                    <span className="number">500+</span>
                    <span className="label">לקוחות מרוצות</span>
                </div>
                <div className="stat-box highlight">
                    <span className="number">{reviewsCount}</span>
                    <span className="label">המלצות באתר</span>
                </div>
                <div className="stat-box">
                    <span className="label">בוגרת מצטיינת</span>
                    <span className="institute">ירין שחף</span>
                </div>
            </div>
            

        </div>
    );
}
