import "./LashesAndBrows.css";

export function LashesAndBrows() {
    return (
        <div className="LashesAndBrows">

			<div className="service-card">
                <div className="service-image">
                    <img src="https://static.wixstatic.com/media/fc614c_e7f80e792d9540169c378f64fcfe58fc~mv2.jpeg/v1/fill/w_640,h_400,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/fc614c_e7f80e792d9540169c378f64fcfe58fc~mv2.jpeg" alt="הרמת ריסים" />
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
                    <img src="https://www.glowtech.co.il/wp-content/uploads/2023/09/%D7%A4%D7%95%D7%A1%D7%98%D7%99%D7%9D-%D7%AA%D7%94%D7%9C%D7%99%D7%9A-%D7%A2%D7%91%D7%95%D7%93%D7%94-_%D7%A4%D7%95%D7%A1%D7%98-16-03-scaled.jpg" alt="הרמת גבות" />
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
