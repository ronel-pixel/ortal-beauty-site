import "./LashesAndBrows.css";
import firstImg from "../../../assets/elelash1.jpg.jpg";
import secondImg from "../../../assets/eyelash2.jpg.jpg";

export function LashesAndBrows() {
    return (
        <div className="LashesAndBrows">

			<div className="service-card">
                <div className="service-image">
                    <img src={firstImg} alt="הרמת ריסים" />
                </div>
                <div className="service-content">
                    <h2>הרמת ריסים</h2>
                    <p>
                        הדגשת הריסים הטבעיות שלך ליצירת מראה פתוח, מורם וזוהר ללא צורך במסקרה. 
                        הטיפול מעניק קימור מושלם שמחזיק לאורך שבועות ושומר על בריאות הריס.
                    </p>
                    <div className="link-wrapper">
                        <a href="#booking" className="book-now-link">הזמיני תור עכשיו</a>
                    </div>
                </div>
            </div>
            <div className="service-card">
                <div className="service-image">
                    <img src={secondImg} alt="הרמת גבות" />
                </div>
                <div className="service-content">
                    <h2>הרמת גבות</h2>
                    <p>
                        עיצוב וקיבוע השערה למראה גבות מלא, סימטרי ומעוצב. 
                        הפתרון האידיאלי לגבות סוררות או דלילות, המעניק מסגרת מושלמת לפנים במינימום מאמץ.
                    </p>
                    <div className="link-wrapper">
                        <a href="#booking" className="book-now-link">הזמיני תור עכשיו</a>
                    </div>
                </div>
            </div>

        </div>
    );
}
