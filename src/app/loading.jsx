import styles from './loading.module.css';

export default function Loading() {
    return (
        <div className={styles.loadingContainer}>
            <div className={styles.loader}>
                <span className={styles.block}></span>
                <span className={styles.block}></span>
                <span className={styles.block}></span>
                <span className={styles.block}></span>
            </div>

            <span className={styles.label}>Aguarde</span>
            <h3 className={styles.title}>CARREGANDO</h3>
            <p className={styles.subtitle}>Preparando tudo para você</p>
        </div>
    )
}