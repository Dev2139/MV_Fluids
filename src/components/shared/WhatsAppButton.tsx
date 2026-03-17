import { MessageSquare } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="https://wa.me/917874032700"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-primary-foreground p-4 rounded-full shadow-lg hover:scale-110 transition-transform duration-150 active:scale-95"
    aria-label="Chat on WhatsApp"
  >
    <MessageSquare size={24} fill="currentColor" />
  </a>
);

export default WhatsAppButton;
