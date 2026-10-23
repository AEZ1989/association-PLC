import { useState } from "react";

import "./Contact.css";


function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [status, setStatus] = useState("");

    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

const handleSubmit = async (event) => {

    event.preventDefault();

    setStatus("Envoi du message...");

    try {

        const response = await fetch(
            "http://localhost:4000/api/contact",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(formData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Une erreur est survenue.");
        }

        console.log("Réponse du serveur :", data);

        setStatus("Votre message a bien été envoyé.");

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });

    } catch (error) {

        console.error("Erreur :", error);

        setStatus(
            "Impossible d'envoyer le message. Veuillez réessayer."
        );
    }
};

    return (

        <section id="contact" className="contact-section">

            <div className="contact-container">

                {/* Partie gauche */}

                <div className="contact-info">

                    <span className="section-label">
                        CONTACT
                    </span>

                    <h2>
                        Nous contacter
                    </h2>

                    <p>
                        Vous souhaitez obtenir des informations,
                        proposer votre aide ou simplement échanger
                        avec notre association ?
                    </p>

                    <p>
                        Remplissez le formulaire et nous vous
                        répondrons dans les meilleurs délais.
                    </p>


                    <div className="contact-details">

                        <div className="contact-detail">

                            <span className="contact-icon">
                                ✉
                            </span>

                            <div>
                                <strong>Email</strong>

                                <p>
                                    contact@association.fr
                                </p>
                            </div>

                        </div>


                        <div className="contact-detail">

                            <span className="contact-icon">
                                📍
                            </span>

                            <div>
                                <strong>Association</strong>

                                <p>
                                    Pour l'Amour du Christ
                                </p>
                            </div>

                        </div>

                    </div>

                </div>


                {/* Formulaire */}

                <div className="contact-form-container">

                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="form-group">

                            <label htmlFor="name">
                                Nom
                            </label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Votre nom"
                                required
                            />

                        </div>


                        <div className="form-group">

                            <label htmlFor="email">
                                Adresse e-mail
                            </label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="votre@email.com"
                                required
                            />

                        </div>


                        <div className="form-group">

                            <label htmlFor="subject">
                                Sujet
                            </label>

                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Sujet de votre message"
                                required
                            />

                        </div>


                        <div className="form-group">

                            <label htmlFor="message">
                                Votre message
                            </label>

                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Écrivez votre message..."
                                rows="7"
                                required
                            />

                        </div>


                        <button
                            type="submit"
                            className="contact-submit"
                        >
                            Envoyer le message
                        </button>


                        {status && (

                            <p className="form-status">
                                {status}
                            </p>

                        )}

                    </form>

                </div>

            </div>

        </section>
    );
}

export default Contact;