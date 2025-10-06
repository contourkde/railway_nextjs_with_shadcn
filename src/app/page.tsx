import { Header } from '@/features/home/components/Header';
import { Hero } from '@/features/home/components/Hero';
import { Features } from '@/features/home/components/Features';
import { Demo } from '@/features/home/components/Demo';
import { QuickStart } from '@/features/home/components/QuickStart';

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Hero />
        <section id="features">
          <Features />
        </section>
        <section id="demo">
          <Demo />
        </section>
        <section id="quickstart">
          <QuickStart />
        </section>
      </main>
    </>
  );
}
