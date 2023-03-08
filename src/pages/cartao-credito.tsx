import { useCallback, useEffect } from 'react';
import { useRouter } from 'next/router';
import { SideButtons, SEO } from '@/components';
import { MainSection, WhyHire, Benefits } from '@/components/pages/CreditCard';
import { Carrousel } from '@/components/Carrousel';
import Footer from '@/components/Footer';
import Header from '@/components/Header';


export default function CreditCard() {
  const router = useRouter();

  const handleHireButton = useCallback(() => {
    router.push('/');
  }, [router]);

  return (
    <>
      <SEO title="Cartão" />
      <Header />
      <SideButtons />
      <MainSection handleHireButton={handleHireButton} />
      <WhyHire />
      <Benefits handleHireButton={handleHireButton} />
      <Carrousel />
      <Footer />
    </>
  );
}
