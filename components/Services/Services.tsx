'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Printer, ScanLine, Smartphone, AppWindow } from 'lucide-react';
import styles from './Services.module.css';
import { useRef } from 'react';

const services = [
  {
    icon: <Printer size={32} />,
    title: 'Imprimantes thermiques',
    description: 'Imprimantes de codes-barres robustes et performantes adaptées à des environnements industriels.',
    link: '/services/imprimantes'
  },
  {
    icon: <ScanLine size={32} />,
    title: 'Lecteurs de codes-barres',
    description: 'Solutions de numérisation rapides et précises pour optimiser votre flux de travail au quotidien.',
    link: '/services/lecteurs'
  },
  {
    icon: <Smartphone size={32} />,
    title: 'Terminaux et tablettes',
    description: 'Matériel mobile ultra-résistant pour la gestion logistique et le suivi sur le terrain.',
    link: '/services/pda-tablettes'
  },
  {
    icon: <AppWindow size={32} />,
    title: 'Logiciels & applications',
    description: 'Plateformes logicielles personnalisées garantissant la traçabilité et le pilotage.',
    link: '/services/logiciels'
  }
];

import Link from 'next/link';

export default function Services({ hideHeader = false }: { hideHeader?: boolean }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section className={styles.servicesSection} id="services" ref={ref}>
      {/* Animated Background */}
      <div className={styles.animatedBackground}>
        <motion.div className={styles.blob1} animate={{ x: [0, -30, 0], y: [0, 40, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className={styles.blob2} animate={{ x: [0, 40, 0], y: [0, -30, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} />
      </div>

      <motion.div className="container" style={{ position: 'relative', zIndex: 2, y }}>
        {!hideHeader && (
          <div className={styles.header}>
            <motion.div 
              className={styles.eyebrow}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, type: 'spring' }}
            >
              Nos Solutions
            </motion.div>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              Nos Services
            </motion.h2>
            <motion.p 
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Suivez chaque étape de votre processus avec confiance
            </motion.p>
          </div>
        )}

        <div className={styles.grid}>
          {services.map((service, index) => (
            <Link href={service.link} key={index} passHref legacyBehavior>
              <motion.a 
                className={styles.card}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.15, duration: 0.6, type: "spring", stiffness: 100 }}
                whileHover={{ y: -12, scale: 1.02 }}
              >
                <div className={styles.iconBox}>
                  {service.icon}
                </div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.description}</p>
                <span className={styles.exploreBtn}>En savoir plus</span>
              </motion.a>
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
