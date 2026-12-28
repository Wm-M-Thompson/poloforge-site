import DemoBanner from '../../components/DemoBanner';
import ShopHeader from '../../components/ShopHeader';
import SiteFooter from '../../components/SiteFooter';

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DemoBanner />
      <ShopHeader />
      {children}
      <SiteFooter />
    </>
  );
}
