"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { statusDaLoja, type Status } from "@/lib/horario";
import { cx } from "@/lib/format";

/**
 * Selo "Aberto agora" / "Fechado · abre quinta às 18h", no fuso de São Paulo.
 * Calculado no navegador (a página é estática) e atualizado a cada minuto.
 */
export function StatusLoja({ className }: { className?: string }) {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const atualizar = () => setStatus(statusDaLoja(site.expediente));
    atualizar();
    const id = setInterval(atualizar, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className={cx(
        "inline-flex min-h-8 items-center gap-2 rounded-full border border-osso/12 bg-noite/60 px-3.5 text-[13px] font-medium text-osso-suave backdrop-blur-sm transition-opacity duration-500",
        status ? "opacity-100" : "opacity-0",
        className,
      )}
      aria-live="polite"
    >
      <span
        aria-hidden="true"
        className={cx(
          "relative size-2 rounded-full",
          status?.aberto
            ? "bg-[#7cd36a] after:absolute after:inset-0 after:animate-ping after:rounded-full after:bg-[#7cd36a]"
            : "bg-brasa",
        )}
      />
      {status?.texto ?? `${site.horario.dias} · ${site.horario.horas}`}
    </span>
  );
}
