import { useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";

export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.royaljuegos.app";

// La app esta solo en Google Play: el aviso sale en celulares y tablets Android, no en iPhone ni en PC.
// Los robots de Google tambien dicen "Android": a ellos no se les muestra (taparia la pagina en el buscador).
const isAndroid = () => {
  const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
  return /android/i.test(ua) && !/bot|crawler|spider|lighthouse|google-inspectiontool/i.test(ua);
};

// Rutas donde no se muestra: el panel de administracion y las vueltas de los pagos.
const SKIP = /^\/(admin|mercadopago|eliminar-cuenta|privacidad|terminos-y-condiciones)/;

const DISMISS_KEY = "appGateDismissed";

/**
 * Pantalla completa para quien entra desde un Android: para jugar en RoyalJuegos tiene que descargar la
 * app de la Play Store. Abajo queda un link chico "seguir en la web" que solo vale por esta visita (al
 * volver a abrir la pagina sale de nuevo).
 */
export default function AppDownloadGate() {
  const location = useLocation();
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (dismissed || !isAndroid() || SKIP.test(location.pathname)) return null;

  const dismiss = () => {
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* sin storage: se cierra igual por esta vez */
    }
    setDismissed(true);
  };

  return createPortal(
    <div className="fixed inset-0 z-[100000] flex items-center justify-center p-5 bg-[#07061a]/95 backdrop-blur-md overflow-y-auto">
      <div
        className="relative w-full max-w-sm rounded-2xl border border-[#e6b84c]/60 p-7 text-center space-y-5"
        style={{
          background: "radial-gradient(120% 80% at 50% 0%, #3b1d7a 0%, #160f3a 55%, #0b0a22 100%)",
          boxShadow: "0 0 40px rgba(230,184,76,0.25)",
        }}
      >
        <span className="material-symbols-outlined text-[#ffe08f]" style={{ fontSize: 64 }}>
          smartphone
        </span>
        <h2 className="text-2xl font-black text-white leading-tight uppercase">
          Descargá nuestra app
        </h2>
        <p className="text-[#d6d0e8] text-base leading-relaxed">
          Para jugar en <strong className="text-[#ffe08f]">RoyalJuegos</strong> desde el celular tenés que descargar
          la app gratis de la Play Store. ¡Todos tus juegos favoritos en tu teléfono!
        </p>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-4 rounded-xl font-black uppercase tracking-wide text-[#1a1206] no-underline active:scale-95 transition-transform"
          style={{ background: "linear-gradient(180deg,#fff0a8,#f7cd4f 45%,#e2a21c)", border: "1px solid #fff1b0" }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#1a1206" d="M3.6 1.8c-.3.3-.5.8-.5 1.4v17.6c0 .6.2 1.1.5 1.4l.1.1 9.9-9.9v-.2L3.7 1.7l-.1.1zm13.3 13.3-3.3-3.3v-.2l3.3-3.3.1.1 3.9 2.2c1.1.6 1.1 1.7 0 2.3l-3.9 2.2h-.1zm-.1.1L13.4 12 3.6 21.8c.4.4 1 .4 1.7.1l11.5-6.7M16.8 8.8 5.3 2.1c-.7-.4-1.3-.3-1.7.1l9.8 9.8 3.4-3.2z" />
          </svg>
          Descargar en Play Store
        </a>
        <button
          type="button"
          onClick={dismiss}
          className="bg-transparent border-0 text-[#8f8aa8] text-xs underline cursor-pointer"
        >
          Seguir en la web
        </button>
      </div>
    </div>,
    document.body,
  );
}
