import { Link } from "react-router-dom";
import { ContactDetails } from "../../ElementsArea/ContactDetails/ContactDetails";
import { NavLinks } from "../../ElementsArea/NavLinks/NavLinks";
import "./Footer.css";

export function Footer() {
    return (
        <div className="Footer">
            <div className="footer-content">
                <NavLinks className="footer-nav" />
                
                <div className="contact-section">
                    <h3 className="contact-heading">צרי קשר</h3>
                    <div className="contact-icons">
                        {/* Placeholder for react-icons - Replace with your icons */}
                        {/* Example: <FaInstagram />, <FaWhatsapp />, <FaEnvelope />, etc. */}
                        <div className="icon-placeholder"></div>
                        <div className="icon-placeholder"></div>
                        <div className="icon-placeholder"></div>
                    </div>
                    <ContactDetails />
                </div>
            </div>

            {/* Secret admin link separator */}
            <Link to="/admin/login" className="footer-separator" aria-label="Admin Login">
                <hr className="separator-line" />
            </Link>

            {/* Credits section */}
            <div className="credits-section">
                <p className="credits-text">Enclave © 2026</p>
            </div>
        </div>
    );
}
