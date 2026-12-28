import DemoBanner from '../../components/DemoBanner';
import ShopHeader from '../../components/ShopHeader';

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DemoBanner />
      <ShopHeader />
      {children}
    </>
  );
}
