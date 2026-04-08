'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import styles from './PageHero.module.css';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href: string }[];
}

export default function PageHero({ title, subtitle, breadcrumbs }: PageHeroProps) {
  return (
    <section className={styles.pageHero}>
      <div className={styles.animatedBackground}>
        <motion.div className={styles.blob1} animate={{ x: [0, 60, 0], y: [0, -40, 0] }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className={styles.blob2} animate={{ x: [0, -50, 0], y: [0, 50, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} />
      </div>

      <div className={`container ${styles.content}`}>
        {breadcrumbs && (
          <motion.nav 
            className={styles.breadcrumb}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {breadcrumbs.map((crumb, i) => (
              <span key={i}>
                <Link href={crumb.href}>{crumb.label}</Link>
                {i < breadcrumbs.length - 1 && <span className={styles.separator}>/</span>}
              </span>
            ))}
          </motion.nav>
        )}

        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
