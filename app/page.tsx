import { Suspense } from "react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Gallery } from "@/components/Gallery";
import { AboutMe } from "@/components/AboutMe";
import { CoursesList } from "@/components/CoursesList";
import { HowItWorks } from "@/components/HowItWorks";
import { ContactNewsletter } from "@/components/ContactNewsletter";
import { Footer } from "@/components/Footer";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { getKurzy } from "@/lib/kurzy";

export default async function Home() {
  const kurzy = await getKurzy();

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Gallery />
        <AboutMe />
        <Suspense>
          <CoursesList kurzy={kurzy} />
        </Suspense>
        <HowItWorks />
        <ContactNewsletter />
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  );
}
