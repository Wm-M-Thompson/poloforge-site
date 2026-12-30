import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import AddToCart from '../../../../components/AddToCart';
import ItemGallery from '../../../../components/ItemGallery';
import { PictureProvider } from '../../../../components/PictureChoice';
import { sizeChoice } from '../../../../lib/sizes';
import Price from '../../../../components/Price';
import { ebayPhrase, shippingPhrase, stockPhrase } from '../../../../lib/i18n/ebay';
import { getDict } from '../../../../lib/i18n/server';
import { itemImageUrl } from '../../../../lib/images';
import { getItemById, getItemDetails, getCategoryById } from '../../../../lib/data';

// The eBay copy of these texts is run together ("...See detailsfor shippingLocated in: Kingston..."), so split it back apart.
function splitShipping(text: string | null | undefined): { cost: string; location: string } | null {
  if (!text) return null;
  const m = text.replace(/ /g, ' ').match(/^(.*?)\s*See details\s*for shipping\s*Located in:\s*(.*)$/i);
  return m ? { cost: m[1].trim(), location: m[2].trim() } : { cost: text.replace(/ /g, ' ').trim(), location: '' };
}
function splitCondition(text: string | null | undefined): { label: string; note: string } | null {
  if (!text) return null;
  const i = text.indexOf(':');
  return i > 0 ? { label: text.slice(0, i).trim(), note: text.slice(i + 1).trim() } : { label: text.trim(), note: '' };
}
// These keys are shown in their own boxes, so they are left out of the Item specifics table.
const OWN_BOX = new Set(['Shipping', 'Delivery', 'Returns', 'Payments', 'Condition']);

// The browser tab title, and the title and photo shown when a link is shared.
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const item = getItemById(id);
  if (!item) return {};
  const title = `${item.Title} | PoloForge`;
  const description = `${item.Title}. ${item.PriceText} at PoloForge.`;
  return {
    title,
    description,
    openGraph: { title, description, images: [item.FullImageUrl || item.ThumbnailUrl] },
  };
}

export default async function ItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = getItemById(id);
  if (!item) notFound();

  const t = await getDict();
  const details = getItemDetails(item.ListingId);
  const category = getCategoryById(item.CategoryId);

  const hasList = !!(details?.imageUrls && details.imageUrls.length > 1);
  const originals = details?.imageUrls && details.imageUrls.length > 0 ? details.imageUrls : [item.FullImageUrl || item.ThumbnailUrl];
  const images = hasList ? originals.map((u, i) => itemImageUrl(item.ListingId, i, u)) : originals;
  
  const condition = splitCondition(details?.condition);
  const shipping = splitShipping(details?.shippingText);
  const returns = details?.specifics?.Returns?.replace(/ /g, ' ').replace(/\s*See details.*$/i, '').trim();
  const specifics = Object.entries(details?.specifics ?? {}).filter(([k, v]) => !OWN_BOX.has(k) && v);

  return (
    <main className="min-h-screen bg-page text-strong px-4 md:px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm text-soft">
          <Link href="/shop" className="hover:text-strong">{t.shop}</Link>
          {category && (
            <>
              {' / '}
              <Link href={`/shop/${category.slug}`} className="hover:text-strong">{t.categories[category.slug] ?? category.label}</Link>
            </>
          )}
        </p>

        <PictureProvider>
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-8">
          <ItemGallery images={images} title={item.Title} />

          <div>
            <h1 className="text-xl md:text-2xl font-bold text-strong leading-snug" dir="auto">{item.Title}</h1>

            {condition && (
              <p className="mt-3 text-sm text-body">
                <span className="font-semibold text-strong">{t.condition}: </span>{ebayPhrase(condition.label, t)}
              </p>
            )}

            <div className="mt-4 border-t border-line pt-4">
              <p className="text-3xl font-extrabold text-strong"><Price text={item.PriceText} t={t} /></p>
              {details?.quantitySoldText && <p className="mt-1 text-sm text-soft">{stockPhrase(details.quantitySoldText, t)}</p>}
            </div>

            <AddToCart
              item={{ id: item.ListingId, title: item.Title, priceText: item.PriceText }}
              images={images}
              choice={sizeChoice(item.Title, details?.specifics?.Size)}
            />

            <div className="mt-6 rounded-xl border border-line bg-panel divide-y divide-line text-sm">
              {shipping && (
                <div className="flex gap-4 px-4 py-3"><span className="w-24 shrink-0 text-soft">{t.shipping}</span><span className="text-body"><bdi>{shippingPhrase(shipping.cost, t)}</bdi></span></div>
              )}
              {shipping?.location && (
                <div className="flex gap-4 px-4 py-3"><span className="w-24 shrink-0 text-soft">{t.locatedIn}</span><span className="text-body">{shipping.location}</span></div>
              )}
              {returns && (
                <div className="flex gap-4 px-4 py-3"><span className="w-24 shrink-0 text-soft">{t.returns}</span><span className="text-body">{ebayPhrase(returns, t)}</span></div>
              )}
              {condition?.note && (
                <div className="flex gap-4 px-4 py-3"><span className="w-24 shrink-0 text-soft">{t.condition}</span><span className="text-body">{condition.note}</span></div>
              )}
            </div>
          </div>
        </div>
        </PictureProvider>

        {specifics.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold text-strong">{t.specifics}</h2>
            {t.englishDetails && <p className="mt-1 text-sm text-soft">{t.englishDetails}</p>}
            <dl className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-x-8 rounded-xl border border-line bg-panel px-4 py-2">
              {specifics.map(([label, value]) => (
                <div key={label} className="flex gap-4 py-2 border-b border-line">
                  <dt className="w-1/3 shrink-0 text-sm text-soft">{label}</dt>
                  <dd className="text-sm text-body">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

      <a href={item.ItemUrl} target="_blank" rel="noopener noreferrer" className="mt-10 flex items-center justify-center gap-3 rounded-xl bg-amber-400 px-4 py-4 text-center text-lg md:text-xl font-extrabold text-gray-900 hover:bg-amber-300">
        <span aria-hidden="true" className="arrow">&rarr;</span>
        {t.buyOnEbay}
        <span aria-hidden="true" className="arrow">&larr;</span>
      </a>
      </div>
    </main>
  );
}
