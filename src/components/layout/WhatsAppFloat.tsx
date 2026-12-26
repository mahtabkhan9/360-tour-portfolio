import { whatsappLink } from "@/content/site";

/** Floating WhatsApp chat button, bottom right on every page. Sits under the mobile menu (z-40 vs the header's z-50). */
export function WhatsAppFloat() {
  const href = whatsappLink("Hello, I'd like a 360° tour for my place.");
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="group fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex h-14 items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_28px_-8px_rgb(27_28_30/0.45)] ring-1 ring-black/5 transition-[transform,box-shadow] duration-200 ease-calm hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgb(27_28_30/0.5)] focus-visible:outline-offset-4 sm:right-6 sm:bottom-6 print:hidden"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center">
        <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      </span>
      {/* Desktop: the label slides out on hover or keyboard focus. */}
      <span className="hidden max-w-0 overflow-hidden text-[15px] font-semibold whitespace-nowrap transition-[max-width,padding] duration-300 ease-calm group-hover:max-w-[12rem] group-hover:pr-5 group-focus-visible:max-w-[12rem] group-focus-visible:pr-5 lg:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
