import Image from "next/image";
import FrameButton from "../lnc/frame-button";

/*
 * Intro slider: a full-bleed photo cross-fades behind a small portrait card per slide.
 * The slider, its progress line and the scroll parallax are driven by effects/hero.ts.
 */
const SLIDES = [
  {
    bg: {
      src: "/home/hero-tagliatelle.jpg",
      alt: "Tagliatelle ao molho de tomate em uma frigideira rústica",
      position: "50% 50%",
    },
    card: {
      src: "/home/hero-carbonara.jpg",
      alt: "Espaguete à carbonara com pimenta e queijo",
    },
  },
  {
    bg: {
      src: "/home/hero-shrimp-risotto.jpg",
      alt: "Risoto de camarão com salsinha e parmesão em um prato fundo",
      position: "50% 45%",
    },
    card: {
      src: "/home/hero-pizza.avif",
      alt: "Pizzas artesanais vistas de cima",
    },
  },
  {
    bg: {
      src: "/home/hero-tiramisu.jpg",
      alt: "Fatia de tiramisù com cacau e um garfo",
      position: "50% 42%",
    },
    card: {
      src: "/home/hero-pasta-table.avif",
      alt: "Mesa com massas, pesto e pão de alho",
    },
  },
  {
    bg: {
      src: "/home/hero-torta.jpg",
      alt: "Fatia de torta caprese de chocolate com açúcar de confeiteiro",
      position: "50% 48%",
    },
    card: {
      src: "/home/hero-pesto.jpg",
      alt: "Espaguete ao pesto servido em prato branco",
    },
  },
];

export default function Hero() {
  return (
    <header className="lnc-hero" id="lnc-hero">
      <div className="lnc-slider">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.bg.src}
            className={index === 0 ? "lnc-slide is-active" : "lnc-slide"}
          >
            <div className="lnc-slide-bg">
              <Image
                src={slide.bg.src}
                alt={slide.bg.alt}
                fill
                sizes="100vw"
                priority={index === 0}
                style={{ objectPosition: slide.bg.position }}
              />
            </div>
            <div className="lnc-slide-card">
              <Image
                src={slide.card.src}
                alt={slide.card.alt}
                fill
                sizes="(min-width: 768px) 14vw, 30vw"
                priority={index === 0}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="lnc-hero-scrim" />
      <div className="lnc-progress" aria-hidden="true">
        <span />
      </div>
      <div className="lnc-hero-content">
        <h1 className="lnc-hero-title font-script">La Nostra Casa</h1>
        <div className="lnc-hero-cta">
          <FrameButton href="/reservas">RESERVAR UMA MESA</FrameButton>
        </div>
      </div>
    </header>
  );
}
