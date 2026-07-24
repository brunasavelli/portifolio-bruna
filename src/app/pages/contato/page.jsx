import styles from "./page.module.css";
import Header from "@/components/Header/Header.jsx";
import Footer from "@/components/Footer/Footer.jsx";
import ContactForm from "@/components/ContactForm/ContactForm.jsx";

const faqs = [
    {
        question: "Qual o prazo médio de entrega?",
        answer: "Varia conforme a complexidade, mas landing pages costumam ficar prontas em 1 a 2 semanas.",
    },
    {
        question: "Como funciona o orçamento?",
        answer: "Me manda os detalhes do projeto pelo formulário e retorno com uma proposta em até 48h.",
    },
];

export default function Contato() {
    return (
        <div className={styles.container}>
            <Header />

            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <span className={styles.label}>Contato</span>
                    <h1>
                        VAMOS COMEÇAR
                        <br />
                        <span className={styles.highlight}>SEU PROJETO</span>?
                    </h1>
                    <p className={styles.subtitle}>
                        Me conta um pouco sobre a sua ideia e eu retorno com os próximos
                        passos.
                    </p>
                </div>

                <div className={styles.status}>
                    <span className={styles.statusDot}></span>
                    Disponível para novos projetos
                </div>
            </section>

            <section className={styles.contactSection}>
                <div className={styles.contactArea}>
                    <div className={styles.contactInfo}>
                        <span className={styles.infoHeading}>Outros canais</span>

                        <a href="mailto:bnsavelli@gmail.com" className={styles.infoItem}>
                            <span className={styles.infoLabel}>Email</span>
                            <span className={styles.infoValue}>bnsavelli@gmail.com</span>
                        </a>
                        <a href="https://linkedin.com/in/brunasavelli" target="_blank" rel="noopener noreferrer" className={styles.infoItem}>
                            <span className={styles.infoLabel}>LinkedIn</span>
                            <span className={styles.infoValue}>@brunasavelli</span>
                        </a>
                        <a href="https://instagram.com/brunasavellii" target="_blank" rel="noopener noreferrer" className={styles.infoItem}>
                            <span className={styles.infoLabel}>Instagram</span>
                            <span className={styles.infoValue}>@brunasavellii</span>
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

                    <div className={styles.formWrapper}>
                        <span className={styles.infoHeading}>Me mande uma mensagem!</span>
                        <ContactForm />
                    </div>
                </div>
            </section>

            <div className={styles.marquee}>
                <div className={styles.marqueeTrack}>
                    <span>
                        RESPOSTA EM ATÉ 48H ✦ ORÇAMENTO SEM COMPROMISSO ✦ VAMOS CONVERSAR ✦
                        RESPOSTA EM ATÉ 48H ✦ ORÇAMENTO SEM COMPROMISSO ✦ VAMOS CONVERSAR ✦
                    </span>
                    <span>
                        RESPOSTA EM ATÉ 48H ✦ ORÇAMENTO SEM COMPROMISSO ✦ VAMOS CONVERSAR ✦
                        RESPOSTA EM ATÉ 48H ✦ ORÇAMENTO SEM COMPROMISSO ✦ VAMOS CONVERSAR ✦
                    </span>
                </div>
            </div>

            <section className={styles.faqSection}>
                <span className={styles.label}>Dúvidas comuns</span>
                <h2>Perguntas frequentes</h2>

                <div className={styles.faqList}>
                    {faqs.map((faq, index) => (
                        <div key={faq.question} className={styles.faqItem}>
                            <span className={styles.faqIndex}>
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <div>
                                <h3>{faq.question}</h3>
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );
}