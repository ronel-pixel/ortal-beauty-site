import "./HairDesign.css";

export function HairDesign() {
    return (
        <div className="HairDesign">

			<div className="hair-images-grid">
                <div className="hair-img">
                    <img src="https://images.mitchatnim.co.il/customers/80103075/ce7c8ba41db34716b54c6cf4eed4be51_22.jpg" alt="עיצוב שיער 1" />
                </div>
                <div className="hair-img">
                    <img src="https://hadasholland.com/wp-content/uploads/2020/11/Facetune_30-10-2018-18-01-11-841x1024.jpg" alt="עיצוב שיער 2" />
                </div>
            </div>
            <div className="hair-content">
                <h2>עיצוב שיער</h2>
                <div className="divider"></div>
                <p>
                    תסרוקות ערב ועיצוב שיער בהתאמה אישית לכל אירוע. משיער גלי וטבעי ועד לתסרוקות מורכבות ומוקפדות, 
                    תוך שימוש בחומרים האיכותיים ביותר לשמירה על עמידות המראה לאורך כל הערב.
                </p>
                <div className="link-wrapper">
                    <a href="#booking" className="book-now-link">הזמיני תור עכשיו</a>
                </div>
            </div>

        </div>
    );
}
