import ContactSection from "../components/Header and Footer/ContactSection.jsx";
import ContactUs from "../components/Contact Us/Contact.jsx"
import ContactHero from "../components/Contact Us/ContactHero.jsx"

export default function Contact() {
  return (
    <main className="pt-20 lg:pt-24">
      <ContactHero/>
      <ContactUs/>
      <ContactSection/>
    </main>
  );
}
