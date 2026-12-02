"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { cx } from "@/lib/format";

/** Barra fixa no celular com Pedir e WhatsApp. Aparece depois do hero. */
export function BarraPedido() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > window.innerHeight * 0.8);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <div
      className={cx(
        "fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-[translate,opacity] duration-500 ease-expo lg:hidden",
        visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <div className="flex gap-2 rounded-full border border-osso/12 bg-noite/85 p-1.5 shadow-[0_20px_40px_-10px_rgb(0_0_0/0.8)] backdrop-blur-lg">
        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener"
          tabIndex={visivel ? 0 : -1}
          className="flex min-h-12 flex-1 items-center justify-center rounded-full text-[14px] font-semibold tracking-[0.06em] text-osso uppercase no-underline"
        >
          WhatsApp
        </a>
        <a
          href={site.pedidoUrl}
          target="_blank"
          rel="noopener"
          tabIndex={visivel ? 0 : -1}
          className="flex min-h-12 flex-[1.4] items-center justify-center rounded-full bg-brasa text-[14px] font-bold tracking-[0.06em] text-brasa-escura uppercase no-underline"
        >
          Pedir agora
        </a>
      </div>
    </div>
  );
}
