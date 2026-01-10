import { useState } from "react";
import "./Booking.css";

export function Booking() {

    const [message, setMessage] = useState("");

    function handleSend() {

        const phoneNumber = "972512645770";
        const text = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;

        window.open(whatsappUrl, "_blank");

    }

    return (
        <div className="Booking">

            <p>הזמיני תור</p>
            <p>כתבי לאורטל מה השירות שאת מעוניינת בו והיא תחזור אליך</p>

            <div className="booking-form">
                <textarea
                    placeholder="...היי אורטל, אשמח לקבוע תור ל"
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                />
                <button onClick={handleSend} disabled={!message.trim()}>
                    שליחה
                </button>
            </div>

        </div>
    );
}
