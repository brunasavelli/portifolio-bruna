import styles from "./not-found.module.css";
import Link from "next/link";
import Header from "@/components/Header/Header.jsx";

export default function NotFound() {
    return (
        <div className={styles.container}>
            <Header />

            <section className={styles.hero}>
                <div className={styles.numberWrapper}>
                    <span className={styles.numberShadow}>404</span>
                    <span className={styles.number}>404</span>
                </div>

                <span className={styles.label}>Erro 404</span>
                <h1 className={styles.title}>
                    ESSA PÁGINA <br />
                    <span className={styles.highlight}>NÃO EXISTE</span>
                </h1>
                <p className={styles.text}>
                    Ela pode ter sido movida, removida ou o endereço está errado.
                    Bora voltar pro caminho certo.
                </p>

                <Link href="/" className={styles.button}>
                    Voltar ao início <span>→</span>
                </Link>
            </section>

            <div className={styles.marquee}>
                <div className={styles.marqueeTrack}>
                    <span>
                        PÁGINA NÃO ENCONTRADA ✦ ERRO 404 ✦ VAMOS VOLTAR PRO INÍCIO ✦
                        PÁGINA NÃO ENCONTRADA ✦ ERRO 404 ✦
                    </span>
                    <span>
                        PÁGINA NÃO ENCONTRADA ✦ ERRO 404 ✦ VAMOS VOLTAR PRO INÍCIO ✦
                        PÁGINA NÃO ENCONTRADA ✦ ERRO 404 ✦
                    </span>
                </div>
            </div>
        </div>
    );
}