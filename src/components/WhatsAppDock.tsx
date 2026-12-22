import { whatsappHref } from "./Order";

/** Floating chat button. Shown only once a real number exists in content.ts. */
export function WhatsAppDock() {
  const href = whatsappHref("Hello Kofi Manji, I would like to order coffee.");
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ viewTransitionName: "whatsapp-dock" }}
      className="btn btn-dark fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40"
    >
      WhatsApp
    </a>
  );
}
