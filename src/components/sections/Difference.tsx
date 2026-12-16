import { revealDelay } from "@/lib/style";

export function Difference() {
  return (
    <section aria-labelledby="diferencia-title" className="relative overflow-hidden bg-ink py-24 text-cream lg:py-40">
      <div className="container-cala">
        <p className="label flex items-center gap-3 text-mute-dark">
          Diferencia
        </p>

        <h2 id="diferencia-title" className="mt-10 lg:mt-16">
          <span
            data-reveal
            className="display block text-[clamp(2.6rem,10.5vw,7.5rem)] text-cream/45 lg:text-[clamp(2.5rem,7.4vw,7.5rem)]"
          >
            No necesitas <span className="strike text-cream/70">más</span> marketing.
          </span>
          <span
            data-reveal
            style={revealDelay(250)}
            className="display mt-4 block text-[clamp(2.6rem,10.5vw,7.5rem)] lg:mt-6 lg:text-[clamp(2.5rem,7.4vw,7.5rem)]"
          >
            Necesitas el que merece la pena.
          </span>
        </h2>

        <div className="mt-16 grid lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 lg:col-start-7">
            <span aria-hidden="true" className="mb-6 block h-px w-16 bg-agua" />
            <p className="text-xl leading-relaxed text-cream/85 sm:text-2xl">
              Antes de proponerte nada, miramos qué tienes y qué te está funcionando. Si algo no
              merece la pena, te lo decimos, aunque suponga menos trabajo para nosotros.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
