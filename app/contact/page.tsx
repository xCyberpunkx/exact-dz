import PageHero from '@/components/PageHero/PageHero';
import Contact from '@/components/Contact/Contact';

export default function ContactPage() {
  return (
    <>
      <PageHero 
        title="Contactez-nous"
        subtitle="Notre équipe d'experts est à votre écoute. Prêt à optimiser votre traçabilité ?"
        breadcrumbs={[
          { label: 'Accueil', href: '/' },
          { label: 'Contact', href: '/contact' },
        ]}
      />
      <Contact hideHeader />
    </>
  );
}
