import { FaWhatsapp } from "react-icons/fa6";

export default function WhatsAppButton() {
  return (
    <a href="https://wa.me/+923141222355" className="fixed bottom-5 right-5 rounded-full bg-green-500 px-4 py-3 font-semibold text-white" target="#blank">
      <FaWhatsapp aria-hidden="true" className="size-5" />
    </a>
  );
}
