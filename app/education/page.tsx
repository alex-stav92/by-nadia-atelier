import type { Metadata } from 'next';
import Header from '@/components/education/layout/Header';
import Footer from '@/components/education/layout/Footer';
import Hero from '@/components/education/education/Hero';
import About from '@/components/education/education/About';
import Directions from '@/components/education/education/Directions';
import Skills from '@/components/education/education/Skills';
import AtelierAdvantages from '@/components/education/education/AtelierAdvantages';
import Teacher from '@/components/education/education/Teacher';
import Process from '@/components/education/education/Process';
import Gallery from '@/components/education/education/Gallery';
import FinalCta from '@/components/education/education/FinalCta';

export const metadata: Metadata = {
  title: 'ByNadia Education — обучение шитью в Ставрополе',
  description:
    'Обучение швейному мастерству в ByNadia: шитьё с нуля, повышение мастерства и индивидуальные занятия в действующем ателье в Ставрополе.',
  openGraph: {
    title: 'ByNadia Education — обучение шитью',
    description:
      'Осваивайте профессию и создавайте вещи своими руками под руководством опытных мастеров.',
    locale: 'ru_RU',
    type: 'website',
  },
};

export default function EducationPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Directions />
        <Skills />
        <AtelierAdvantages />
        <Teacher />
        <Process />
        <Gallery />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
