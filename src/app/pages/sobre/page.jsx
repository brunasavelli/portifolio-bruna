import styles from "./page.module.css";
import Header from "@/components/Header/Header.jsx";
import Footer from "@/components/Footer/Footer.jsx";
import Image from "next/image";

const stack = [
    "React", "Next.js", "Node.js", "JavaScript",
    "CSS", "PostgreSQL", "Git", "Figma", "MYSQL", 
    "Expo Go", "Python"
];

const timeline = [
    {
        year: "2024",
        title: "Início na programação",
        description: "Comecei a estudar lógica de programação e front-end por conta do ensino médio, no SENAI.",
    },
    {
        year: "2025",
        title: "Primeiros projetos",
        description: "Comecei a desenvolver sites, landing pages e sistemas ainda por fazer.",
    },
    {
        year: "2026",
        title: "Fullstack",
        description: "Comecei o curso de Sistemas de Informação na PUC Campinas e expandi o back-end, bancos de dados e deploy de aplicações completas. Muitos aprendizados no estágio e projetos pessoais.",
    },
];

export default function Sobre() {
    return (
        <div className={styles.container}>
            <Header />

            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1>
                        OI, EU SOU
                        <br />
                        <span className={styles.highlight}>BRUNA SAVELLI</span>
                    </h1>
                    <p className={styles.subtitle}>
                        Desenvolvedora fullstack apaixonada por transformar ideias em
                        produtos digitais que funcionam de verdade.
                    </p>
                </div>

                <div className={styles.badge}>
                    <Image
                        src="/img/bruna.jpeg"
                        alt="Imagem de Bruna Savelli"
                        className={styles.badgeImage}
                        fill
                    />
                    <span className={styles.badgeTag}>Bruna Savelli</span>
                </div>
            </section>

            <div className={styles.marquee}>
                <div className={styles.marqueeTrack}>
                    <span>
                        CÓDIGO LIMPO ✦ DESIGN CUIDADOSO ✦ ENTREGA NO PRAZO ✦
                        CÓDIGO LIMPO ✦ DESIGN CUIDADOSO ✦ ENTREGA NO PRAZO ✦
                    </span>
                    <span>
                        CÓDIGO LIMPO ✦ DESIGN CUIDADOSO ✦ ENTREGA NO PRAZO ✦
                        CÓDIGO LIMPO ✦ DESIGN CUIDADOSO ✦ ENTREGA NO PRAZO ✦
                    </span>
                </div>
            </div>

            <section className={styles.bio}>
                <div className={styles.bioHeader}>
                    <span className={styles.label}>Minha história</span>
                    <h2>
                        Código com propósito,
                        <br />
                        design com alma.
                    </h2>
                </div>

                <div className={styles.bioText}>
                    <p>
                        Gosto de transformar ideias soltas em produtos que funcionam de
                        verdade — do primeiro wireframe até o deploy. Trabalho com React,
                        Next.js e Node, sempre buscando um equilíbrio entre performance,
                        boa experiência de uso e código que faz sentido pra quem vier
                        depois de mim.
                    </p>
                    <p>
                        Cada projeto é uma oportunidade de resolver um problema real.
                        Por isso, antes de escrever qualquer linha de código, procuro
                        entender o objetivo do cliente e o que vai fazer diferença pra
                        quem vai usar o produto no fim das contas.
                    </p>
                </div>
            </section>

            <section className={styles.stackSection}>
                <span className={styles.label}>Ferramentas</span>
                <h2>Stack que eu uso</h2>

                <div className={styles.stackGrid}>
                    {stack.map((tech) => (
                        <div key={tech} className={styles.stackItem}>
                            {tech}
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.timelineSection}>
                <div className={styles.timelineHeader}>
                    <span className={styles.label}>Trajetória</span>
                    <h2>Como cheguei até aqui</h2>
                </div>

                <div className={styles.timeline}>
                    {timeline.map((item, index) => (
                        <div key={item.year} className={styles.timelineItem}>
                            <span className={styles.timelineIndex}>
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <div className={styles.timelineContent}>
                                <span className={styles.timelineYear}>{item.year}</span>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.ctaSection}>
                <h2>
                    Vamos dar vida
                    <br />
                    ao seu projeto?
                </h2>
                <a href="/pages/contato" className={styles.cta}>
                    Entrar em contato <span>→</span>
                </a>
            </section>

            <Footer />
        </div>
    );
}