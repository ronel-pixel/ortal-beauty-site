import { useEffect, useState } from "react";
import "./About.css";
import { reviewService } from "../../../Services/ReviewService";
import ortalJpg from "../../../assets/ortal.jpg.jpg"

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
                    <img src={ortalJpg} alt="אורטל" />
                </div>
                <div className="profile-title">
                    <h1>אורטל רחל מדר</h1>
                    <p>אמנית שיער, גבות וריסים</p>
                </div>
            </div>
            <div className="professional-info">
                <div>
                    <h3>הניסיון שלי</h3>
                    <p>מעל שנתיים בתעשיית היופי, מתמחה בשיטות מתקדמות להרמת ריסים ותסרוקות מושלמות – תוצאות טבעיות ועמידות לכל לקוחה.</p>
                </div>
                <div>
                    <h3>השכלה והכשרות</h3>
                    <p>התחלתי במוסד מס' 1 בארץ, ירין שחף, והמשכתי ב-GLOWTECH להעמקת הידע. אני מאמינה בלמידה מתמדת ומשתתפת בהשתלמויות כדי להביא לך את החומרים והשיטות הטובות ביותר – ללא פשרות על איכות.</p>
                </div>
                <div>
                    <h3>התשוקה שלי</h3>
                    <p>יופי עבורי הוא ביטחון עצמי. התשוקה שלי היא לראות את החיוך של הלקוחה במראה כשהיא רואה את הגרסה הכי טובה שלה, במראה טבעי ויוקרתי – אין מספק יותר מזה</p>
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
