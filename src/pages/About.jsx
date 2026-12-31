import AboutHero from "../components/About Page/AboutHero.jsx";
import AboutIntro from "../components/Home Page/AboutIntro.jsx";
import Values from "../components/Home Page/Values.jsx";
import Commitments from "../components/About Page/Commitments.jsx"
import FAQ from "../components/FAQ.jsx"
import ContactSection from "../components/Header and Footer/ContactSection.jsx";

export default function About() {
  return (
    <main className="">
      <AboutHero/>
      <AboutIntro />
      <Commitments/>
      <Values />
      <FAQ/>
      <ContactSection/>
    </main>
  );
}
