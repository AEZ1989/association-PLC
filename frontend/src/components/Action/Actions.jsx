import "./Action.css";


function Actions() {

    const actions = [
        {
            title: "Dons alimentaires",
            description:
                "Distribution de denrées alimentaires aux personnes dans le besoin.",
            image: "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=800&h=600&fit=crop&fm=png"
        },
        {
            title: "Kits scolaires",
            description:
                "Soutien à l'éducation des enfants et des jeunes.",
            image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop&fm=png"
        },
        {
            title: "À la rencontre des démunis",
            description:
                "Partage de repas chauds avec les personnes dans le besoin.",
            image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop&fm=png"
        }
    ];

    return (
        <section id="actions" className="actions-section">

            <div className="actions-container">

                <div className="section-heading">

                    <span className="section-label">
                        NOS ACTIONS
                    </span>

                    <h2>
                        Des actions concrètes pour un monde meilleur
                    </h2>

                    <p>
                        À travers ses différentes actions, notre association
                        cherche à apporter une aide concrète aux personnes
                        qui en ont besoin.
                    </p>

                </div>


                <div className="actions-grid">

                    {actions.map((action, index) => (

                        <article
                            className="action-card"
                            key={index}
                        >

                            {/* Zone photo */}
                            <div className="action-image">

                                {action.image ? (

                                    <img
                                        src={action.image}
                                        alt={action.title}
                                        onError={(event) => {
                                            event.currentTarget.style.display = "none";
                                            event.currentTarget.nextElementSibling.style.display = "flex";
                                        }}
                                    />

                                ) : (

                                    <div className="image-placeholder" style={{ display: "none" }}>

                                        <span>
                                            📷
                                        </span>

                                        <p>
                                            Votre photo ici
                                        </p>

                                    </div>

                                )}

                            </div>


                            {/* Contenu */}
                            <div className="action-content">

                                <h3>
                                    {action.title}
                                </h3>

                                <p>
                                    {action.description}
                                </p>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Actions;
