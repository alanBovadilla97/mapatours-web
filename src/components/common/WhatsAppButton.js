import { WHATSAPP_ICON } from "@/components/icons";
import { withBasePath } from "@/lib/basePath";
import { WHATSAPP } from "./contact";

const WhatsAppButton = ({ className = "" }) => (
  <a
    href={WHATSAPP.href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={WHATSAPP.label}
    className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[#25D366] bg-black/10 transition-opacity outline-none hover:opacity-90 focus-visible:opacity-90 ${className}`}
  >
    <img
      src={withBasePath(WHATSAPP_ICON)}
      alt=""
      aria-hidden
      className="size-5"
    />
  </a>
);

export default WhatsAppButton;