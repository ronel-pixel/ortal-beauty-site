import "./HairDesign.css";
import firstImg from "../../../assets/hairstyle1.jpg.jpg";
import secondImg from "../../../assets/hairstyle2.jpg.jpg";
import thirdImg from "../../../assets/hairstyle3.jpg.png";

export function HairDesign() {
    return (
        <div className="HairDesign">

			<div className="hair-images-grid">
                <div className="hair-img">
                    <img src={firstImg} alt="עיצוב שיער 1" />
                </div>
                <div className="hair-img">
                    <img src={secondImg} alt="עיצוב שיער 2" />
                </div>
                <div className="hair-img">
                    <img src={thirdImg} alt="עיצוב שיער 3" />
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
