import PageHero from '@/components/PageHero/PageHero';
import Services from '@/components/Services/Services';

export default function ServicesPage() {
  return (
    <>
      <PageHero 
        title="Nos Services"
        subtitle="Suivez chaque étape de votre processus avec confiance grâce à nos solutions sur mesure."
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'Services', href: '/services' },
        ]}
      />
      <Services hideHeader />
    </>
  );
}
