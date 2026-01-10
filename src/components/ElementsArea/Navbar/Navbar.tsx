import { useState } from "react";
import "./Navbar.css";
import { NavLinks } from "../NavLinks/NavLinks";

export function Navbar() {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="Navbar">

            <button
                className={`menu-btn ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="navigation-bar">
                <div className="hamburger-box">
                    <div className="line"></div>
                    <div className="line"></div>
                    <div className="line"></div>
                    <div className="line"></div>
                </div>
            </button>
            <nav className={`menu-dropdown ${isOpen ? 'open' : ''}`}>
                
                    <NavLinks className="nav-list" onItemClick={() => setIsOpen(false)} />
                    <li><a href="https://www.instagram.com/0512ortal?igsh=MTU1eW5rZDYwNjJ3Yw==" onClick={() => setIsOpen(false)}>עמוד האינסטגרם שלי</a></li>
                
            </nav>

        </div>
    );
}