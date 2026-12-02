"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { cx } from "@/lib/format";

const links = [
  { href: "#casa", label: "O da casa" },
  { href: "#burgers", label: "Burgers" },
  { href: "#cardapio", label: "Acompanhamentos" },
  { href: "#visite", label: "Visite" },
  { href: site.clubeUrl, label: "Clube" },
];

/** Transparente sobre o hero; ganha fundo ao rolar e se esconde ao descer (volta ao subir). */
export function Nav() {
  const [solida, setSolida] = useState(false);
  const [escondida, setEscondida] = useState(false);

  useEffect(() => {
    let ultimo = window.scrollY;
    const aoRolar = () => {
      const y = window.scrollY;
      setSolida(y > 24);
      setEscondida(y > 600 && y > ultimo + 4 ? true : y < ultimo - 4 ? false : (v) => v);
      ultimo = y;
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <nav
      aria-label="Principal"
      className={cx(
        "fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,translate] duration-500 ease-saida",
        solida ? "border-b border-osso/8 bg-noite/80 backdrop-blur-lg" : "border-b border-transparent",
        escondida && "-translate-y-full",
      )}
    >
      <div className="wrap flex h-[72px] items-center gap-6">
        <a href="#topo" aria-label="Müller Burger, início" className="group flex items-baseline gap-3 no-underline">
          <span className="display text-[30px] leading-none font-black tracking-[0.02em]">Müller</span>
          <span className="hidden text-[11px] font-semibold tracking-[0.24em] text-latao uppercase sm:inline">
            Burger · {site.endereco.cidade}
          </span>
        </a>
        <ul className="ml-auto hidden list-none gap-7 p-0 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative py-2.5 text-[13px] font-medium tracking-[0.14em] text-osso-suave uppercase no-underline transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-brasa after:transition-transform after:duration-500 hover:text-osso hover:after:scale-x-100"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          <Button href={site.clubeUrl} variante="linha" tamanho="sm" className="lg:hidden">
            Clube
          </Button>
          <Button href={site.pedidoUrl} externo tamanho="sm">
            Pedir
          </Button>
        </div>
      </div>
    </nav>
  );
}
