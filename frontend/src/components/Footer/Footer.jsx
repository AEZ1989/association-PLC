import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-content">

                    <div className="footer-brand">
                        <h2>Pour l'Amour du Christ</h2>

                        <p>
                            Agir avec amour, soutenir les personnes en
                            difficulté et apporter une aide concrète
                            à ceux qui en ont besoin.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h3>Navigation</h3>

                        <a href="#accueil">Accueil</a>
                        <a href="#apropos">À propos</a>
                        <a href="#actions">Nos actions</a>
                        <a href="#galerie">Galerie</a>
                        <a href="#contact">Nous contacter</a>
                    </div>

                    <div className="footer-contact">
                        <h3>Nous contacter</h3>

                        <p>
                            Pour toute question ou demande
                            d'information, n'hésitez pas à nous contacter.
                        </p>

                        <a href="#contact">
                            Envoyer un message
                        </a>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} Pour l'Amour du Christ.
                        Tous droits réservés.
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;