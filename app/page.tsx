import Image from "next/image";
import Link from "next/link";
import ContactSection from "./_components/contact-section";
import SiteFooter from "./_components/site-footer";
import TopNav from "./_components/top-nav";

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
    href: "/menu#drinks",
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
      <main className="mx-2 mt-20 mb-8 bg-marfim md:mx-3 md:mb-12">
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
              className="btn-frame mt-10 inline-block px-8 py-4 font-nav text-sm font-semibold tracking-[0.2em] text-marfim drop-shadow transition-colors hover:text-marfim/65 focus-visible:text-marfim/65 focus-visible:outline-none"
            >
              RESERVAR UMA MESA
            </Link>
          </div>
        </header>

        <section className="bg-verde px-6 py-16 text-center text-marfim md:py-24">
          <h2 className="font-script text-6xl md:text-8xl">Tradição</h2>
          <p className="mx-auto mt-6 max-w-md leading-relaxed">
            Utilizamos ingredientes de qualidade para manter a rica história,
            tradição e a autenticidade da culinária italiana.
          </p>
        </section>

        <section className="grid items-center gap-10 px-6 py-20 md:grid-cols-2 md:gap-0 md:px-0 md:py-32">
          <h2 className="px-0 text-center font-script text-5xl leading-relaxed md:px-12 md:text-7xl lg:px-20">
            Utilizamos ingredientes de qualidade
          </h2>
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
        <ContactSection />
        <section className="grid gap-8 px-6 pb-20 md:grid-cols-2 md:gap-12 md:px-12 md:pb-32 ">
         
          {MENU_CARDS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative mx-auto block aspect-8/9 w-full max-w-200 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde"
            >
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(min-width: 768px) min(50vw, 50rem), 100vw"
                className={`${card.position} object-cover grayscale transition-[filter,transform] duration-1000 group-hover:grayscale-0 group-focus-visible:grayscale-0`}
              />
              <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-black/60 to-transparent" />
              <span className="relative block pt-14 text-center text-marfim">
                <span className="block font-script text-5xl md:text-6xl">
                  {card.title}
                </span>
                <span className="mt-3 block text-sm">{card.description}</span>
                <span className="mt-4 inline-block border-b border-marfim/70 pb-1 text-lg">
                  Ver Cardápio
                </span>
              </span>
            </Link>
          ))}
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
