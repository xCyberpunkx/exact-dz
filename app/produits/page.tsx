import PageHero from '@/components/PageHero/PageHero';
import Products from '@/components/Products/Products';

export default function ProduitsPage() {
  return (
    <>
      <PageHero 
        title="Nos Produits"
        subtitle="Découvrez notre gamme complète d'équipements hautes performances pour la traçabilité et l'informatique mobile."
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'Produits', href: '/produits' },
        ]}
      />
      <Products hideHeader />
    </>
  );
}
