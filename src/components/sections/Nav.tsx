import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

const links = [
  { href: "#casa", label: "O da casa" },
  { href: "#burgers", label: "Burgers" },
  { href: "#cardapio", label: "Acompanhamentos" },
  { href: "#visite", label: "Visite" },
  { href: site.clubeUrl, label: "Jogos" },
];

export function Nav() {
  return (
    <nav
      aria-label="Principal"
      className="sticky top-0 z-20 border-b border-osso/8 bg-noite/85 pt-[env(safe-area-inset-top)] backdrop-blur-md"
    >
      <div className="wrap flex h-[68px] items-center gap-6">
        <a
          href="#topo"
          aria-label="Müller Burger, início"
          className="rounded border-2 border-latao px-2.5 pt-[3px] pb-px font-marca text-[22px] leading-[1.2] tracking-[0.02em] no-underline"
        >
          MÜLLER
        </a>
        <ul className="ml-auto hidden list-none gap-[26px] p-0 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="py-2.5 text-sm font-semibold font-stretch-85% tracking-[0.12em] text-osso-suave uppercase no-underline hover:text-osso"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          <Button href={site.clubeUrl} variante="linha" tamanho="sm" className="lg:hidden">
            Jogos
          </Button>
          <Button href={site.pedidoUrl} externo tamanho="sm">
            Pedir
          </Button>
        </div>
      </div>
    </nav>
  );
}
