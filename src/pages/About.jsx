import AboutHero from "../components/About Page/AboutHero.jsx";
import AboutIntro from "../components/About Page/AboutIntro.jsx";
import Values from "../components/Home Page/Values.jsx";
import Commitments from "../components/About Page/Commitments.jsx"
import FAQ from "../components/FAQ.jsx"
import ContactSection from "../components/Header and Footer/ContactSection.jsx";
import Mission from "../components/About Page/Mission.jsx"
import WhyChooseUs from "../components/About Page/WhyChooseUs.jsx";
export default function About() {
  return (
    <main className="">
      <AboutHero/>
      <AboutIntro />
      <Mission/>
      <WhyChooseUs/>
      <Commitments/>
      <Values />
      <FAQ/>
      <ContactSection/>
    </main>
  );
}
