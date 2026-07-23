import styles from "./skills.module.css";

const skills = [
    { title: "Front-end", desc: "React, Next.js, CSS avançado, responsividade." },
    { title: "Back-end", desc: "Node.js, APIs REST, bancos SQL e NoSQL." },
    { title: "Design de interface", desc: "Prototipação, UI limpa e centrada no usuário." },
    { title: "Entrega", desc: "Deploy, versionamento e comunicação clara com o cliente." },
];

export default function Skills() {
    return (
        <section className={styles.skills}>
            <span className={styles.label}>O que eu faço</span>
            <h2>Especialidades</h2>
            <div className={styles.grid}>
                {skills.map((skill) => (
                    <div key={skill.title} className={styles.card}>
                        <h3>{skill.title}</h3>
                        <p>{skill.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}