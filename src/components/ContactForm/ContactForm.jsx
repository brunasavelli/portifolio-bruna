"use client";

import { useState } from "react";
import styles from "./contactform.module.css";

const initialForm = {
    name: "",
    email: "",
    message: "",
};

export default function ContactForm() {
    const [formData, setFormData] = useState(initialForm);
    const [status, setStatus] = useState({ type: "idle", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((current) => ({
            ...current,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: "idle", message: "" });

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Não foi possível enviar a mensagem.");
            }

            setStatus({
                type: "success",
                message: result.message || "Mensagem enviada com sucesso.",
            });
            setFormData(initialForm);
        } catch (error) {
            setStatus({
                type: "error",
                message: error instanceof Error ? error.message : "Erro ao enviar a mensagem.",
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form className={styles.contactForm} onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                placeholder="Seu nome"
                value={formData.name}
                onChange={handleChange}
                required
            />
            <input
                type="email"
                name="email"
                placeholder="Seu e-mail"
                value={formData.email}
                onChange={handleChange}
                required
            />
            <textarea
                name="message"
                placeholder="Sua mensagem..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
            />

            {status.message ? (
                <p
                    className={`${styles.formStatus} ${
                        status.type === "success" ? styles.formStatusSuccess : styles.formStatusError
                    }`}
                    aria-live="polite"
                >
                    {status.message}
                </p>
            ) : null}

            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Enviando..." : "Enviar mensagem"}
            </button>
        </form>
    );
}