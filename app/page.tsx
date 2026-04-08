import Hero from '@/components/Hero/Hero';
import Services from '@/components/Services/Services';
import Products from '@/components/Products/Products';
import About from '@/components/About/About';
import Brands from '@/components/Brands/Brands';
import Partners from '@/components/Partners/Partners';
import Contact from '@/components/Contact/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Products />
      <About />
      <Brands />
      <Partners />
      <Contact />
    </>
  );
}
