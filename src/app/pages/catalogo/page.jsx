"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";
import Header from "@/components/Header/Header.jsx";
import Footer from "@/components/Footer/Footer.jsx";
import ContactForm from "@/components/ContactForm/ContactForm.jsx";
import Image from "next/image";

const projects = [
    {
        id: 1,
        title: "Landing Page Simples",
        description: "1 página, design limpo, responsivo, botão para WhatsApp, formulário de contato, SEO básico, até 5 seções.",
        price: "R$600 a R$900",
        time: "1 a 3 dias",
        image: "/img/lp-psicologia.png",
        link: "https://lp-psicologia-sigma.vercel.app/",
    },
    {
        id: 2,
        title: "Landing Page Complexa",
        description: "Tudo do pacote de Landing Page Simples + animações, design personalizado, integração com API ou formulário, FAQ, Depoimentos, Google Maps, mais seções.",
        price: "R$1.000 a R$1.800",
        time: "4 a 7 dias",
        image: "/img/lp-starbucks.png",
        link: "https://lp-cafe-umber.vercel.app/",
    },
    {
        id: 3,
        title: "Site com Navegação Simples",
        description: "Até 5 páginas, menu, formulário, responsivo, SEO básico.",
        price: "R$1.500 a R$2.500",
        time: "1 a 3 dias",
        image: "/img/sns-saborItaliano.png",
        link: "https://sabor-italiano-snowy.vercel.app/",
    },
    {
        id: 4,
        title: "Site com Design Simples",
        description: "Tudo do pacote de Site com Navegação simples + identidade visual mais elaborada, componentes, pequenas animações, otimização de performance.",
        price: "R$2.000 a R$3.500",
        time: "1 a 3 dias",
        image: "/img/sds-frame.png",
        link: "https://sda-frame.vercel.app/",
    },
    // {
    //     id: 5,
    //     title: "Site com Design Avançado",
    //     description: "UI/UX personalizada, animações com Framer Motion, efeitos modernos, transições, otimização, SEO, formulário, integração com APIs, painel administrativo (opcional).",
    //     price: "A partir de R$3.500",
    //     time: "1 a 3 dias",
    //     image: "/img/bruna.jpeg",
    //     link: "https://seuprojeto2.com",
    // },
];

export default function Home() {
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        document.body.style.overflow = selectedProject ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [selectedProject]);

    useEffect(() => {
        function handleEsc(event) {
            if (event.key === "Escape") setSelectedProject(null);
        }
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, []);

    return (
        <div className={styles.container}>
            <Header />

            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1>
                        GOSTOU DO
                        <br />
                        MEU <span className={styles.highlight}>TRABALHO</span>?
                    </h1>

                    <p className={styles.subtitle}>
                        Transformo ideias em produtos digitais rápidos, bonitos e funcionais.
                    </p>

                    <a href="/pages/contato" className={styles.cta}>
                        Vamos conversar <span>→</span>
                    </a>
                </div>
            </section>

            <div className={styles.marquee}>
                <div className={styles.marqueeTrack}>
                    <span>
                        DISPONÍVEL PARA PROJETOS ✦ DESENVOLVEDORA FULLSTACK ✦ VAMOS CRIAR ALGO JUNTOS ✦
                    </span>
                    <span>
                        DISPONÍVEL PARA PROJETOS ✦ DESENVOLVEDORA FULLSTACK ✦ VAMOS CRIAR ALGO JUNTOS ✦
                    </span>
                </div>
            </div>

            <section className={styles.projects}>
                <div className={styles.projectsHeader}>
                    <span className={styles.label}>Portfólio</span>
                    <h2>
                        CATÁLOGO DE
                        <br />
                        PROJETOS
                    </h2>
                </div>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <button
                            key={project.id}
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className={styles.card}
                        >
                            <span className={styles.index}>
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            <div className={styles.imageWrapper}>
                                <Image
                                    src={project.image}
                                    alt={`Print do projeto ${project.title}`}
                                    width={1024}
                                    height={1024}
                                    className={styles.image}
                                />
                            </div>

                            <div className={styles.content}>
                                <h3>{project.title}</h3>
                                <span className={styles.linkText}>
                                    Ver detalhes <span>→</span>
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            </section>

            <section className={styles.contact}>
                <div className={styles.contactHeader}>
                    <span className={styles.contactLabel}>Contato</span>
                    <h2>Vamos criar algo juntos?</h2>
                    <p>
                        Tem um projeto em mente ou uma ideia pra tirar do papel? Bora
                        conversar. Me manda uma mensagem!
                    </p>
                </div>

                <div className={styles.contactArea}>
                    <div className={styles.contactInfo}>
                        <a href="mailto:bnsavelli@gmail.com" className={styles.infoItem}>
                            <span className={styles.infoLabel}>Email</span>
                            <span className={styles.infoValue}>bnsavelli@gmail.com</span>
                        </a>
                        <a href="https://linkedin.com/in/brunasavelli" target="_blank" rel="noopener noreferrer" className={styles.infoItem}>
                            <span className={styles.infoLabel}>LinkedIn</span>
                            <span className={styles.infoValue}>@brunasavelli</span>
                        </a>
                        <a href="https://tiktok.com/@brunasavelli" target="_blank" rel="noopener noreferrer" className={styles.infoItem}>
                            <span className={styles.infoLabel}>Tiktok</span>
                            <span className={styles.infoValue}>@brunasavelli</span>
                        </a>
                        <a href="tel:+5519995206934" className={styles.infoItem}>
                            <span className={styles.infoLabel}>Telefone</span>
                            <span className={styles.infoValue}>(19) 99520-6934</span>
                        </a>
                    </div>

                    <ContactForm />
                </div>
            </section>

            <Footer />

            {selectedProject && (
                <div
                    className={styles.modalOverlay}
                    onClick={() => setSelectedProject(null)}
                >
                    <div
                        className={styles.modal}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className={styles.modalHeaderBar}>
                            <span className={styles.modalHeaderLabel}>Detalhes do projeto</span>
                            <button
                                type="button"
                                className={styles.modalClose}
                                onClick={() => setSelectedProject(null)}
                                aria-label="Fechar"
                            >
                                ✕
                            </button>
                        </div>

                        <div className={styles.modalContent}>
                            <div className={styles.modalTopRow}>
                                <span className={styles.modalIndex}>
                                    {String(
                                        projects.findIndex((p) => p.id === selectedProject.id) + 1
                                    ).padStart(2, "0")}
                                </span>
                                <span className={styles.label}>Projeto</span>
                            </div>

                            <h3>{selectedProject.title}</h3>
                            <p>{selectedProject.description}</p>

                            <div className={styles.modalMeta}>
                                <div className={styles.metaItem}>
                                    <span className={styles.metaLabel}>Investimento</span>
                                    <span className={styles.metaValue}>{selectedProject.price}</span>
                                </div>
                                <div className={styles.metaItem}>
                                    <span className={styles.metaLabel}>Prazo</span>
                                    <span className={styles.metaValue}>{selectedProject.time}</span>
                                </div>
                            </div>

                            <a
                                href={selectedProject.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.modalCta}
                            >
                                Ver exemplo <span>→</span>
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}