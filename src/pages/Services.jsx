import Approach from "../components/Home Page/Approach.jsx";
import WhyChooseUs from "../components/Home Page/WhyChooseUs.jsx";
import Service from "../components/Services Page/Services.jsx"
import ServicesHero from "../components/Services Page/ServicesHero.jsx";

export default function Services() {
  return (
    <main className="">
      <ServicesHero/>
      <Service/>
      <Approach />
      <WhyChooseUs />
    </main>
  );
}
