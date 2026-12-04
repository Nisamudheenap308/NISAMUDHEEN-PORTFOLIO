import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About, Experience, Technology, Industries, Expertise, Objective, Contact, Footer } from "@/components/Sections";
import { site, cvAvailable } from "@/lib/content";

export default function Page() {
  // The CV button only appears if the PDF exists in /public.
  const cvHref = cvAvailable() ? `/${site.cvFile}` : null;

  return (
    <>
      <Navbar cvHref={cvHref} />
      <main>
        <Hero cvHref={cvHref} />
        <About />
        <Experience />
        <Technology />
        <Industries />
        <Expertise />
        <Objective />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
