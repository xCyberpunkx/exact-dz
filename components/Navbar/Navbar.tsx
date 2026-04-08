'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <Image 
            src="/images/logo.png" 
            alt="Exact Technologies Logo" 
            width={180} 
            height={45} 
            className={styles.logoImage} 
            priority
          />
        </Link>

        <div className={`${styles.navLinks} ${mobileMenuOpen ? styles.open : ''}`}>
          <Link href="/" onClick={() => setMobileMenuOpen(false)}>Accueil</Link>
          
          <div className={styles.dropdownContainer}>
            <button className={styles.dropdownToggle}>
              Services <ChevronDown size={16} />
            </button>
            <div className={styles.megaMenu}>
              <div className={styles.megaGrid}>
                <Link href="/services/imprimantes" onClick={() => setMobileMenuOpen(false)} className={styles.megaItem}>
                  <h4>Imprimantes et étiqueteuses</h4>
                  <p>Solutions d&apos;étiquetage industrielles</p>
                </Link>
                <Link href="/services/pda-tablettes" onClick={() => setMobileMenuOpen(false)} className={styles.megaItem}>
                  <h4>PDA et Tablettes</h4>
                  <p>Terminaux tactiles professionnels durables</p>
                </Link>
                <Link href="/services/lecteurs" onClick={() => setMobileMenuOpen(false)} className={styles.megaItem}>
                  <h4>Lecteurs code barres</h4>
                  <p>Scanners rapides et précis 1D/2D</p>
                </Link>
                <Link href="/services/rubans" onClick={() => setMobileMenuOpen(false)} className={styles.megaItem}>
                  <h4>Rubans et étiquettes</h4>
                  <p>Consommables et rubans transfert thermique</p>
                </Link>
                <Link href="/services/logiciels" className={styles.megaItem} onClick={() => setMobileMenuOpen(false)}>
                  <h4>Logiciels et Applications</h4>
                  <p>Solutions logicielles et intégration ERP/WMS</p>
                </Link>
              </div>
            </div>
          </div>

          <Link href="/about" onClick={() => setMobileMenuOpen(false)}>À Propos</Link>
          <Link href="/produits" onClick={() => setMobileMenuOpen(false)}>Produits</Link>
          <Link href="/partenaires" onClick={() => setMobileMenuOpen(false)}>Partenaires</Link>
          <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>

        </div>

        <div className={styles.actions}>

          <button 
            className={styles.mobileToggle} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
