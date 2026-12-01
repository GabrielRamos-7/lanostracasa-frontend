import Image from "next/image";
import FleurDeLis from "../fleur-de-lis";
import FrameButton from "../lnc/frame-button";

/*
 * "Menu Excepcional": on desktop the stage is pinned (position: sticky) for the whole 300vh section and
 * effects/menu-scene.ts scrubs the photo cards out to the right while the dark menu card glides in.
 */
const GALLERY = [
  {
    src: "/home/me-1.jpg",
    alt: "Espaguete aglio e olio com salsinha e pimenta",
    position: "50% 40%",
  },
  {
    src: "/home/me-2.jpg",
    alt: "Ravióli com cogumelos salteados",
    position: "50% 50%",
  },
  {
    src: "/home/me-3.jpg",
    alt: "Risoto de açafrão com cebola frita",
    position: "50% 50%",
  },
  {
    src: "/home/me-4.jpg",
    alt: "Cannoli sicilianos com gotas de chocolate",
    position: "50% 50%",
  },
  {
    src: "/home/me-5.jpg",
    alt: "Negroni com casca de laranja",
    position: "50% 50%",
  },
];

export default function ExceptionalMenu() {
  return (
    <section id="menu-excepcional" className="lnc-me">
      <div className="lnc-me-head">
        <h3 className="lnc-me-label">
          <span className="lnc-me-num">V</span>
          <span>Menu Excepcional</span>
        </h3>
        <h2 className="lnc-me-title" data-lnc-reveal>
          Homenagem ao produto, sabores genuínos
        </h2>
      </div>

      <div className="lnc-me-parent">
        <div className="lnc-me-sticky">
          <div className="lnc-me-col">
            <div className="lnc-gallery">
              {GALLERY.map((item) => (
                <div key={item.src} className="lnc-gitem">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1025px) 32vw, 100vw"
                    style={{ objectPosition: item.position }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="lnc-me-col lnc-me-col-carta">
            <div className="lnc-carta">
              <div className="lnc-carta-inner">
                <div className="lnc-carta-icon">
                  <FleurDeLis />
                </div>
                <p className="lnc-carta-text">
                  Na La Nostra Casa, o ingrediente é o rei. Nosso cardápio reúne
                  pratos que capturam a essência da cozinha italiana, da massa
                  feita à mão aos vinhos escolhidos para cada mesa.
                </p>
                <div className="lnc-carta-buttons">
                  <FrameButton href="/menu?categoria=vinhos-drinks">
                    CARTA DE VINHOS
                  </FrameButton>
                  <FrameButton href="/menu">CARDÁPIO</FrameButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
