import styles from './slogan.module.scss';
import Image from 'next/image';

export default function Slogan() {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <div className={styles.grid}>
          <h1 className={styles.title}>Proyectos personales</h1>

          <p className={styles.description}>
            Una muestra de lo que podemos construir juntos
          </p>

          <p
            style={{
              textAlign: 'center',
              margin: '1rem 1.25rem 0',
              fontSize: '1.15rem',
              lineHeight: 1.6,
              color: '#0149a1',
            }}
          >
            Portafolio 2021. Perfil y proyectos actuales:{' '}
            <a
              href="https://github.com/sarcilag"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline', fontWeight: 600 }}
            >
              github.com/sarcilag
            </a>{' '}
            ·{' '}
            <a
              href="https://linkedin.com/in/santiago-arcilag-dev"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline', fontWeight: 600 }}
            >
              LinkedIn
            </a>
          </p>

          <div className={styles.images_container}>
            <Image
              src="/img/comentarios.png"
              width="180px"
              height="160px"
            ></Image>
            <Image src="/img/laptop.png" width="480px" height="380px"></Image>
            <Image src="/img/bombillo.png" width="160px" height="160px"></Image>
          </div>
        </div>
      </main>
    </div>
  );
}
