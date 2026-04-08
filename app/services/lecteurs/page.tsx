import PageHero from '@/components/PageHero/PageHero';
import styles from '../ServicePage.module.css';

export default function Lecteurs() {
  return (
    <>
      <PageHero 
        title="Lecteurs code barres"
        subtitle="Scanners rapides et précis pour optimiser votre flux de travail au quotidien."
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Lecteurs', href: '/services/lecteurs' },
        ]}
      />
      <div className={styles.pageContainer}>
        <div className="container">
          <div className={styles.contentWrapper}>
            <p className={styles.paragraph}>
              Quelle que soit votre activité professionnelle, Exact Technologies vous propose différents lecteurs scanners de code barres, capables de lire les différents codes. Que vous souhaitiez gérer efficacement votre stock, faire de l&apos;étiquetage pour une livraison ou scanner des billets lors d&apos;un événement, nous disposons sans aucun doute du scanner qui vous correspond.
            </p>

            <h2 className={styles.subTitle}>Augmentez votre compétitivité avec les lecteurs scanners code barres</h2>
            
            <p className={styles.paragraph}>
              Que ce soit dans la grande distribution, dans la logistique ou bien lors de la livraison de colis, les scanners de code barres sont indispensables pour de nombreux secteurs d&apos;activité. Exact Technologies, spécialiste en solution de traçabilité et mobilité sélectionne avec soins tous ses modèles de lecteurs code barres afin de vous présenter une gamme pouvant répondre à tous vos besoins.
            </p>
            
            <p className={styles.paragraph}>
              Grâce à sa grande vitesse de lecture, le scanner de code barres permet de lire les codes et de les décoder dans le but d&apos;en extraire les informations contenues. Avec plus de 10 milliards de code barres scannés chaque jour, il est essentiel de bien choisir le vôtre afin d&apos;optimiser au mieux la lecture de vos données en toute efficacité.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
