require("dotenv").config();

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

const PORT = process.env.PORT || 4000;

// Une ou plusieurs origines autorisées, séparées par des virgules
const allowedOrigins = (process.env.FRONTEND_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

// Middleware
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "100kb" }));

/* =========================
   ENVOI D'E-MAILS
========================= */

const MAIL_TO = process.env.MAIL_TO;
const MAIL_FROM = process.env.MAIL_FROM || process.env.SMTP_USER;

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

const LIMITS = {
    name: 100,
    email: 180,
    subject: 150,
    message: 5000
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Empêche l'injection d'en-têtes (retours à la ligne) et normalise les espaces
const clean = (value) =>
    typeof value === "string" ? value.replace(/[\r\n]+/g, " ").trim() : "";

const escapeHtml = (value) =>
    value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

function validateContact(body) {
    const name = clean(body.name);
    const email = clean(body.email);
    const subject = clean(body.subject);
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || name.length > LIMITS.name) {
        return { error: `Le nom est requis (${LIMITS.name} caractères maximum).` };
    }

    if (!EMAIL_PATTERN.test(email) || email.length > LIMITS.email) {
        return { error: "L'adresse e-mail est invalide." };
    }

    if (!subject || subject.length > LIMITS.subject) {
        return { error: `Le sujet est requis (${LIMITS.subject} caractères maximum).` };
    }

    if (!message || message.length > LIMITS.message) {
        return { error: `Le message est requis (${LIMITS.message} caractères maximum).` };
    }

    return { value: { name, email, subject, message } };
}

// Limite simple : 5 messages par tranche de 10 minutes et par IP
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const attempts = new Map();

function rateLimit(req, res, next) {
    const now = Date.now();
    const key = req.ip;
    const entry = attempts.get(key);

    if (!entry || now - entry.start > RATE_WINDOW_MS) {
        attempts.set(key, { start: now, count: 1 });
        return next();
    }

    entry.count += 1;

    if (entry.count > RATE_MAX) {
        return res.status(429).json({
            message: "Trop de messages envoyés. Merci de réessayer dans quelques minutes."
        });
    }

    return next();
}

function buildHtml({ name, email, subject, message }) {
    return `
        <div style="font-family: Arial, Helvetica, sans-serif; color: #1f2937;">
            <h2 style="margin: 0 0 16px; color: #8d1f3d;">
                Nouveau message depuis le site
            </h2>

            <p style="margin: 4px 0;"><strong>Nom :</strong> ${escapeHtml(name)}</p>
            <p style="margin: 4px 0;"><strong>E-mail :</strong> ${escapeHtml(email)}</p>
            <p style="margin: 4px 0;"><strong>Sujet :</strong> ${escapeHtml(subject)}</p>

            <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;">

            <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
    `;
}

app.post("/api/contact", rateLimit, async (req, res) => {
    const { error, value } = validateContact(req.body || {});

    if (error) {
        return res.status(400).json({ message: error });
    }

    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || !MAIL_TO) {
        console.error(
            "Configuration SMTP incomplète : renseignez backend/.env (voir backend/.env.example)."
        );

        return res.status(500).json({
            message: "Le service d'envoi d'e-mails n'est pas configuré."
        });
    }

    try {
        await transporter.sendMail({
            from: MAIL_FROM,
            to: MAIL_TO,
            replyTo: `${value.name} <${value.email}>`,
            subject: `[Contact] ${value.subject}`,
            text: [
                `Nom : ${value.name}`,
                `E-mail : ${value.email}`,
                `Sujet : ${value.subject}`,
                "",
                value.message
            ].join("\n"),
            html: buildHtml(value)
        });

        return res.json({ message: "Votre message a bien été envoyé." });
    } catch (mailError) {
        console.error("Échec de l'envoi du message :", mailError);

        return res.status(502).json({
            message: "L'envoi du message a échoué. Merci de réessayer plus tard."
        });
    }
});

/* =========================
   AUTRES ROUTES
========================= */

// Route de test
app.get("/", (req, res) => {
    res.json({
        message: "API Pour l'Amour du Christ fonctionne"
    });
});

// Gestion des erreurs (JSON invalide, etc.)
app.use((error, req, res, next) => {
    if (error instanceof SyntaxError) {
        return res.status(400).json({ message: "Requête invalide." });
    }

    console.error(error);

    return res.status(500).json({ message: "Erreur interne du serveur." });
});

app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);

    if (process.env.SMTP_HOST) {
        transporter.verify()
            .then(() => console.log("Connexion SMTP vérifiée."))
            .catch((error) => console.error("Connexion SMTP impossible :", error.message));
    } else {
        console.warn("SMTP non configuré : les messages du formulaire ne pourront pas être envoyés.");
    }
});
