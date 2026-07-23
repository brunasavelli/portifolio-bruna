import styles from "./about.module.css";

export default function About() {
    return (
        <section className={styles.about}>
            <div className={styles.textBlock}>
                <span className={styles.label}>Sobre mim</span>
                <h2>
                    Código com propósito, <br /> design com alma.
                </h2>
                <p>
                    Sou Bruna Savelli, desenvolvedora fullstack. Gosto de transformar
                    ideias soltas em produtos que funcionam de verdade — do primeiro
                    wireframe até o deploy. Trabalho com React, Next.js e Node,
                    sempre buscando um equilíbrio entre performance, boa experiência
                    de uso e código que faz sentido pra quem vier depois de mim.
                </p>
            </div>
        </section>
    );
}