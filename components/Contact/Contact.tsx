'use client';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import styles from './Contact.module.css';

export default function Contact({ hideHeader = false }: { hideHeader?: boolean }) {
  return (
    <section className={styles.contactSection} id="contact">
      <div className="container">
        {!hideHeader && (
          <div className={styles.header}>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Contactez-nous
            </motion.h2>
            <p className="section-subtitle">
              Prêt à optimiser votre traçabilité ? Notre équipe d&apos;experts est à votre écoute.
            </p>
          </div>
        )}

        <div className={styles.contactContainer}>
          <motion.div 
            className={styles.contactInfo}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className={styles.infoTitle}>Informations de contact</h3>
            <p className={styles.infoDesc}>
              N&apos;hésitez pas à nous contacter pour toute demande de devis ou d&apos;information sur nos solutions.
            </p>
            
            <div className={styles.infoItems}>
              <div className={styles.infoItem}>
                <div className={styles.iconBox}><Phone size={24} /></div>
                <div>
                  <h4>Téléphone</h4>
                  <p className={styles.highlightPhone}>+213 771 102 290</p>
                </div>
              </div>
              
              <div className={styles.infoItem}>
                <div className={styles.iconBox}><Mail size={24} /></div>
                <div>
                  <h4>Email</h4>
                  <p>contact@exact-dz.com</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconBox}><MapPin size={24} /></div>
                <div>
                  <h4>Adresse</h4>
                  <p>Alger, Algérie</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconBox}><Clock size={24} /></div>
                <div>
                  <h4>Disponibilité</h4>
                  <p>Disponible 24/24 et 7/7</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className={styles.contactFormWrapper}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="nom">Nom Complet</label>
                  <input type="text" id="nom" placeholder="Votre nom" required />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="telephone">Téléphone</label>
                  <input type="tel" id="telephone" placeholder="Votre téléphone" required />
                </div>
              </div>
              
              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" placeholder="Votre email" required />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="entreprise">Entreprise</label>
                  <input type="text" id="entreprise" placeholder="Votre entreprise" required />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="message">Message</label>
                <textarea id="message" rows={5} placeholder="Comment pouvons-nous vous aider ?" required></textarea>
              </div>

              <button type="button" className={`btn-primary ${styles.submitBtn}`}>
                Envoyer le message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
