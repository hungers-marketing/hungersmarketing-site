'use client';

const RAW_WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || '';
const CLEAN_WHATSAPP_NUMBER = RAW_WHATSAPP_NUMBER.replace(/[^0-9]/g, '');

const DEFAULT_MESSAGE =
  "Hi Hungers Marketing, I'm interested in growing my ecommerce brand and would like to chat.";

export default function WhatsAppButton() {
  if (!CLEAN_WHATSAPP_NUMBER) {
    return null;
  }

  const href = `https://wa.me/${CLEAN_WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-[999] flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-opacity duration-200 hover:opacity-90 sm:bottom-6 sm:right-6"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.739-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.45 5.466 0 9.911-4.437 9.914-9.899.002-2.646-1.02-5.133-2.88-6.995C16.425 1.848 13.945.827 11.3.827c-5.465 0-9.91 4.436-9.913 9.899-.001 1.95.512 3.85 1.487 5.545l-.97 3.542 3.633-.953zM18.06 14.93c-.347-.174-2.054-1.014-2.37-1.13-.317-.116-.549-.174-.78.174-.23.348-.895 1.13-1.096 1.362-.202.232-.404.26-.75.087-.348-.174-1.47-.542-2.8-1.728-1.034-.922-1.733-2.062-1.936-2.41-.202-.348-.022-.536.152-.709.157-.156.347-.406.52-.609.174-.203.232-.348.348-.58.116-.232.058-.435-.029-.609-.087-.174-.78-1.88-1.069-2.576-.282-.676-.567-.585-.78-.596-.201-.01-.433-.01-.664-.01-.231 0-.607.087-.924.435-.318.348-1.215 1.189-1.215 2.898 0 1.71 1.243 3.362 1.417 3.594.173.232 2.447 3.738 5.927 5.239.828.357 1.474.57 1.979.73.832.264 1.589.227 2.188.138.667-.1 2.054-.84 2.343-1.652.29-.812.29-1.507.203-1.652-.087-.145-.318-.232-.665-.406z" />
      </svg>
    </a>
  );
}
