import Hero from "../components/Home Page/Hero.jsx";
import Stats from "../components/Home Page/Stats.jsx";
import AboutIntro from "../components/Home Page/AboutIntro.jsx";
import Approach from "../components/Home Page/Approach.jsx";

import WhyChooseUs from "../components/Home Page/WhyChooseUs.jsx";
import Values from "../components/Home Page/Values.jsx";
import ContactSection from "../components/Header and Footer/ContactSection.jsx";
import Teamwork from "../components/Home Page/Teamwork.jsx";

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <AboutIntro />
      <Approach />
      <WhyChooseUs />
      <Teamwork/>
      <Values />
      <ContactSection />
    </main>
  );
}
