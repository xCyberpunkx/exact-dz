import PageHero from '@/components/PageHero/PageHero';
import styles from '../ServicePage.module.css';

export default function PdaTablettes() {
  return (
    <>
      <PageHero 
        title="PDA, Terminaux Mobiles et Tablettes"
        subtitle="Terminaux tactiles professionnels et durables pour équiper vos collaborateurs."
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'PDA & Tablettes', href: '/services/pda-tablettes' },
        ]}
      />
      <div className={styles.pageContainer}>
        <div className="container">
          <div className={styles.contentWrapper}>
            <p className={styles.paragraph}>
              Besoin d&apos;un appareil qui permette de collecter des données et de traiter l&apos;information où que vous soyez ? Retrouvez toute notre gamme de terminaux tactiles professionnels et durables et équipez vos collaborateurs!
            </p>

            <p className={styles.paragraph}>
              Grâce au PDA logistique, vous pourrez : préparer vos commandes, réceptionner et livrer des marchandises, réaliser des inventaires, mais aussi consulter votre stock. Ils permettent de faciliter l&apos;accès aux bases de données (commandes, produits, logistiques…). Dans un environnement commercial toujours plus connecté, il est indispensable de disposer d&apos;outils technologiques tels que le PDA pour accomplir des tâches plus rapidement et plus efficacement. Notre sélection va vous aider à améliorer vos performances!
            </p>

            <h2 className={styles.subTitle}>Boostez votre productivité avec un scanner PDA</h2>
            
            <p className={styles.paragraph}>
              Les terminaux mobiles sont devenus indispensables dans certains secteurs (logistique, vente, entrepôts, etc.). On distingue les smartphones des tablettes qui diffèrent par leur taille (et donc la surface d&apos;affichage), leur capacité de stockage interne et leur autonomie. Besoin de conseils pour choisir le vôtre ? N&apos;hésitez pas à nous contacter !
            </p>

            <p className={styles.paragraph}>
              Les avantages des terminaux mobiles sont nombreux. Ils permettent l&apos;exécution d&apos;applications et la connexion à des systèmes de back-end afin de travailler mieux et plus vite. Leur connectivité permet ainsi une très grande mobilité (au bureau, sur le terrain, à la maison) et une liaison directe aux ressources de l&apos;entreprise grâce au WIFI.
            </p>
            
            <p className={styles.paragraph}>
              Les terminaux mobiles sont devenus incontournables dans les espaces de vente et les entreprises de logistiques. Compacts et réactifs pour une fréquence de lecture optimale, ils se déclinent sous de multiples formats pour correspondre aux besoins de chaque typologie d&apos;industrie.
            </p>

            <p className={styles.paragraph}>
              Et si vous doutez encore de l&apos;efficacité d&apos;un PDA, sachez qu&apos;il est également un allié de confiance pour l&apos;impression de vos étiquettes. En effet, il dispose d&apos;une très bonne connectivité avec les imprimantes thermiques, même portables. Vous pourrez ainsi imprimer vos étiquettes directement depuis votre PDA.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
