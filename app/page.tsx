import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import ContactSection from "./_components/contact-section";
import FleurDeLis from "./_components/fleur-de-lis";
import SiteFooter from "./_components/site-footer";
import TopNav from "./_components/top-nav";

const PILARES = [
  {
    title: "MASSA FRESCA",
    body: "Aberta à mão todas as manhãs, antes de o salão abrir.",
  },
  {
    title: "FOGO BAIXO",
    body: "Molhos que cozinham lentamente. Nunca com pressa.",
  },
  {
    title: "RECEITAS DE FAMÍLIA",
    body: "Pratos que atravessaram gerações até a nossa cozinha.",
  },
];

const MENU_CARDS = [
  {
    href: "/menu",
    src: "/home-menu-bw1.jpg",
    alt: "Prato de espaguete ao pesto servido em prato branco",
    title: "Pratos",
    description: "Veja nossos pratos",
    position: "object-center",
  },
  {
    href: "/menu?categoria=vinhos-drinks",
    src: "/home-menu-bw2.jpg",
    alt: "Vinho tinto sendo servido em uma taça",
    title: "Vinhos e Drinks",
    description: "Veja nossas bebidas",
    position: "object-left",
  },
];

export default function Home() {
  return (
    <>
      <TopNav />
      {/* mt clears the nav at rest: 2.5rem dotted-line bar + 5rem main row */}
      <main className="mx-2 mt-30 mb-8 bg-marfim md:mx-3 md:mb-12">
        <header className="relative flex h-[70vh] min-h-125 items-center [clip-path:inset(0)] md:h-[85vh]">
          <div className="fixed inset-0">
            <Image
              src="/banner-home.jpg"
              alt="Tagliatelle ao molho de tomate em uma frigideira rústica"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            
          </div>
          <div className="relative px-6 md:px-16 lg:px-24">
            <h1 className="font-script text-[clamp(3.5rem,13vw,13rem)] leading-[0.95] text-marfim drop-shadow-lg">
              La Casa
              <br />
              Nostra
            </h1>
            <Link
              href="/reservas"
              className="btn-frame mt-10 inline-block px-8 py-4 font-nav text-sm font-semibold tracking-[0.2em] text-marfim drop-shadow [--btn-fill:var(--color-marfim)] [--btn-ink:var(--color-verde)] focus-visible:outline-none"
            >
              RESERVAR UMA MESA
            </Link>
          </div>
        </header>

        {/* Craft and time live here; sourcing belongs to the section below */}
        <section className="bg-verde px-6 py-10 text-marfim md:py-14">
          <div className="text-center">
            <h2 className="font-script text-4xl md:text-5xl">Tradição</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-balance text-marfim/85">
              Cozinha italiana sem pressa e sem atalhos, do jeito que se faz em
              casa há gerações.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center gap-6 md:mt-10 md:flex-row md:items-start md:justify-center md:gap-0">
            {PILARES.map((pilar, index) => (
              <Fragment key={pilar.title}>
                {index > 0 && (
                  <FleurDeLis className="h-4 w-4 shrink-0 text-marfim/40 md:mx-8 md:mt-0.5 lg:mx-12" />
                )}
                <div className="max-w-3xs text-center">
                  <h3 className="font-nav text-xs font-semibold tracking-[0.2em]">
                    {pilar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-marfim/70">
                    {pilar.body}
                  </p>
                </div>
              </Fragment>
            ))}
          </div>
        </section>

        <section className="grid gap-8 px-6 py-20 md:grid-cols-2 md:gap-0 md:px-12 md:py-28">
          {MENU_CARDS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative mx-auto block aspect-8/9 w-full max-w-160 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde"
            >
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(min-width: 768px) min(50vw, 40rem), 100vw"
                className={`${card.position} object-cover grayscale transition-[filter,transform] duration-1000 group-hover:grayscale-0 group-focus-visible:grayscale-0`}
              />
              {/* Scrim keeps the caption legible once the photo regains colour */}
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-black/65 to-transparent" />
              <span className="relative block px-6 pt-12 text-center text-marfim">
                <span className="block font-script text-5xl drop-shadow md:text-6xl">
                  {card.title}
                </span>
                <span className="mt-4 block font-nav text-xs font-semibold uppercase tracking-[0.25em] text-marfim/85">
                  {card.description}
                </span>
                <span className="btn-frame mt-8 inline-block px-8 py-3.5 font-nav text-sm font-semibold tracking-[0.2em] transition-colors group-hover:text-marfim/70">
                  VER CARDÁPIO
                </span>
              </span>
            </Link>
          ))}
        </section>

        <ContactSection />

        <section className="grid items-center gap-10 px-6 py-20 md:grid-cols-2 md:gap-0 md:px-0 md:py-32">
          <div className="md:px-12 lg:px-20">
            <p className="font-nav text-xs font-semibold tracking-[0.25em] text-verde/60">
              NOSSOS INGREDIENTES
            </p>
            <h2 className="mt-4 font-script text-5xl leading-tight md:text-6xl lg:text-7xl">
              Do produtor à mesa
            </h2>
            <div className="mt-8 max-w-prose space-y-4 leading-relaxed">
              <p>
                Trabalhamos com poucos fornecedores e conhecemos cada um pelo
                nome. O azeite vem de olivais da Toscana, o tomate San Marzano
                da Campânia, a farinha é moída em Nápoles e o parmigiano
                descansa trinta meses antes de chegar até aqui.
              </p>
              <p>
                O que não vem da Itália vem de perto: hortaliças colhidas por
                produtores da região e entregues na mesma manhã. A regra é
                simples — se não passaria na mesa de uma nonna, não entra na
                nossa cozinha.
              </p>
            </div>
          </div>
          <div className="relative h-80 md:h-150 md:[clip-path:polygon(0%_100%,20%_0%,100%_0%,100%_100%)]">
            <Image
              src="/OliveOil-ea74e49fad5640da8c3f330d5ee132ef.jpg"
              alt="Azeite de oliva sendo despejado em uma tigela de vidro"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
