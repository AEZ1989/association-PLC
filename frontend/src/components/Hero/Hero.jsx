import "./Hero.css";

function Hero() {
    return (
        <section id="accueil" className="hero">

            <div className="hero-overlay"></div>

            <div className="hero-content">

                <p className="hero-small-title">
                    POUR L'AMOUR DU CHRIST
                </p>

                <h1>
                    Agir avec amour,
                    <br />
                    changer des vies
                </h1>

                <p className="hero-quote">
                    « N'aimons pas en paroles et avec la langue,
                    <br />
                    mais en actions et avec vérité. »
                </p>

                <p className="hero-reference">
                    1 Jean 3:18
                </p>

                <div className="hero-buttons">

                    <a
                        href="#apropos"
                        className="primary-button"
                    >
                        Découvrir notre association
                    </a>

                    <a
                        href="#actions"
                        className="secondary-button"
                    >
                        Nos actions
                    </a>

                </div>

            </div>

        </section>
    );
}

export default Hero;