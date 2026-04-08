'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Printer, ScanLine, Smartphone, Cpu, Wifi } from 'lucide-react';
import Link from 'next/link';
import styles from './Hero.module.css';
import { useRef } from 'react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: { 
    opacity: 1, y: 0,
    transition: { type: 'spring' as const, stiffness: 120, damping: 14 }
  }
};

const orbitIcons = [
  { icon: <Printer size={20} />, delay: 0 },
  { icon: <ScanLine size={20} />, delay: 1.5 },
  { icon: <Smartphone size={20} />, delay: 3 },
  { icon: <Cpu size={20} />, delay: 4.5 },
  { icon: <Wifi size={20} />, delay: 6 },
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section className={styles.hero} id="home" ref={ref}>
      {/* Animated Background */}
      <div className={styles.animatedBackground}>
        <motion.div className={styles.blob1} animate={{ x: [0, 80, 0], y: [0, -60, 0], scale: [1, 1.15, 1] }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className={styles.blob2} animate={{ x: [0, -90, 0], y: [0, 70, 0], scale: [1, 1.2, 1] }} transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className={styles.blob3} animate={{ scale: [1, 1.3, 1], rotate: [0, 120, 0] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} />
      </div>

      {/* Orbiting Ring + Icons */}
      <div className={styles.orbitContainer}>
        <motion.div 
          className={styles.orbitRing}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        />
        <motion.div 
          className={styles.orbitRingInner}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        />
        {orbitIcons.map((item, i) => (
          <motion.div
            key={i}
            className={styles.orbitIcon}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            {item.icon}
          </motion.div>
        ))}
      </div>

      <motion.div className={`container ${styles.heroContainer}`} style={{ y, opacity }}>
        <motion.div 
          className={styles.textContent}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            Intégrateur Leader en Algérie
          </motion.div>
          
          <motion.h1 variants={itemVariants} className={styles.title}>
            Des solutions de <br/>
            <span className={styles.highlight}>traçabilité</span> et{' '}
            <span className={styles.highlight}>informatique mobile</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className={styles.subtitle}>
            Spécialistes de l&apos;identification par codes-barres, nous optimisons 
            votre chaîne logistique avec des technologies de pointe.
          </motion.p>
          
          <motion.div variants={itemVariants} className={styles.actions}>
            <Link href="/services" className={styles.primaryBtn}>
              <motion.span
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={styles.primaryBtnInner}
              >
                Découvrez nos solutions
                <ArrowRight size={18} />
              </motion.span>
            </Link>
            <Link href="/contact" className={styles.secondaryBtn}>
              <motion.span
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={styles.secondaryBtnInner}
              >
                Demander un devis
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
