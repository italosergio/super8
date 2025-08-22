import { useOutletContext } from "react-router";

export function Landscape() {
  const { openLightbox } = useOutletContext<{ openLightbox: (image: string) => void }>();
  const cards = [
    {
      id: 'litoral',
      title: 'Litoral',
      imageUrl: '/476276589_2735114793342233_1854138762538994719_n.jpg',
    },
    {
      id: 'agreste',
      title: 'Agreste',
      imageUrl: '/476276589_2735114793342233_1854138762538994719_n.jpg',
    },
    {
      id: 'sertao',
      title: 'Sertão',
      imageUrl: '/476276589_2735114793342233_1854138762538994719_n.jpg',
    },
  ];

  return (
    <section id="landscape" className="section section-light">
      <div className="section-content">
        <h2>Do Litoral ao Sertão</h2>
        <p>Três paisagens, três climas, uma identidade. A diversidade geográfica que molda a cultura de Pernambuco.</p>
        <div className="landscape-grid">
          {cards.map(card => (
            <div
              key={card.id}
              className="landscape-card"
              onClick={() => openLightbox(card.imageUrl)}
            >
              <img src={card.imageUrl} alt={card.title} />
              <h3>{card.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}