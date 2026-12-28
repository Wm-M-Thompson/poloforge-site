import Image from "next/image";
import Link from "next/link";
import SiteControls from "../components/SiteControls";
import { getDict } from "../lib/i18n/server";

export default async function Home() {
  const t = await getDict();
  return (
    <main className="min-h-screen bg-page text-strong flex flex-col items-center justify-center px-6 pb-6 pt-20 relative">
      <div className="absolute end-4 top-4"><SiteControls /></div>
      <div className="max-w-md w-full bg-panel border border-line rounded-2xl p-8 shadow-xl text-center space-y-6">
        
        {/* Status Tag */}
        <span className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 bg-line text-body rounded-full">
          {t.underDevelopment}
        </span>

        {/* Logo */}
        <div className="flex justify-center my-4">
          <div className="w-32 h-32 relative flex items-center justify-center bg-page rounded-xl border border-line">
            <Image 
              src="https://images.poloforge.com/logo_one.png" 
              alt="PoloForge Logo" 
              width={120} 
              height={120} 
              className="object-contain"
            /> 
          </div>
        </div>

        {/* Headings */}
        <div className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-strong">
            {t.launching}
          </h1>
          <p className="text-sm text-soft leading-relaxed">
            {t.launchText}
          </p>
        </div>

        {/* Buttons */}
        <div className="pt-2 space-y-3">
          <Link
            href="/notify"
            style={{
              display: 'inline-block',
              width: '100%',
              padding: '14px 20px',
              borderRadius: '4px',
              border: '2px solid #7a1518',
              background: 'linear-gradient(180deg, #8c1d21 0%, #5c1013 100%)',
              color: 'white',
              fontWeight: 800,
              fontSize: '15px',
              letterSpacing: '0.05em',
              textAlign: 'center',
              textTransform: 'uppercase',
              textDecoration: 'none',
              boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
            }}
          >
            {t.notifyButton}
          </Link>

          <Link
            href="/shop"
            className="inline-block w-full px-5 py-3.5 rounded border-2 border-edge bg-panel text-body font-semibold text-sm tracking-wide text-center uppercase hover:border-strong transition-colors"
          >
            {t.viewStore} <span className="arrow">→</span>
          </Link>
        </div>

      </div>
      
      {/* Footer with brand logo */}
      {/* Footer with brand logo */}
<footer className="mt-10 flex flex-col items-center gap-2">
  <Link
    href="https://thompsonsoftware.tech"
    target="_blank"
    rel="noopener noreferrer"
    className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity"
  >
    <Image
      src="https://images.thompsonsoftware.tech/logo.png"
      alt="Thompson Software"
      width={80}
      height={40}
      className="object-contain opacity-70"
    />
    <p className="text-xs text-soft italic">
      {t.productOf} thompsonsoftware.tech
    </p>
  </Link>
  <p className="text-xs text-soft mt-1">
    &copy; {new Date().getFullYear()} PoloForge.com. {t.allRights}
  </p>
</footer>
    </main>
  );
}