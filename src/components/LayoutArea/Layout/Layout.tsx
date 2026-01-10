import { Home } from "../../PageArea/Home/Home";
import { Footer } from "../Footer/Footer";
import { Header } from "../Header/Header";
import "./Layout.css";

export function Layout() {
    return (
        <div className="Layout">
            <header>
                <Header />
            </header>
            <main>
                <Home />
            </main>
            <footer>
                <Footer />
            </footer>

        </div>
    );
}
