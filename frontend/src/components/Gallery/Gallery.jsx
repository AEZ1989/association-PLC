import "./Gallery.css";

// URL de la vidéo hébergée sur un stockage externe (base de données, CDN, bucket…)
const VIDEO_URL = "https://media.w3.org/2010/05/sintel/trailer.mp4";

// Image affichée avant la lecture de la vidéo
const VIDEO_POSTER =
    "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1200&h=800&fit=crop&fm=png";

function Gallery() {
    const galleryItems = [
        {
            id: 1,
            type: "video",
            title: "Vie de l'association",
            video: VIDEO_URL,
            poster: VIDEO_POSTER,
        },
        {
            id: 2,
            title: "Distribution alimentaire",
            image: "/images/galerie-1.jpg",
        },
        {
            id: 3,
            title: "Actions solidaires",
            image: "/images/galerie-3.jpg",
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
                        <div
                            className={`gallery-item${item.type === "video" ? " gallery-item--video" : ""}`}
                            key={item.id}
                        >
                            {item.type === "video" ? (
                                <video
                                    className="gallery-video"
                                    src={item.video}
                                    poster={item.poster}
                                    controls
                                    playsInline
                                    preload="metadata"
                                    aria-label={item.title}
                                />
                            ) : (
                                <>
                                    <img src={item.image} alt={item.title}
                                        onError={(event) => {
                                            event.currentTarget.style.display = "none";
                                            event.currentTarget.nextElementSibling.style.display = "flex";
                                        }} />
                                    <div className="gallery-placeholder" style={{ display: "none" }}>
                                        <span className="gallery-icon">♡</span>
                                        <p>{item.title}</p>
                                    </div>
                                </>
                            )}

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Gallery;
