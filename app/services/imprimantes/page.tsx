import PageHero from '@/components/PageHero/PageHero';
import styles from '../ServicePage.module.css';

export default function Imprimantes() {
  return (
    <>
      <PageHero 
        title="Imprimantes et étiqueteuses"
        subtitle="Solutions d'étiquetage avec une gamme complète d'imprimantes pour imprimer vos étiquettes code barres."
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Imprimantes', href: '/services/imprimantes' },
        ]}
      />
      <div className={styles.pageContainer}>
        <div className="container">
          <div className={styles.contentWrapper}>
            <p className={styles.leadText}>
              Exact Technologies propose des solutions d&apos;étiquetage avec une gamme complète d&apos;imprimantes pour imprimer vos étiquettes code barres.
            </p>

            <p className={styles.paragraph}>
              Notre offre comporte :
            </p>

            <ul className={styles.list}>
              <li>des imprimantes industrielles et de bureau</li>
              <li>des imprimantes mobiles</li>
              <li>des imprimantes cartes</li>
              <li>des solutions d&apos;étiquetage automatique ou semi automatique</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
