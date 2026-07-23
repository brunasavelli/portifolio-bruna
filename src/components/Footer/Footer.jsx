import styles from "./footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <p>© {new Date().getFullYear()} Bruna Savelli. Todos os direitos reservados.</p>
            <div className={styles.social}>
                <a href="https://github.com/brunasavelli" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
        </footer>
    );
}