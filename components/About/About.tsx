'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import styles from './About.module.css';

const StatCounter = ({ value, label, suffix = '+' }: { value: number, label: string, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const startTime = performance.now();
      
      const updateCounter = (currentTime: number) => {
        const elapsedTime = currentTime - startTime;
        if (elapsedTime < duration) {
          setCount(Math.floor((elapsedTime / duration) * value));
          requestAnimationFrame(updateCounter);
        } else {
          setCount(value);
        }
      };
      
      requestAnimationFrame(updateCounter);
    }
  }, [isInView, value]);

  return (
    <div className={styles.statBox} ref={ref}>
      <div className={styles.statNumber}>{count}{suffix}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
};

export default function About({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section className={styles.aboutSection} id="about">
      <div className="container">
        <div className={styles.content}>
          <motion.div 
            className={styles.textContent}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {!hideHeader && (
              <>
                <h2 className={styles.title}>À propos de nous</h2>
                <div className={styles.divider}></div>
              </>
            )}
            <p className={styles.description}>
              <strong>Exact Technologies</strong> se distingue en tant qu&apos;intégrateur leader en traçabilité en Algérie, couvrant tous les secteurs industriels et tertiaires. 
            </p>
            <p className={styles.description}>
              Notre expertise repose sur l&apos;intégration des meilleures solutions matérielles et logicielles pour garantir l&apos;efficacité, la fiabilité et la sécurité de vos données. Nous accompagnons nos partenaires vers la transformation numérique avec un service client inébranlable.
            </p>
            <button className="btn-primary" style={{ marginTop: '1rem' }}>En savoir plus</button>
          </motion.div>
          
          <motion.div 
            className={styles.statsContent}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={styles.statsGrid}>
              <StatCounter value={39} label="Clients satisfaits" />
              <StatCounter value={5} label="Grands projets" />
              <StatCounter value={780} label="Utilisateurs" />
              <div className={styles.statBox}>
                <div className={styles.statNumber}>100%</div>
                <div className={styles.statLabel}>Engagement</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
