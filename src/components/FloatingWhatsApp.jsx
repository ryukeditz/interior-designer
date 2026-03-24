import { contactContent } from '../content';

export default function FloatingWhatsApp() {
  return (
    <a className="floating-whatsapp" href={contactContent.whatsapp} target="_blank" rel="noreferrer" data-cursor="link">
      WhatsApp
    </a>
  );
}
