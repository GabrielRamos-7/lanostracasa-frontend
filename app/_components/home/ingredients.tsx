import Image from "next/image";
import FrameButton from "../lnc/frame-button";

export default function Ingredients() {
  return (
    <section id="ingredientes" className="lnc-nc">
      <div className="lnc-nc-inner">
        <h3 className="lnc-nc-label">
          <span className="lnc-nc-num">IV</span>
          <span>Ingredientes</span>
        </h3>
        <h2 className="lnc-nc-title" data-lnc-reveal>
          Do produtor à mesa
        </h2>
        <div className="lnc-nc-banner">
          <Image
            src="/OliveOil-ea74e49fad5640da8c3f330d5ee132ef.jpg"
            alt="Azeite de oliva sendo despejado em uma tigela de vidro"
            fill
            sizes="(min-width: 768px) 57vw, 100vw"
          />
        </div>
        <div className="lnc-nc-text">
          <p data-lnc-reveal>
            Trabalhamos com poucos fornecedores e conhecemos cada um pelo nome.
            O azeite vem de olivais da Toscana, o tomate San Marzano da
            Campânia, a farinha é moída em Nápoles e o parmigiano descansa
            trinta meses antes de chegar até aqui.
          </p>
          <p data-lnc-reveal>
            O que não vem da Itália vem de perto: hortaliças colhidas por
            produtores da região e entregues na mesma manhã. A regra é simples —
            se não passaria na mesa de uma nonna, não entra na nossa cozinha.
          </p>
        </div>
        <div className="lnc-nc-buttons">
          <FrameButton href="/menu?categoria=vinhos-drinks">
            CARTA DE VINHOS
          </FrameButton>
          <FrameButton href="/menu">CARDÁPIO</FrameButton>
        </div>
      </div>
    </section>
  );
}
