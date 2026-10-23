import "./Header.css";
import logoImage from "../../assets/images/logo/logo.jpg";

function Header() {
    return (
        <header className="header">
            <div className="header-container">

                <div className="logo">
                    <img
                        src={logoImage}
                        alt="Pour l'Amour du Christ"
                    />
                </div>

                <nav className="navigation">
                    <a href="#accueil">Accueil</a>
                    <a href="#apropos">À propos</a>
                    <a href="#actions">Nos actions</a>
                    <a href="#galerie">Galerie</a>
                    <a href="#contact">Nous contacter</a>
                </nav>

                <a href="#contact" className="don-button">
                    ♥ Faire un don
                </a>

            </div>
        </header>
    );
}

export default Header;