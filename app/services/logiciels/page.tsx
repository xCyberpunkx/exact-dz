import PageHero from '@/components/PageHero/PageHero';
import styles from '../ServicePage.module.css';

export default function Logiciels() {
  return (
    <>
      <PageHero 
        title="Logiciels et Applications"
        subtitle="Solutions logicielles personnalisées garantissant la traçabilité et le pilotage."
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Logiciels', href: '/services/logiciels' },
        ]}
      />
      <div className={styles.pageContainer}>
        <div className="container">
          <div className={styles.contentWrapper}>
            <h2 className={styles.subTitle} style={{marginTop: 0}}>ETIQUETAGE CODE BARRES</h2>
            <p className={styles.paragraph}>
              La génération d&apos;étiquettes codes à barres est devenue très facile grâce à l&apos;utilisation des programmes que nous avons sélectionnés pour vos besoins d&apos;identification automatique.
            </p>

            <h2 className={styles.subTitle}>DES SOLUTIONS SPÉCIFIQUES ADAPTÉES À VOS BESOINS</h2>
            <p className={styles.paragraph}>
              Au delà de son objectif principal, la traçabilité permet de gagner en productivité et en rentabilité en fiabilisant les process et en augmentant l&apos;efficacité des opérateurs.
            </p>
            <p className={styles.paragraph}>
              Par son approche métier, Exact Technologies conçoit des solutions spécifiques adaptées aux contextes clients avec :
            </p>

            <ul className={styles.list}>
              <li>des interfaces hommes machines ergonomiques en fonction de l&apos;environnement de travail,</li>
              <li>un suivi temps réel des produits que l&apos;environnement soit hétérogène ou homogène,</li>
              <li>un interfaçage des flux de données entre le système de traçabilité et l&apos;informatique de gestion (système ERP / WMS).</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
