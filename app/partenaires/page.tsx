import PageHero from '@/components/PageHero/PageHero';
import Brands from '@/components/Brands/Brands';
import Partners from '@/components/Partners/Partners';

export default function PartenairesPage() {
  return (
    <>
      <PageHero 
        title="Nos Partenaires"
        subtitle="Nous collaborons avec les plus grandes marques mondiales pour vous offrir les meilleures solutions."
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'Partenaires', href: '/partenaires' },
        ]}
      />
      <Brands hideHeader />
      <Partners />
    </>
  );
}
