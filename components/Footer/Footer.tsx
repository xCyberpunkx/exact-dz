'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* About Column */}
          <div className={styles.aboutCol}>
            <Link href="/" className={styles.logo}>
              <Image 
                src="/images/logo.png" 
                alt="Exact Technologies Logo" 
                width={200} 
                height={50} 
                className={styles.logoImage} 
              />
            </Link>
            <p className={styles.aboutText}>
              Spécialistes de la traçabilité et de l&apos;identification par codes-barres en Algérie. Nous optimisons votre chaîne logistique avec des technologies de pointe.
            </p>
            <p className={styles.availability}>
              <span className={styles.dot}></span> Disponible 24/24 et 7/7
            </p>
          </div>

          {/* Quick Links Column */}
          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Solutions rapides</h4>
            <ul className={styles.linksList}>
              <li>
                <Link href="/services/imprimantes"><ArrowRight size={16} /> Imprimantes et étiqueteuses</Link>
              </li>
              <li>
                <Link href="/services/pda-tablettes"><ArrowRight size={16} /> PDA et Tablettes</Link>
              </li>
              <li>
                <Link href="/services/lecteurs"><ArrowRight size={16} /> Lecteurs code-barres</Link>
              </li>
              <li>
                <Link href="/services/rubans"><ArrowRight size={16} /> Rubans et étiquettes</Link>
              </li>
              <li>
                <Link href="/services/logiciels"><ArrowRight size={16} /> Logiciels et Applications</Link>
              </li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div className={styles.socialCol}>
            <h4 className={styles.colTitle}>Suivez-nous</h4>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialIcon} aria-label="Facebook"><FaFacebook size={20} /></a>
              <a href="#" className={styles.socialIcon} aria-label="Twitter"><FaTwitter size={20} /></a>
              <a href="#" className={styles.socialIcon} aria-label="LinkedIn"><FaLinkedin size={20} /></a>
              <a href="#" className={styles.socialIcon} aria-label="Instagram"><FaInstagram size={20} /></a>
            </div>
            <div className={styles.newsletter}>
              <h5>Restez informé</h5>
              <div className={styles.inputBox}>
                <input type="email" placeholder="Votre adresse email" />
                <button type="button">OK</button>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>&copy; {new Date().getFullYear()} Exact Technologies. Tous droits réservés.</p>
          <div className={styles.legalLinks}>
            <Link href="#">Mentions légales</Link>
            <Link href="#">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
