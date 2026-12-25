import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { CodingActivity } from "@/components/CodingActivity";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Skills } from "@/components/Skills";
import { getCodingActivity } from "@/lib/coding";

export const revalidate = 43200;

export default async function HomePage() {
  const codingActivity = await getCodingActivity();

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CodingActivity data={codingActivity} />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
