import { useState } from "react";

export default function GaleriePhotos({ photos, titre }) {
  const [indice, setIndice] = useState(0);

  if (!photos || photos.length === 0) {
    return <p className="vide">Aucune photo disponible.</p>;
  }

  return (
    <div className="galerie">
      <img
        src={photos[indice]}
        alt={`${titre}, photo ${indice + 1}`}
        className="galerie-principale"
      />

      {photos.length > 1 && (
        <div className="galerie-vignettes">
          {photos.map((photo, i) => (
            <button
              key={photo}
              type="button"
              className={i === indice ? "vignette selectionnee" : "vignette"}
              onClick={() => setIndice(i)}
              aria-label={`Afficher la photo ${i + 1}`}
            >
              <img src={photo} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}