import PageHero from '@/components/PageHero/PageHero';
import styles from '../ServicePage.module.css';

export default function Rubans() {
  return (
    <>
      <PageHero 
        title="Rubans et étiquettes"
        subtitle="Consommables et rubans transfert thermique pour toutes vos applications d'étiquetage."
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Rubans', href: '/services/rubans' },
        ]}
      />
      <div className={styles.pageContainer}>
        <div className="container">
          <div className={styles.contentWrapper}>
            <p className={styles.leadText}>
              Les étiquettes adhésives standards ou sur-mesure avec ou sans impression :
            </p>

            <p className={styles.paragraph}>
              Nous disposons d&apos;une large gamme d&apos;étiquettes adhésives de différentes matières (velin, couché, papier jet d&apos;encre, thermique direct, polyester, polypropylène, polyétylène, textile, satin, kapton, polyamide, vinyle, biodégradable, métallisée aluminium, métallisée or, papier vergé, aquaproof, congélation, non-adhésive, anti-UV, VOID, Destruct, cartes, badges, bracelets…) afin de s&apos;adapter à tous les types d&apos;utilisation (industrielle, agro-alimentaire, pharmaceutique…) mais aussi à tous les types de supports.
            </p>
            <p className={styles.paragraph}>
              Nous proposons aussi une large gamme d&apos;étiquettes avec différents adhésifs : (amovible, repositionnable, enlevable, lessivable, spécial congélation, spécial cryogénie, permanent, renforcé, rectificative à fonction de recouvrement, …).
            </p>
            <p className={styles.paragraph}>
              Nous avons aussi des niveaux de finition variés tels que satin, mat, avec pelliculage brillant, dorure, vernis…
            </p>
            <p className={styles.paragraph}>
              Nous livrons des matières et des dimensions courantes liées au marché mais nous pouvons également vous proposer des étiquettes personnalisées.
            </p>

            <h2 className={styles.subTitle}>Rubans transferts</h2>
            <p className={styles.paragraph}>
              Le ruban de transfert thermique est utilisé pour un éventail d&apos;applications allant de l&apos;étiquetage de produits aux tickets de caisse. Il s&apos;agit d&apos;un procédé d&apos;impression où la chaleur d&apos;une tête d&apos;impression est utilisée pour transférer de l&apos;encre à partir d&apos;un ruban sur le support à imprimer.
            </p>
            <p className={styles.paragraph}>
              Exact Technologies offre une large gamme de rubans et films transferts pour différents types d&apos;imprimantes thermiques : tête à plat et tête near edge. Pour répondre à la majorité des besoins d&apos;étiquetage, nous proposons 3 qualités de rubans pour votre imprimante.
            </p>

            <h3 className={styles.leadText} style={{marginTop: '1rem'}}>Ruban de cire</h3>
            <p className={styles.paragraph}>
              Les rubans de cire sont les plus courants et sont souvent utilisés pour des applications d&apos;étiquetage standard. Voici les avantages de ce type de ruban :
            </p>
            <ul className={styles.list}>
               <li><strong>Coût réduit:</strong> Ils sont généralement moins chers que les autres types de rubans</li>
               <li><strong>Grande adaptabilité:</strong> Ils sont compatibles avec une grande variété de supports, tels que le papier mat et semi-brillant.</li>
               <li><strong>Qualité d&apos;impression:</strong> Ils offrent une bonne qualité d&apos;impression pour des graphiques et textes simples.</li>
            </ul>
            <p className={styles.paragraph}>
              Toutefois, ils peuvent être moins durables et résistants aux frottements, aux produits chimiques ou aux conditions extérieures.<br/>
              Ils sont utilisés majoritairement pour des étiquettes en papier. La qualité offre une belle finesse à l&apos;impression. Idéal pour un choix économique avec un besoin d&apos;impression en noir.
            </p>

            <h3 className={styles.leadText} style={{marginTop: '1rem'}}>Ruban de résine</h3>
            <p className={styles.paragraph}>Une résistance optimale aux températures et produits chimiques.</p>
            
            <h3 className={styles.leadText} style={{marginTop: '1rem'}}>Ruban mixte (cire/résine)</h3>
            <p className={styles.paragraph}>L&apos;équilibre parfait entre économie et durabilité pour de nombreuses surfaces.</p>
            
            <h3 className={styles.leadText} style={{marginTop: '1rem'}}>Comment choisir un ruban transfert</h3>
            <p className={styles.paragraph}>Contactez notre équipe de spécialistes pour un accompagnement sur mesure.</p>
          </div>
        </div>
      </div>
    </>
  );
}
