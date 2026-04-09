import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/351123456789" // Placeholder Portuguese number
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[9999] w-16 h-16 bg-[#06DB9A] text-[#004AAD] rounded-full shadow-2xl flex items-center justify-center animate-whatsapp-blink transition-transform hover:scale-110 active:scale-95 group"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-8 h-8 group-hover:rotate-12 transition-transform" />
      <span className="absolute -top-12 right-0 bg-white text-[#004AAD] text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all pointer-events-none whitespace-nowrap">
        Chat with us
        <div className="absolute -bottom-1 right-6 w-2 h-2 bg-white rotate-45" />
      </span>
    </a>
  );
};

export default WhatsAppButton;
