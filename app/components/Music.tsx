
import { useOutletContext } from "react-router";

export function Music() {
  const { openLightbox } = useOutletContext<{ openLightbox: (image: string) => void }>();
  const imageUrl = "/Captura de tela de 2025-08-22 02-53-46.png";

  return (
    <section id="music" className="section section-dark">
      <div className="section-content">
        <h2>O Som que Brota do Chão</h2>
        <p>A música de Pernambuco é um reflexo direto de sua paisagem diversa e de sua história profunda. Do baque surdo do Maracatu ao lamento da rabeca no Sertão.</p>
        <div className="music-grid">
          <div className="music-card" onClick={() => openLightbox(imageUrl)}>
            <img src={imageUrl} alt="Maracatu" />
            <h3>Maracatu Nação</h3>
            <p>A pulsação da terra em forma de tambor. Uma herança africana que ecoa pelas ladeiras de Olinda e pelas ruas do Recife.</p>
          </div>
          <div className="music-card" onClick={() => openLightbox(imageUrl)}>
            <img src={imageUrl} alt="Forró" />
            <h3>Forró de Rabeca</h3>
            <p>O som melancólico e dançante que anima as festas do interior, contando histórias de amor e da vida no Sertão.</p>
          </div>
          <div className="music-card" onClick={() => openLightbox(imageUrl)}>
            <img src={imageUrl} alt="Frevo" />
            <h3>Frevo</h3>
            <p>A energia do carnaval pernambucano, um ritmo acelerado e contagiante que é Patrimônio Imaterial da Humanidade.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
