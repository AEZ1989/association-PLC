import "./Gallery.css";

function Gallery() {
    const galleryItems = [
        {
            id: 1,
            title: "Distribution alimentaire",
            image: "/images/galerie-1.jpg",
        },
        {
            id: 2,
            title: "Distribution de kits scolaires",
            image: "/images/galerie-2.jpg",
        },
        {
            id: 3,
            title: "Actions solidaires",
            image: "/images/galerie-3.jpg",
        },
        {
            id: 4,
            title: "Distribution Alimentaire",
            image: "/images/galerie-4.jpg",
        },
        {
            id: 5,
            title: "Partage de repas chaud",
            image: "/images/galerie-5.jpg",
        },
        {
            id: 6,
            title: "Vie de l'association",
            image: "/images/galerie-6.jpg",
        },
    ];

    return (
        <section id="galerie" className="gallery-section">
            <div className="gallery-container">

                <div className="section-heading">
                    <span className="section-label">NOS ACTIONS EN IMAGES</span>

                    <h2>
                        Quelques moments
                        <br />
                        de notre association
                    </h2>

                    <p>
                        Retrouvez ici les moments forts de nos actions,
                        de nos rencontres et de nos engagements.
                    </p>
                </div>

                <div className="gallery-grid">
                    {galleryItems.map((item) => (
                        <div className="gallery-item" key={item.id}>
                            <img src={item.image} alt={item.title}
                                onError={(event) => {
                                    event.currentTarget.style.display = "none";
                                    event.currentTarget.nextElementSibling.style.display = "flex";
                                }} />
                            <div className="gallery-placeholder" style={{ display: "none" }}>
                                <span className="gallery-icon">♡</span>
                                <p>{item.title}</p>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Gallery;
