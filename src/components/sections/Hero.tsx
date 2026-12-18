import Link from "next/link";
import { cta } from "@/data/site";
import { formatPrice, services } from "@/data/services";
import { launch, launchLeft, launchOpen } from "@/data/launch";
import { vars } from "@/lib/style";
import { ButtonLink } from "@/components/ui/Button";
import { HeroPlate } from "@/components/graphics/HeroPlate";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-cala pb-12 pt-8 lg:pb-16 lg:pt-12">
        {/* Línea de metadatos */}
        <div className="label hero-rise flex items-center justify-between gap-4 border-b border-line pb-4 text-mute">
          <span>Agencia de marketing en Nerja</span>
          <span>Marketing con cabeza</span>
        </div>

        <h1
          id="hero-title"
          className="display mt-10 text-[clamp(3.4rem,16.5vw,6rem)] sm:text-[clamp(4rem,11vw,7rem)] lg:mt-14 lg:text-[clamp(5rem,7.6vw,9.5rem)]"
        >
          <span className="hero-slide block" style={vars({ "--d": 80 })}>
            Más <span className="accent text-agua-deep">clientes</span>
          </span>
          <span className="hero-slide block lg:pl-[8.3%]" style={vars({ "--d": 200 })}>
            para tu <br className="lg:hidden" />
            negocio.
          </span>
        </h1>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="hero-slide" style={vars({ "--d": 360 })}>
              <p className="max-w-md text-lg leading-relaxed text-ink/80 sm:text-xl">
                Estrategia, redes, publicidad y web para negocios de Nerja, la Axarquía y Málaga. Con un
                plan escrito y precios claros desde el primer día. Hablas con quien hace el trabajo.
              </p>
              {launchOpen("studio") && (
                <Link
                  href="#oferta-lanzamiento"
                  className="mt-6 inline-flex items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-4 text-[0.95rem] text-cream transition-colors hover:bg-agua-ink"
                >
                  <span className="whitespace-nowrap rounded-full bg-agua px-2.5 py-0.5 font-medium text-ink">−90 %</span>
                  <span>
                    Lanzamiento: quedan {launchLeft("studio")} de {launch.studio.spots} plazas
                  </span>
                </Link>
              )}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href={cta.quote.href}>{cta.quote.label}</ButtonLink>
                <ButtonLink href="/servicios#paquetes" variant="secondary">
                  Ver servicios y precios
                </ButtonLink>
              </div>
            </div>

            {/* Índice de servicios */}
            <nav aria-label="Servicios" className="hero-rise hidden lg:block" style={vars({ "--d": 520 })}>
              <ul className="max-w-md border-t border-line">
                {services.map((s) => (
                  <li key={s.slug} className="border-b border-line">
                    <Link
                      href={`/servicios#${s.slug}`}
                      className="group/svc flex items-baseline justify-between gap-3 py-2.5 text-[0.95rem] transition-colors hover:text-agua-ink"
                    >
                      {s.name}
                      <span className="tabular whitespace-nowrap text-[0.85rem] text-mute group-hover/svc:text-agua-ink">
                        {formatPrice(s.price).replace("Desde", "desde")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <HeroPlate className="hero-rise lg:col-span-6 lg:col-start-7" />
        </div>
      </div>
    </section>
  );
}
