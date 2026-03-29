"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

const styles: Record<string, CSSProperties> = {
  root: {
    fontFamily: "'Courier New', Courier, monospace",
    background: "#0a0a0a",
    color: "#e2e8f0",
    minHeight: "100vh",
    margin: 0,
    padding: 0,
   
  },
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 40px",
    background: "rgba(10,10,10,0.85)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid #1e293b",
  },
  logo: {
    fontFamily: "'Georgia', serif",
    fontWeight: "bold",
    fontSize: "18px",
    color: "#38bdf8",
    textDecoration: "none",
    letterSpacing: "0.05em",
  },
  navLinks: {
    display: "flex",
    gap: "28px",
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  navLink: {
    color: "#94a3b8",
    textDecoration: "none",
    fontSize: "13px",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    transition: "color 0.2s",
  },
  hero: {
    paddingTop: "140px",
    paddingBottom: "100px",
    paddingLeft: "40px",
    paddingRight: "40px",
    maxWidth: "860px",
    margin: "0 auto",
  },
  tag: {
    display: "inline-block",
    fontSize: "11px",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "#38bdf8",
    background: "rgba(56,189,248,0.08)",
    border: "1px solid rgba(56,189,248,0.2)",
    borderRadius: "3px",
    padding: "4px 12px",
    marginBottom: "28px",
  },
  h1: {
    fontFamily: "'Georgia', serif",
    fontSize: "clamp(42px, 8vw, 80px)",
    fontWeight: "normal",
    margin: "0 0 10px 0",
    lineHeight: 1.05,
    color: "#f1f5f9",
    letterSpacing: "-0.02em",
  },
  h2sub: {
    fontSize: "18px",
    color: "#64748b",
    fontWeight: "normal",
    margin: "0 0 24px 0",
    letterSpacing: "0.04em",
  },
  heroText: {
    color: "#94a3b8",
    lineHeight: 1.8,
    maxWidth: "600px",
    fontSize: "15px",
    marginBottom: "36px",
  },
  btnPrimary: {
    display: "inline-block",
    padding: "12px 28px",
    background: "#38bdf8",
    color: "#0a0a0a",
    textDecoration: "none",
    fontFamily: "'Courier New', monospace",
    fontSize: "13px",
    fontWeight: "bold",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    borderRadius: "3px",
    marginRight: "16px",
    transition: "background 0.2s",
  },
  btnSecondary: {
    display: "inline-block",
    padding: "12px 28px",
    background: "transparent",
    color: "#38bdf8",
    textDecoration: "none",
    fontFamily: "'Courier New', monospace",
    fontSize: "13px",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    border: "1px solid #38bdf8",
    borderRadius: "3px",
    transition: "background 0.2s, color 0.2s",
  },
  section: {
    padding: "80px 40px",
    maxWidth: "860px",
    margin: "0 auto",
  },
  sectionAlt: {
    background: "#0f172a",
    padding: "80px 0",
  },
  sectionAltInner: {
    padding: "0 40px",
    maxWidth: "860px",
    margin: "0 auto",
  },
  sectionTitle: {
    fontFamily: "'Georgia', serif",
    fontSize: "11px",
    letterSpacing: "0.25em",
    textTransform: "uppercase",
    color: "#38bdf8",
    borderLeft: "2px solid #38bdf8",
    paddingLeft: "12px",
    marginBottom: "40px",
    fontWeight: "normal",
  },
  card: {
    background: "#111827",
    border: "1px solid #1e293b",
    borderRadius: "6px",
    padding: "28px 32px",
    marginBottom: "16px",
    lineHeight: 1.8,
    color: "#94a3b8",
    fontSize: "15px",
  },
  cardAlt: {
    background: "#0a0a0a",
    border: "1px solid #1e293b",
    borderRadius: "6px",
    padding: "28px 32px",
    marginBottom: "16px",
    lineHeight: 1.8,
    color: "#94a3b8",
    fontSize: "15px",
  },
  skillsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "20px",
  },
  skillCard: {
    background: "#0a0a0a",
    border: "1px solid #1e293b",
    borderRadius: "6px",
    padding: "28px 32px",
  },
  skillTitle: {
    fontFamily: "'Georgia', serif",
    color: "#f1f5f9",
    marginTop: 0,
    marginBottom: "16px",
    fontSize: "16px",
    fontWeight: "normal",
  },
  skillList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    color: "#64748b",
    fontSize: "14px",
    lineHeight: 2,
  },
  skillItem: {
    borderBottom: "1px solid #1e293b",
    paddingBottom: "4px",
  },
  projectsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "20px",
  },
  projectCard: {
    background: "#111827",
    border: "1px solid #1e293b",
    borderRadius: "6px",
    padding: "28px 32px",
    transition: "border-color 0.2s",
  },
  projectTitle: {
    fontFamily: "'Georgia', serif",
    color: "#f1f5f9",
    fontSize: "16px",
    fontWeight: "normal",
    margin: "0 0 12px 0",
    lineHeight: 1.4,
  },
  projectText: {
    color: "#64748b",
    fontSize: "14px",
    lineHeight: 1.7,
    margin: "0 0 10px 0",
  },
  projectTech: {
    fontSize: "12px",
    color: "#38bdf8",
    fontFamily: "'Courier New', monospace",
    letterSpacing: "0.05em",
    margin: "0 0 10px 0",
  },
  timeline: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  timelineItem: {
    background: "#111827",
    border: "1px solid #1e293b",
    borderLeft: "3px solid #38bdf8",
    borderRadius: "0 6px 6px 0",
    padding: "24px 28px",
  },
  timelineTitle: {
    color: "#f1f5f9",
    fontFamily: "'Georgia', serif",
    fontWeight: "normal",
    fontSize: "16px",
    margin: "0 0 6px 0",
  },
  timelineText: {
    color: "#64748b",
    fontSize: "14px",
    margin: "0 0 8px 0",
  },
  timelineDate: {
    fontSize: "12px",
    color: "#38bdf8",
    fontFamily: "'Courier New', monospace",
    letterSpacing: "0.1em",
  },
  certList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  certItem: {
    background: "#0a0a0a",
    border: "1px solid #1e293b",
    borderRadius: "4px",
    padding: "16px 24px",
    fontSize: "14px",
    color: "#94a3b8",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  certDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#38bdf8",
    flexShrink: 0,
  },
  contactGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "16px",
  },
  contactCard: {
    background: "#111827",
    border: "1px solid #1e293b",
    borderRadius: "6px",
    padding: "24px 28px",
  },
  contactLabel: {
    fontSize: "11px",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "#38bdf8",
    margin: "0 0 10px 0",
  },
  contactText: {
    color: "#94a3b8",
    fontSize: "14px",
    margin: 0,
  },
  link: {
    color: "#38bdf8",
    textDecoration: "none",
  },
  githubLink: {
    display: "inline-block",
    marginTop: "12px",
    color: "#38bdf8",
    fontFamily: "'Courier New', monospace",
    fontSize: "14px",
    textDecoration: "none",
    borderBottom: "1px dashed #38bdf8",
    paddingBottom: "2px",
  },
  footer: {
    textAlign: "center",
    padding: "40px",
    borderTop: "1px solid #1e293b",
    color: "#334155",
    fontSize: "13px",
    fontFamily: "'Courier New', monospace",
    letterSpacing: "0.05em",
  },
  
  
};

export default function Home() {
  const [year] = useState<number>(new Date().getFullYear());

  return (
    <div style={styles.root}>
      {/* NAV */}
      <header style={styles.nav}>
        <a href="#" style={styles.logo}>Mohammed Tahri</a>
        <ul style={styles.navLinks}>
          {["about","skills","projects","education","certifications","contact"].map((s) => (
            <li key={s}>
              <a href={`#${s}`} style={styles.navLink}>{s}</a>
            </li>
          ))}
        </ul>
      </header>

      {/* HERO */}
      <section style={styles.hero}>
        <img
 src="/profile.jpg"
 alt="Mohammed Tahri"
 style={{width:"140px", borderRadius:"50%", marginBottom:"20px"}}
/>
        <p style={styles.tag}>Cybersecurity · SOC · Pentesting</p>
        <h1 style={styles.h1}>Mohammed Tahri</h1>
        <h2 style={styles.h2sub}>Élève ingénieur en réseaux et sécurité informatique</h2>
        <p style={styles.heroText}>
          Spécialisé en cybersécurité offensive et défensive, avec un intérêt particulier
          pour les environnements SOC/SOAR, l'analyse de sécurité, la détection des menaces
          et la réponse aux incidents.
        </p>
        <div>
          <a href="#projects" style={styles.btnPrimary}>Voir mes projets</a>
          <a href="#contact" style={styles.btnSecondary}>Me contacter</a>
        </div>
        
      </section>

      {/* ABOUT */}
      <div style={styles.sectionAlt}>
        <section id="about" style={styles.sectionAltInner}>
          <h3 style={styles.sectionTitle}>About</h3>
          <div style={styles.cardAlt}>
            <p style={{ margin: "0 0 14px 0" }}>
              Je suis élève ingénieur à l'ENIAD, Université Mohammed Premier, en ingénierie
              réseaux et sécurité informatique. Mon profil est orienté cybersécurité offensive
              et défensive, avec des compétences en SOC/SOAR, supervision, analyse de logs,
              sécurité réseau, cryptographie et automatisation.
            </p>
            <p style={{ margin: 0 }}>
              Je recherche un stage PFA à partir de juillet, d'une durée de deux mois ou plus,
              afin de contribuer à des missions de détection des menaces, d'analyse de sécurité
              et de réponse aux incidents.
            </p>
          </div>
        </section>
      </div>

      {/* SKILLS */}
      <section id="skills" style={styles.section}>
        <h3 style={styles.sectionTitle}>Skills</h3>
        <div style={styles.skillsGrid}>
          <div style={styles.skillCard}>
            <h4 style={styles.skillTitle}>Cybersecurity</h4>
            <ul style={styles.skillList}>
              {["SOC / SOAR","Threat Detection","Incident Response","Log Analysis","SIEM Monitoring","Network Security","Offensive Security Basics","Cryptography","Firewall / IDS / IPS / VPN"].map((s) => (
                <li key={s} style={styles.skillItem}>{s}</li>
              ))}
            </ul>
          </div>
          <div style={styles.skillCard}>
            <h4 style={styles.skillTitle}>Tools</h4>
            <ul style={styles.skillList}>
              {["Wazuh","TheHive","Shuffle","MISP","Nmap","Burp Suite","Wireshark","Netcat","DirBuster","Cisco Packet Tracer","Linux / Bash / PowerShell","Python"].map((s) => (
                <li key={s} style={styles.skillItem}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <div style={styles.sectionAlt}>
        <section id="projects" style={styles.sectionAltInner}>
          <h3 style={styles.sectionTitle}>Projects</h3>
          <div style={styles.projectsGrid}>
            {[
              {
                title: "Plateforme SOAR en environnement SOC académique",
                desc: "Conception et déploiement d'une architecture SOC intégrant SIEM et SOAR, avec automatisation des playbooks de réponse aux incidents.",
                tech: "Wazuh · TheHive · Cortex · MISP · Shuffle",
                impact: "Centralisation de la détection, orchestration de la réponse et amélioration du traitement des alertes."
              },
              {
                title: "Système de messagerie sécurisée",
                desc: "Développement d'une application de messagerie sécurisée reposant sur des mécanismes cryptographiques hybrides.",
                tech: "RSA · AES · SHA-256",
                impact: "Protection de la confidentialité, de l'intégrité et de la sécurité des échanges."
              },
              {
                title: "Serveur Syslog centralisé",
                desc: "Mise en place d'une architecture de journalisation centralisée pour la collecte et l'analyse des événements systèmes.",
                tech: "Linux · rsyslog",
                impact: "Amélioration de la visibilité sur les événements système et appui à la supervision de sécurité."
              },
              {
                title: "CTFs et labs de cybersécurité",
                desc: "Réalisation de laboratoires pratiques et de défis CTF orientés énumération, analyse de vulnérabilités et sécurité offensive.",
                tech: "Nmap · Burp Suite · Wireshark · Netcat",
                impact: "Renforcement des compétences pratiques en reconnaissance, analyse et compréhension des failles."
              },
            ].map((p) => (
              <article key={p.title} style={styles.projectCard}>
                <h4 style={styles.projectTitle}>{p.title}</h4>
                <p style={styles.projectText}>{p.desc}</p>
                <p style={styles.projectTech}>{p.tech}</p>
                <p style={styles.projectText}>{p.impact}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* CAREER OBJECTIVE */}
      <section id="objective" style={styles.section}>
        <h3 style={styles.sectionTitle}>Career Objective</h3>
        <div style={styles.card}>
          Je souhaite intégrer un stage PFA en cybersécurité, SOC, pentesting ou
          sécurité défensive afin de mettre à profit mes compétences en supervision,
          analyse d'événements, investigation et automatisation de la réponse aux incidents.
        </div>
      </section>

      {/* EDUCATION */}
      <div style={styles.sectionAlt}>
        <section id="education" style={styles.sectionAltInner}>
          <h3 style={styles.sectionTitle}>Education</h3>
          <div style={styles.timeline}>
            {[
              { school: "Université Mohammed Premier – ENIAD", degree: "Cycle ingénieur d'État – Ingénierie Réseaux et Sécurité Informatique", date: "2024 – 2027" },
              { school: "Université Mohammed Premier – Faculté des Sciences d'Oujda", degree: "DEUG – Sciences Mathématiques et Informatique (SMI)", date: "2022 – 2024" },
              { school: "Lycée Omar Ben Abdelaziz", degree: "Baccalauréat – Sciences Mathématiques", date: "2022" },
            ].map((e) => (
              <div key={e.school} style={styles.timelineItem}>
                <h4 style={styles.timelineTitle}>{e.school}</h4>
                <p style={styles.timelineText}>{e.degree}</p>
                <span style={styles.timelineDate}>{e.date}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* CERTIFICATIONS */}
      <section id="certifications" style={styles.section}>
        <h3 style={styles.sectionTitle}>Certifications</h3>
        <div style={styles.certList}>
          {[
            "Cisco Ethical Hacker – Cisco Networking Academy",
            "Automate Cybersecurity Tasks with Python – Google (Coursera)",
            "IBM Cybersecurity IT Fundamentals Specialization – IBM (Coursera)",
            "Operating Systems: Overview, Administration, and Security – IBM (Coursera)",
            "Network Security & Database Vulnerabilities – IBM (Coursera)",
            "Cybersecurity Compliance Framework, Standards & Regulations – IBM (Coursera)",
          ].map((c) => (
            <div key={c} style={styles.certItem}>
              <div style={styles.certDot}></div>
              {c}
            </div>
          ))}
        </div>
      </section>

      {/* GITHUB */}
      <div style={styles.sectionAlt}>
        <section id="github" style={styles.sectionAltInner}>
          <h3 style={styles.sectionTitle}>GitHub Projects</h3>
          <div style={styles.cardAlt}>
            <p style={{ margin: "0 0 8px 0" }}>Retrouvez mes dépôts et projets sur GitHub :</p>
            <a
              href="https://github.com/mohammedTahri24"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.githubLink}
            >
              github.com/mohammedTahri24
            </a>
          </div>
        </section>
      </div>

      {/* CONTACT */}
      <section id="contact" style={styles.section}>
        <h3 style={styles.sectionTitle}>Contact</h3>
        <div style={styles.contactGrid}>
          {[
            { label: "Email", content: <a href="mailto:tahrimohammed04@gmail.com" style={styles.link}>tahrimohammed04@gmail.com</a> },
            { label: "GitHub", content: <a href="https://github.com/mohammedTahri24" target="_blank" rel="noopener noreferrer" style={styles.link}>github.com/mohammedTahri24</a> },
            { label: "LinkedIn", content: <a href="https://www.linkedin.com/in/mohammed-tahri-229844335/" target="_blank" rel="noopener noreferrer" style={styles.link}>Mohammed TAHRI</a> },
            { label: "Location", content: "Oujda, Maroc" },
          ].map((c) => (
            <div key={c.label} style={styles.contactCard}>
              <p style={styles.contactLabel}>{c.label}</p>
              <p style={styles.contactText}>{c.content}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        © {year} Mohammed Tahri — Cybersecurity Portfolio
      </footer>
    </div>
  );
}