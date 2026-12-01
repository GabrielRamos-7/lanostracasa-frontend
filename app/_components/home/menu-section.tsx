import Image from "next/image";
import Link from "next/link";
import FleurDeLis from "../fleur-de-lis";

/*
 * "Nosso Cardápio": three staggered cards that rise at different speeds, a giant marquee word and a
 * darkened photo drifting behind (effects/parallax.ts, effects/marquee.ts). On tablets and phones the
 * cards become a sideways strip.
 */
const CARDS = [
  {
    href: "/menu?categoria=a-la-carte",
    title: "Pratos",
    text: "Massas frescas, risotos e carnes preparados no fogo baixo da nossa cozinha.",
    img: "/home/menu-pratos.jpg",
    alt: "Risoto de camarão com salsinha e parmesão",
    position: "40% 50%",
    offset: 0,
    translateY: -20,
  },
  {
    href: "/menu?categoria=vinhos-drinks",
    title: "Vinhos e Drinks",
    text: "Rótulos italianos escolhidos para cada prato, e drinks clássicos da casa.",
    img: "/home/menu-vinhos.jpg",
    alt: "Vinho tinto sendo servido em uma taça",
    position: "30% 50%",
    offset: 19,
    translateY: -40,
  },
  {
    href: "/menu?categoria=a-la-carte#dolci",
    title: "Sobremesas",
    text: "Tiramisù, panna cotta e cannoli: os doces que encerram a refeição à italiana.",
    img: "/home/menu-sobremesas.jpg",
    alt: "Fatia de tiramisù com cacau",
    position: "50% 55%",
    offset: 38,
    translateY: -60,
  },
];

export default function MenuSection() {
  return (
    <section id="cardapio" className="lnc-hs">
      <div className="lnc-hs-bg" aria-hidden="true">
        <div className="lnc-hs-bg-img" data-lnc-parallax data-translate-y="60">
          <Image
            src="/home/menu-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            style={{ objectPosition: "8% 50%" }}
          />
        </div>
      </div>

      <div className="lnc-hs-inner">
        <h2 className="lnc-hs-title" data-lnc-reveal>
          <span className="lnc-line">Nosso</span>
          <span className="lnc-line">Cardápio</span>
        </h2>

        <div className="lnc-hs-scroll">
          <ul className="lnc-hs-list">
            {CARDS.map((card) => (
              <li
                key={card.href}
                className="lnc-hs-item"
                style={{ "--offset": card.offset } as React.CSSProperties}
                data-lnc-parallax
                data-translate-y={card.translateY}
              >
                <Link className="lnc-card" href={card.href}>
                  <span className="lnc-card-header">
                    <span className="lnc-card-title">{card.title}</span>
                    <span className="lnc-card-icon">
                      <FleurDeLis />
                    </span>
                    <span className="lnc-card-text">{card.text}</span>
                  </span>
                  <span className="lnc-card-img">
                    <Image
                      src={card.img}
                      alt={card.alt}
                      fill
                      sizes="(min-width: 1025px) 21vw, (min-width: 768px) 52vw, 74vw"
                      style={{ objectPosition: card.position }}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="lnc-marquee-wrapper" aria-hidden="true">
        <div className="lnc-marquee-trigger">
          <div className="lnc-marquee" data-marquee-speed="1">
            <span className="lnc-marquee-item">Cardápio</span>
          </div>
        </div>
      </div>
    </section>
  );
}
