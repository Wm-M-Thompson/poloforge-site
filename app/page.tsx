import { redirect } from 'next/navigation';

// The store is open, so the front door leads straight to the catalog.
export default function Home() {
  redirect('/shop');
}
