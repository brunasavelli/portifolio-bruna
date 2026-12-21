import styles from "./page.module.css";
import Header from "@/components/Header/Header.jsx";
import Footer from "@/components/Footer/Footer.jsx";
import Image from "next/image";
import Skills from "@/components/Skills/Skills";

// ==========================================
// REDES SOCIAIS
// ==========================================

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/brunasavelli",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/brunasavelli",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/brunasavellii/",
  },
];

// ==========================================
// PROJETOS
// ==========================================
// O primeiro projeto aparece em destaque (card largo).
// Os demais aparecem em grade logo abaixo.

const projects = [
  {
    title: "Landing Page Starbucks",
    category: "Desenvolvimento Web",
    description:
      "Landing page inspirada na identidade visual da Starbucks, desenvolvida para explorar a criação de interfaces modernas, organização de componentes e experiência do usuário.",
    image: "/img/lp-starbucks.png",
    tags: ["Next.js", "React", "CSS"],
    link: "https://lp-cafe-umber.vercel.app/",
  },

  // Adicione novos projetos quando tiver as imagens e os links disponíveis.
  //
  // {
  //   title: "MedFlow",
  //   category: "Sistema Web",
  //   description:
  //     "Sistema de gerenciamento hospitalar desenvolvido com Node.js e Oracle, envolvendo gerenciamento de pacientes, atendimentos e regras de negócio.",
  //   image: "/img/medflow.png",
  //   tags: ["Node.js", "Express", "Oracle"],
  //   link: "LINK_DO_PROJETO",
  // },
];

// ==========================================
// HABILIDADES TÉCNICAS
// ==========================================
// A ordem importa: o layout em "bento" usa a posição de cada grupo.

const stackGroups = [
  {
    category: "Frontend",
    description: "Desenvolvimento de interfaces e aplicações web.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    category: "Backend",
    description: "Lógica de aplicação e desenvolvimento de serviços.",
    technologies: ["Node.js", "Python", "C"],
  },
  {
    category: "Banco de dados",
    description: "Armazenamento, organização e gerenciamento de dados.",
    technologies: ["PostgreSQL", "MySQL"],
  },
  {
    category: "Ferramentas e design",
    description: "Ferramentas utilizadas durante o desenvolvimento.",
    technologies: ["Git", "GitHub", "Figma", "Expo"],
  },
];

// ==========================================
// TRAJETÓRIA
// ==========================================

const timeline = [
  {
    year: "2024",
    title: "Primeiros passos na programação",
    description:
      "Meu contato com a programação começou durante o ensino médio, no SENAI, onde iniciei meus estudos em lógica de programação e desenvolvimento de software.",
  },
  {
    year: "2025",
    title: "Desenvolvimento de projetos",
    description:
      "Aprofundei meus conhecimentos em desenvolvimento e comecei a criar projetos práticos, explorando tecnologias para construção de sites e aplicações.",
  },
  {
    year: "2026 — Atual",
    title: "Sistemas de Informação e evolução profissional",
    description:
      "Ingressei em Sistemas de Informação na PUC Campinas e ampliei meus conhecimentos em backend, bancos de dados, APIs e desenvolvimento de aplicações completas.",
  },
];

// ==========================================
// FORMAÇÃO ACADÊMICA
// ==========================================

const education = [
  {
    institution: "PUC Campinas",
    course: "Bacharelado em Sistemas de Informação",
    period: "2026 — Em andamento",
    description:
      "Graduação voltada à tecnologia, desenvolvimento de software, sistemas e gestão da informação.",
  },
  {
    institution: "SENAI Valinhos",
    course: "Técnico em Análise e Desenvolvimento de Sistemas",
    period: "Formação técnica",
    description:
      "Formação com foco em lógica de programação, desenvolvimento de sistemas e fundamentos da tecnologia.",
  },
];

// ==========================================
// CARD DE PROJETO
// ==========================================

function ProjectCard({ project, featured = false }) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.projectCard} ${featured ? styles.projectCardFeatured : ""
        }`}
      aria-label={`Visualizar ${project.title}`}
    >
      <div className={styles.projectImageWrap}>
        <Image
          src={project.image}
          alt={`Captura de tela do projeto ${project.title}`}
          fill
          className={styles.projectImage}
          sizes={
            featured
              ? "(max-width: 900px) 100vw, 60vw"
              : "(max-width: 900px) 100vw, 33vw"
          }
        />
      </div>

      <div className={styles.projectInfo}>
        <span className={styles.projectCategory}>{project.category}</span>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>

        <span className={styles.projectLink}>Ver projeto ↗</span>
      </div>
    </a>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function Sobre() {
  const [featuredProject, ...otherProjects] = projects;

  const techs = [
    { label: "HTML", short: "HTML", bg: "#e44d26" },
    { label: "CSS", short: "CSS", bg: "#2965f1" },
    { label: "JavaScript", short: "JS", bg: "#f7df1e", color: "#111" },
    { label: "TypeScript", short: "TS", bg: "#3178c6" },
    { label: "React", short: "Re", bg: "#0b1a2e", color: "#61dafb", border: "1px solid #61dafb" },
    { label: "Node.js", short: "No", bg: "#0b2a1a", color: "#68a063", border: "1px solid #68a063" },
    { label: "Git", short: "Git", bg: "#f05133" },
  ];

  return (
    <div className={styles.container}>
      <Header />

      {/* HERO — texto à esquerda, foto grande à direita */}
      <section className={styles.hero} id="home">
        <div className={`wrap ${styles.grid}`}>
          <div className={styles.hl}>
            <span className={styles.tag}>Disponível para conversar</span>
            <h1>
              Transformo ideias <span>PROJETOS FUNCIONAIS</span>
            </h1>
            <p>
              Desenvolvedora em formação, apaixonada por tecnologia e por soluções
              digitais. Tenho interesse em Full Stack, aplicações web e mobile,
              sempre aprendendo novas tecnologias.
            </p>

            <div className={styles.cta}>
              <a className={`${styles.btn} ${styles.pri}`} href="#projects">
                Ver meus projetos
              </a>
              <a
                className={`${styles.btn} ${styles.sec}`}
                href="/curriculo-bruna-savelli.pdf"
                download="Bruna_Nascimento_Savelli_-_Curriculo.pdf"
              >
                Entrar em contato
              </a>
            </div>

            <div className={styles.tech}>
              <small>TECNOLOGIAS COM AS QUAIS TRABALHO</small>
              <div className={styles.icons} aria-label="Tecnologias">
                {techs.map((t) => (
                  <span
                    key={t.label}
                    className={styles.ic}
                    title={t.label}
                    style={{ background: t.bg, color: t.color, border: t.border }}
                  >
                    {t.short}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.hr}>
            <div className={styles.circle} />
            <div className={styles.dots} />
            <Image
              className={styles.photo}
              src="/img/BrunaSavelli.png"
              alt="Foto de Bruna Savelli"
              width={340}
              height={340}
              priority
            />
            <div className={styles.code} aria-hidden="true">
              <div className={styles.codeHeader}>
                <span>&lt;/&gt; Code</span>
                <i />
              </div>
              <pre>
                <span className={styles.k}>const</span> dev = {"{"}
                {"\n  "}name: <span className={styles.s}>&quot;Bruna&quot;</span>,
                {"\n  "}skills: [<span className={styles.s}>&quot;HTML&quot;</span>,{" "}
                <span className={styles.s}>&quot;CSS&quot;</span>,
                {"\n    "}<span className={styles.s}>&quot;JavaScript&quot;</span>],
                {"\n  "}goal: <span className={styles.s}>&quot;Full Stack&quot;</span>
                {"\n"}
                {"}"};
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className={styles.marquee}>
        <div className={styles.marqueeTrack}>
          <span>
            DESENVOLVIMENTO WEB ✦ TECNOLOGIA ✦ CRIATIVIDADE ✦
            DESENVOLVIMENTO WEB ✦ TECNOLOGIA ✦ CRIATIVIDADE ✦
          </span>

          <span aria-hidden="true">
            DESENVOLVIMENTO WEB ✦ TECNOLOGIA ✦ CRIATIVIDADE ✦
            DESENVOLVIMENTO WEB ✦ TECNOLOGIA ✦ CRIATIVIDADE ✦
          </span>
        </div>
      </div>

      {/* SOBRE MIM — título fixo à esquerda, texto à direita */}
      <section className={styles.bio}>
        <div className={`${styles.inner} ${styles.bioInner}`}>
          <div className={styles.bioHeader}>
            <span className={styles.label}>SOBRE MIM</span>

            <h2>
              Código com propósito.
              <br />
              design com alma.
            </h2>
          </div>

          <div className={styles.bioText}>
            <p className={styles.bioLead}>
              Sou estudante de Sistemas de Informação e formada
              em Técnico em Análise e Desenvolvimento de Sistemas.
              Meu interesse pela programação começou em 2024 e, desde
              então, venho desenvolvendo projetos e explorando diferentes
              tecnologias para aprimorar minhas habilidades.
            </p>

            <div className={styles.bioColumns}>
              <p>
                Tenho interesse principalmente em desenvolvimento Full Stack,
                aplicações Web e Mobile, APIs e bancos de dados. Gosto de
                participar de diferentes etapas do desenvolvimento, desde o
                planejamento e a estruturação até a implementação de soluções.
              </p>

              <p>
                Meu objetivo é continuar evoluindo como desenvolvedora,
                aprofundar meus conhecimentos técnicos e contribuir para a
                criação de aplicações úteis, funcionais e bem estruturadas.
              </p>
            </div>
          </div>
        </div>
      </section>

{/* HABILIDADES — grade em blocos de tamanhos diferentes */}
      <section className={styles.skillsSection}>
        <Skills />
      </section>

      {/* PROJETOS — um destaque largo + grade */}
      <section id="projetos" className={styles.projectsSection}>
        <div className={styles.inner}>
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.label}>MEU TRABALHO</span>
              <h2>Projetos em destaque</h2>
            </div>

            <p>
              Alguns projetos que desenvolvi durante minha trajetória de
              aprendizado e desenvolvimento profissional.
            </p>
          </div>

          {featuredProject && (
            <ProjectCard project={featuredProject} featured />
          )}

          {otherProjects.length > 0 && (
            <div className={styles.projectsGrid}>
              {otherProjects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FORMAÇÃO + TRAJETÓRIA — duas colunas lado a lado */}
      <section className={styles.journey}>
        <div className={`${styles.inner} ${styles.journeyInner}`}>
          <div>
            <div className={styles.columnHead}>
              <span className={styles.label}>FORMAÇÃO ACADÊMICA</span>
              <h2>Minha formação</h2>
            </div>

            <div className={styles.educationList}>
              {education.map((item) => (
                <article key={item.institution} className={styles.educationCard}>
                  <span className={styles.period}>{item.period}</span>

                  <h3>{item.course}</h3>

                  <strong>{item.institution}</strong>

                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className={styles.columnHead}>
              <span className={styles.label}>MINHA EVOLUÇÃO</span>
              <h2>Minha trajetória na tecnologia</h2>
            </div>

            <ol className={styles.timeline}>
              {timeline.map((item) => (
                <li key={item.year} className={styles.timelineItem}>
                  <span className={styles.period}>{item.year}</span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CONTATO — faixa dividida em duas partes */}
      <section id="contato" className={styles.ctaSection}>
        <div className={`${styles.inner} ${styles.ctaInner}`}>
          <div>
            <span className={styles.label}>VAMOS CONVERSAR?</span>

            <h2>
              Vamos dar vida
              <br />
              ao seu próximo projeto?
            </h2>
          </div>

          <div className={styles.ctaSide}>
            <p>
              Estou aberta a oportunidades, novos projetos e desafios na área de
              tecnologia.
            </p>

            <a href="/pages/contato" className={styles.cta}>
              Entrar em contato <span>→</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}