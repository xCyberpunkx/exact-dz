'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './Partners.module.css';

export default function Partners() {
  return (
    <section className={styles.partnersSection} id="partenaires">
      <div className="container">
        <div className={styles.header}>
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Nos Partenaires
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Ils nous font confiance pour leur transformation digitale et leur traçabilité.
          </motion.p>
        </div>
        
        <motion.div 
          className={styles.imageContainer}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Image 
            src="/images/partners_grid.png" 
            alt="Nos Partenaires" 
            width={1200}
            height={620}
            className={styles.partnersImage}
          />
        </motion.div>
      </div>
    </section>
  );
}
