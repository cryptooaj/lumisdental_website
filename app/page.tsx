import { Brand } from '@/components/Brand';
import { ContactList } from '@/components/ContactList';
import { Footer } from '@/components/Footer';
import { PriceList } from '@/components/PriceList';

export default function Home() {
  return (
    <main className="page">
      <div className="petal-corner petal-top" aria-hidden="true" />
      <div className="petal-corner petal-bottom" aria-hidden="true" />
      <section className="content">
        <Brand />
        <div className="heading"><span /><h1>PRICE LIST</h1><span /></div>
        <PriceList />
        <ContactList />
        <Footer />
      </section>
    </main>
  );
}