import Link from "next/link";
import { company, navItems } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-ink/10 bg-sand/35">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <section>
          <p className="font-display text-xl text-ink">{company.name}</p>
          <p className="mt-3 text-sm text-ink/70">{company.heroClaim}</p>
        </section>

        <section>
          <p className="text-sm font-semibold uppercase tracking-wider text-ink/70">Navigation</p>
          <ul className="mt-3 space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link className="text-sm text-ink/80 hover:text-ink" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="text-sm text-ink/80 hover:text-ink" href="/impressum">
                Impressum
              </Link>
            </li>
            <li>
              <Link className="text-sm text-ink/80 hover:text-ink" href="/datenschutz">
                Datenschutz
              </Link>
            </li>
          </ul>
        </section>

        <section>
          <p className="text-sm font-semibold uppercase tracking-wider text-ink/70">Kontakt</p>
          <address className="mt-3 not-italic text-sm text-ink/80">
            {company.address.street}
            <br />
            {company.address.zip} {company.address.city}
            <br />
            <a className="hover:text-ink" href={company.phoneHref}>
              {company.phoneDisplay}
            </a>
            <br />
            <a className="hover:text-ink" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </address>
        </section>
      </div>
      <div className="border-t border-ink/10 py-4 text-center text-xs text-ink/55">
        © {new Date().getFullYear()} {company.name}. Alle Rechte vorbehalten.
      </div>
    </footer>
  );
}
