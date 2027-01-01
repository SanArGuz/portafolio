import styles from './acerca.module.scss';
import Image from 'next/image';

export default function Acerca() {
  return (
    <div className={styles.container}>
      <div id="#acerca" className={styles.grid}>
        <h1>Acerca de mi</h1>
        <p>
          Desarrollador Full Stack Senior con 6+ años de experiencia en fintech,
          e-commerce y plataformas enterprise. Trabajo con React, Next.js,
          TypeScript y Node.js, servicios BFF en Java y TypeScript, APIs REST e
          integración de IA (Claude, LLM APIs) con guardrails de calidad.
        </p>
        <p>
          Este es mi portafolio de 2021. Los proyectos y el código actuales
          están en{' '}
          <a
            href="https://github.com/sarcilag"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'underline', fontWeight: 600 }}
          >
            github.com/sarcilag
          </a>
          .
        </p>
        <Image src="/img/desktop.jpg" width="800" height="500" />
      </div>
    </div>
  );
}
