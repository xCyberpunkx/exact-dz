'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './Brands.module.css';

const brands = [
  { name: 'Honeywell', src: '/images/brands/honeywell.png' },
  { name: 'Evolis', src: '/images/brands/Evolis_Logo.png' },
  { name: 'Datamax', src: '/images/brands/datamax.png' },
  { name: 'Epson', src: '/images/brands/epson.jpg' },
  { name: 'Intermec', src: '/images/brands/Intermec_Logo.png' },
  { name: 'BarTender', src: '/images/brands/bartender.png' },
  { name: 'Soti', src: '/images/brands/soti.png' },
  { name: 'Inkanto', src: '/images/brands/Inkanto.png' },
];

export default function Brands({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section className={styles.brandsSection}>
      <div className="container">
        {!hideHeader && (
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center' }}
          >
            Nos Marques
          </motion.h2>
        )}
        
        <div className={styles.brandsGrid}>
          {brands.map((brand, index) => (
            <motion.div 
              key={index} 
              className={styles.brandItem}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.4, type: "spring" }}
            >
              <Image 
                src={brand.src}
                alt={brand.name}
                fill
                className={styles.brandImage}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
