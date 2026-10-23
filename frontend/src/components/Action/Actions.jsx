import "./Action.css";


function Actions() {

    const actions = [
        {
            title: "Dons alimentaires",
            description:
                "Distribution de denrées alimentaires aux personnes dans le besoin.",
            image: "/images/dons-alimentaires.jpg"
        },
        {
            title: "Kits scolaires",
            description:
                "Soutien à l'éducation des enfants et des jeunes.",
            image: "/images/kits-scolaires.jpg"
        },
        {
            title: "À la rencontre des démunis",
            description:
                "Partage de repas chauds avec les personnes dans le besoin.",
            image: "/images/repas-solidaires.jpg"
        },
        {
            title: "Actions culturelles",
            description:
                "Promotion des arts, des artistes et création de spectacles.",
            image: "/images/actions-culturelles.jpg"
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
