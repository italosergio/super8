
import { useOutletContext } from "react-router";

export function Brennand() {
  const { openLightbox } = useOutletContext<{ openLightbox: (image: string) => void }>();
  const imageUrl = "/Captura de tela de 2025-08-22 02-53-46.png";

  return (
    <section id="brennand" className="section section-dark">
      <div className="section-content">
        <h2>O Universo de Brennand</h2>
        <div className="brennand-content">
          <div className="brennand-text">
            <p>Em Recife, a Oficina Cerâmica Francisco Brennand é um templo de arte que parece ter nascido da própria terra. Suas esculturas mitológicas e sua arquitetura única criam um universo à parte, onde a arte e a ancestralidade se encontram.</p>
            <p>A obra de Brennand é a prova de que a argila de Pernambuco pode ser transformada em imortalidade.</p>
          </div>
          <div className="brennand-image-container" onClick={() => openLightbox(imageUrl)}>
            <img src={imageUrl} alt="Escultura de cerâmica de Francisco Brennand" />
          </div>
        </div>
      </div>
    </section>
  );
}
