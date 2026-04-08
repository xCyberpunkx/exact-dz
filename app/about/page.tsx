import PageHero from '@/components/PageHero/PageHero';
import About from '@/components/About/About';

export default function AboutPage() {
  return (
    <>
      <PageHero 
        title="À Propos de Nous"
        subtitle="Découvrez Exact Technologies, votre intégrateur leader en traçabilité en Algérie."
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'À Propos', href: '/about' },
        ]}
      />
      <About hideHeader />
    </>
  );
}
