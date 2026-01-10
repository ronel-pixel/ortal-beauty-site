import { useState } from "react";
import "./AdminLogin.css";
import { Link, Route, useNavigate } from "react-router-dom";
import { reviewService } from "../../../Services/ReviewService";
import logoImage from "../../../assets/Logo.png.png";
import { Header } from "../../LayoutArea/Header/Header";
import { Layout } from "../../LayoutArea/Layout/Layout";

export function AdminLogin() {

    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleLogin() {
        if (!password.trim()) {
            setError("אנא הזיני סיסמא");
            return;
        }

        try {
            const isValid = await reviewService.login(password);
            if (isValid) {
                sessionStorage.setItem("isLoggedIn", "true");
                navigate("/admin/panel");
            } else {
                setError("הסיסמא שגויה");
            }
        } catch (err) {
            console.error("Login error:", err);
            setError("שגיאה בהתחברות, נסי שוב");
        }
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === "Enter") {
            handleLogin();
        }
    }

    return (
       
        <div className="AdminLogin">
            
            <div className="login-card">
                <Link to="/" className="logo-container">
                    <img src={logoImage} alt="Ortal Logo" className="login-logo" />
                </Link>
                
                <h2>אזור ניהול</h2>
                <p className="login-subtitle">הזיני סיסמא כדי להיכנס</p>
                
                <div className="input-wrapper">
                    <input
                        type="password"
                        placeholder="הזיני סיסמא"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            if (error) setError(""); // Clear error on input
                        }}
                        onKeyDown={handleKeyDown}
                        className={error ? "input-error" : ""}
                        autoFocus
                    />
                </div>
                
                <button onClick={handleLogin} className="login-button">
                    כניסה
                </button>
                
                {error && <p className="error-msg">{error}</p>}
            </div>
        </div>
    );
}
