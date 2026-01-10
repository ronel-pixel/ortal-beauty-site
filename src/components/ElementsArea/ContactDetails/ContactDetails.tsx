import { FaEnvelope, FaInstagram, FaPhone, FaWhatsapp } from "react-icons/fa";
import "./ContactDetails.css";

export function ContactDetails() {

    const details = [
        {
            icon: <FaPhone />, 
            label: "טלפון", 
            value: "+972 51-264-5770", 
            link: "tel:+972 51-264-5770"
        },
        {
            icon: <FaWhatsapp />, 
            label: "וואטסאפ", 
            value: "שלחי הודעה", 
            link: "https://wa.me/972512645770"
        },
        {
            icon: <FaEnvelope />, 
            label: "אימייל", 
            value: "office@beauty.com", 
            link: "mailto:office@beauty.com"
        },
        {
            icon: <FaInstagram />,
            label: "אינסטגרם",
            value: "@0512ortal",
            link: "https://www.instagram.com/0512ortal?igsh=MTU1eW5rZDYwNjJ3Yw=="
        }
    ];

    return (
        <div className="ContactDetails">
            <p>צרי קשר</p>
            <ul className="contact-list">
                {details.map((detail, index) => (
                    <li key={index} className="contact-item">
                        <span className="contact-icon">{detail.icon}</span>
                        <div className="contact-text">
                            <strong>{detail.label}:</strong>
                            <br/>
                            <a href={detail.link} target="_blank" rel="noreferrer">
                                {detail.value}
                            </a>
                        </div>
                    </li>
                ))}
            </ul>
            
        </div>
    );
}
