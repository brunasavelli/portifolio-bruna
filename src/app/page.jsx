import styles from "./page.module.css";
import Header from "@/components/Header/Header.jsx";
import Footer from "@/components/Footer/Footer.jsx";
import ContactForm from "@/components/ContactForm/ContactForm.jsx";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Landing Page Simples",
    description: "Breve descrição do que o projeto resolve.",
    image: "/img/bruna.jpeg",
    link: "https://seuprojeto.com",
  },
  {
    id: 2,
    title: "Landing Page Complexa",
    description: "Breve descrição do que o projeto resolve.",
    image: "/img/bruna.jpeg",
    link: "https://seuprojeto2.com",
  },
  {
    id: 3,
    title: "Site com Navegação Simples",
    description: "Site simples com navegação intuitiva.",
    image: "/img/saboritaliano2.png",
    link: "https://sabor-italiano-6kq2sx1se-bruna-savellis-projects.vercel.app",
  },
  {
    id: 4,
    title: "Site com Design Simples",
    description: "Breve descrição do que o projeto resolve.",
    image: "/img/bruna.jpeg",
    link: "https://seuprojeto2.com",
  },
  {
    id: 5,
    title: "Site com Design Avançado",
    description: "Breve descrição do que o projeto resolve.",
    image: "/img/bruna.jpeg",
    link: "https://seuprojeto2.com",
  },
  {
    id: 6,
    title: "Landing Page Complexa",
    description: "Breve descrição do que o projeto resolve.",
    image: "/img/bruna.jpeg",
    link: "https://seuprojeto2.com",
  },
];

export default function Home() {
  return (
    <div className={styles.container}>
      <Header />

      <section className={styles.hero}>
        <div className={styles.left}>
          <h1>
            GOSTOU DO
            <br />
            MEU <span className={styles.highlight}>TRABALHO</span>?
          </h1>

          <p className={styles.subtitle}>
            Transformo ideias em produtos digitais rápidos, bonitos e
            funcionais.
          </p>

          <a href="/pages/contato" className={styles.cta}>
            Vamos conversar <span>→</span>
          </a>
        </div>

        <div className={styles.right}>
          <div className={styles.imageFrame}>
            <Image
              src="/img/bruna.jpeg"
              alt="Imagem de Bruna Savelli"
              className={styles.heroImage}
              fill
              priority
            />
          </div>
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
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              <span className={styles.index}>
                {String(index + 1).padStart(2, "0")}
              </span>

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

                <span className={styles.linkText}>
                  Ver projeto <span>→</span>
                </span>
              </div>
            </a>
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

          <ContactForm />
        </div>
      </section>

      <Footer />
    </div>
  );
}