'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import styles from './Products.module.css';
import { useRef } from 'react';

const products = [
  {
    title: 'Imprimantes & étiqueteuses',
    image: '/images/thermal_printer_1775640766438.png',
    description: 'Imprimantes industrielles et de bureau pour tous vos besoins de traçabilité.'
  },
  {
    title: 'PDA & Tablettes',
    image: '/images/pda_tablet_1775640866817.png',
    description: 'Terminaux durcis pour la logistique, la gestion de stock et l\'industrie.'
  },
  {
    title: 'Lecteurs code-barres',
    image: '/images/barcode_scanner_1775640814115.png',
    description: 'Scanners 1D/2D filaires ou sans fil, robustes et performants.'
  },
  {
    title: 'Rubans & étiquettes',
    image: '/images/hero_bg_1775640736207.png', /* Fallback to abstract bg */
    description: 'Consommables de haute qualité pour une impression durable.'
  },
  {
    title: 'Logiciels & Applications',
    image: '/images/hero_bg_1775640736207.png', /* Fallback to abstract bg */
    description: 'Solutions WMS et applications mobiles sur mesure.'
  }
];

export default function Products({ hideHeader = false }: { hideHeader?: boolean }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section className={styles.productsSection} id="products" ref={ref}>
      {/* Animated Background */}
      <div className={styles.animatedBackground}>
        <motion.div className={styles.blob1} animate={{ x: [0, 50, 0], y: [0, -30, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className={styles.blob2} animate={{ x: [0, -40, 0], y: [0, 40, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} />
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
              Notre Catalogue
            </motion.div>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              Nos Produits
            </motion.h2>
            <motion.p 
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Découvrez notre gamme complète d&apos;équipements hautes performances
            </motion.p>
          </div>
        )}

        <div className={styles.grid}>
          {products.map((product, index) => (
            <motion.div 
              key={index}
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.6, type: "spring", stiffness: 100 }}
              whileHover={{ y: -12, scale: 1.02 }}
            >
              <div className={styles.imageWrapper}>
                <Image 
                  src={product.image} 
                  alt={product.title} 
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={styles.image}
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className={styles.content}>
                <h3 className={styles.cardTitle}>{product.title}</h3>
                <p className={styles.cardDesc}>{product.description}</p>
                <button className={styles.exploreBtn}>Découvrir</button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
