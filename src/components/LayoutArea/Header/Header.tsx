import { Navbar } from "../../ElementsArea/Navbar/Navbar";
import "./Header.css";
import logoImage from "../../../assets/Logo.png.png";

export function Header() {
    return (
        <div className="Header">
            
            <Navbar />

            <div className="logo-wrapper">
                <img src={logoImage} alt="logo"></img>
            </div>

        </div>
    );
}
