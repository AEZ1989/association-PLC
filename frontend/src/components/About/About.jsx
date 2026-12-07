import "./About.css";

function About() {
    return (
        <section id="apropos" className="about-section">

            <div className="about-container">

                {/* Partie texte */}
                <div className="about-content">

                    <span className="section-label">
                        NOTRE ASSOCIATION
                    </span>

                    <h2>
                        Pour l'Amour du Christ
                    </h2>

                    <p>
                        Cette association a pour objet de soutenir les
                        personnes en difficultés et d'apporter une assistance
                        pédagogique culturelle.
                    </p>

                    <p>
                        Elle veille à subvenir, en tout ou en partie, aux
                        frais et aux besoins liés aux missions citées.
                    </p>

                    <p>
                        L'association peut également s'engager dans la
                        promotion d'arts spécifiques ou d'artistes,
                        l'initiation à des activités éducatives et
                        préventives, ainsi que la création de spectacles
                        vivants et de photographies.
                    </p>

                    <p>
                        De plus, elle organise des distributions de dons
                        alimentaires, vestimentaires, de matériel sanitaire
                        et de kits scolaires, chaque fois que l'occasion se
                        présente, à travers le monde.
                    </p>

                    <a
                        href="#actions"
                        className="primary-button about-button"
                    >
                        Découvrir nos actions
                    </a>

                </div>


                {/* Emplacement photo */}
                <div className="about-image">

                    <img
                        className="about-photo"
                        src="/images/association.png"
                        alt="Les membres de l’association Pour l’Amour du Christ"
                        onError={(event) => {
                            event.currentTarget.style.display = "none";
                            event.currentTarget.nextElementSibling.style.display = "flex";
                        }}
                    />

                    <div className="image-placeholder" style={{ display: "none" }}>

                        <span className="image-icon">
                            📷
                        </span>

                        <h3>
                            Votre photo ici
                        </h3>

                        <p>
                            Une photo représentant
                            l'association ou ses actions
                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default About;
