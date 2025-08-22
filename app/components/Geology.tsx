
import { useOutletContext } from "react-router";

export function Geology() {
  const { openLightbox } = useOutletContext<{ openLightbox: (image: string) => void }>();
  const imageUrl = "/Captura de tela de 2025-08-22 03-12-52.png";

  return (
    <section id="geology" className="section section-light">
      <div className="section-content">
        <h2>A Arte em Cada Rocha</h2>
        <p>As formas, cores e texturas das formações rochosas de Pernambuco contam a história de milhões de anos e se revelam como verdadeiras esculturas naturais.</p>
        <div className="geology-gallery">
          <div className="geology-item" onClick={() => openLightbox(imageUrl)}>
            <img src={imageUrl} alt="Geologia de Pernambuco" />
            <div className="overlay">Relevo</div>
          </div>
          <div className="geology-item" onClick={() => openLightbox(imageUrl)}>
            <img src={imageUrl} alt="Geologia de Pernambuco" />
            <div className="overlay">Relevo</div>
          </div>
          <div className="geology-item" onClick={() => openLightbox(imageUrl)}>
            <img src={imageUrl} alt="Geologia de Pernambuco" />
            <div className="overlay">Relevo</div>
          </div>
          <div className="geology-item" onClick={() => openLightbox(imageUrl)}>
            <img src={imageUrl} alt="Geologia de Pernambuco" />
            <div className="overlay">Relevo</div>
          </div>
        </div>
      </div>
    </section>
  );
}
