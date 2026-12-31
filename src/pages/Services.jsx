import Approach from "../components/Home Page/Approach.jsx";
import WhyChooseUs from "../components/Home Page/WhyChooseUs.jsx";
import ServiceList from "../components/Services Page/ServicesList.jsx"
import ServicesHero from "../components/Services Page/ServicesHero.jsx";

export default function Services() {
  return (
    <main className="">
      <ServicesHero/>
      <ServiceList/>
      <Approach />
      <WhyChooseUs />
    </main>
  );
}
