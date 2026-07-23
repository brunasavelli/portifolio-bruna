import Image from "next/image";
import styles from "./projects.module.css";

const projects = [
    {
        id: 1,
        title: "Landing Page Simples",
        description: "Breve descrição do que o projeto resolve.",
        image: "/img/projects/projeto1.png",
        link: "https://seuprojeto.com",
    },
    {
        id: 2,
        title: "Landing Page Complexa",
        description: "Breve descrição do que o projeto resolve.",
        image: "/img/projects/projeto2.png",
        link: "https://seuprojeto2.com",
    },
    {
        id: 3,
        title: "Site com Navegação Simples",
        description: "Breve descrição do que o projeto resolve.",
        image: "/img/projects/projeto2.png",
        link: "https://seuprojeto2.com",
    },
    {
        id: 4,
        title: "Site com Design Simples",
        description: "Breve descrição do que o projeto resolve.",
        image: "/img/projects/projeto2.png",
        link: "https://seuprojeto2.com",
    },
    {
        id: 5,
        title: "Site com Design Avançado",
        description: "Breve descrição do que o projeto resolve.",
        image: "/img/projects/projeto2.png",
        link: "https://seuprojeto2.com",
    },
    {
        id: 6,
        title: "Landing Page Complexa",
        description: "Breve descrição do que o projeto resolve.",
        image: "/img/projects/projeto2.png",
        link: "https://seuprojeto2.com",
    },
];

export default function Projects() {
    return (
        <section className={styles.projects}>
            <h2>Catálogo de Projetos</h2>
            <div className={styles.grid}>
                {projects.map((project) => (
                    <a
                        key = { project.id }
                        href = { project.link }
                        target = "_blank"
                        rel = "noopener noreferrer"
                        className = { styles.card }
                    >
                        <div className={styles.imageWrapper}>
                            <Image
                                src={project.image}
                                alt={`Print do projeto ${project.title}`}
                                fill
                                className={styles.image}
                            />
                        </div>

                        <div className={styles.content}>
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                        </div>
                    </a>
                ))}
            </div>
        </section >
    );
}