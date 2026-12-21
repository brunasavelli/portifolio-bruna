"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Skills.module.css";

// ==========================================
// NÍVEIS (porcentagem usada na barra)
// ==========================================

const LEVELS = {
    basico: { label: "Básico", percent: 33 },
    basicoIntermediario: { label: "Básico/Intermediário", percent: 50 },
    intermediario: { label: "Intermediário", percent: 66 },
};

// ==========================================
// HABILIDADES — uma lista por coluna
// ==========================================

const skillColumns = [
    [
        { name: "HTML", icon: "H5", color: "#e44d26", level: LEVELS.intermediario },
        { name: "CSS", icon: "C3", color: "#2965f1", level: LEVELS.intermediario },
        {
            name: "JavaScript",
            icon: "JS",
            color: "#f7df1e",
            textColor: "#111",
            level: LEVELS.basicoIntermediario,
        },
        { name: "TypeScript", icon: "TS", color: "#3178c6", level: LEVELS.basico },
    ],
    [
        { name: "Python", icon: "Py", color: "#3776ab", level: LEVELS.basico },
        {
            name: "Node.js",
            icon: "No",
            color: "#3c873a",
            level: LEVELS.basicoIntermediario,
        },
        { name: "React", icon: "Re", color: "#0b6e8a", level: LEVELS.basico },
        {
            name: "SQL / Oracle",
            icon: "DB",
            color: "#c74634",
            level: LEVELS.basicoIntermediario,
        },
    ],
    [
        {
            name: "Git e GitHub",
            icon: "Git",
            color: "#f05133",
            level: LEVELS.intermediario,
        },
        { name: "Figma", icon: "Fg", color: "#a259ff", level: LEVELS.intermediario },
        {
            name: "Postman",
            icon: "Pm",
            color: "#ff6c37",
            level: LEVELS.intermediario,
        },
    ],
];

// ==========================================
// COMPONENTE
// ==========================================

export default function Skills() {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    // Anima as barras quando a seção entra na tela
    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="skills" className={styles.section} ref={sectionRef}>
            <div className={styles.wrap}>
                <div className={`${styles.center} ${visible ? styles.in : ""}`}>
                    <small>MINHAS HABILIDADES</small>
                    <h2>Tecnologias que utilizo</h2>
                </div>

                <div className={styles.skills}>
                    {skillColumns.map((column, columnIndex) => (
                        <div key={columnIndex} className={styles.column}>
                            {column.map((skill) => (
                                <div key={skill.name} className={styles.sk}>
                                    <div className={styles.row}>
                                        <div>
                                            <span
                                                className={styles.ic}
                                                style={{
                                                    background: skill.color,
                                                    color: skill.textColor,
                                                }}
                                            >
                                                {skill.icon}
                                            </span>
                                            {skill.name}
                                        </div>

                                        <em>{skill.level.label}</em>
                                    </div>

                                    <div
                                        className={styles.bar}
                                        role="img"
                                        aria-label={`${skill.name}: ${skill.level.label}`}
                                    >
                                        <i
                                            style={{
                                                width: visible ? `${skill.level.percent}%` : "0%",
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}