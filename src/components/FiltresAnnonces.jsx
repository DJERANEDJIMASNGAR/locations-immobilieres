export default function FiltresAnnonces({
  filtres,
  quartiers,
  types,
  onChange,
  onReinitialiser,
}) {
  function gerer(evenement) {
    const { name, value } = evenement.target;
    onChange(name, value);
  }

  return (
    <form
      className="filtres"
      aria-label="Filtres des annonces"
      onSubmit={(e) => e.preventDefault()}
    >
      <label>
        Quartier
        <select name="quartier" value={filtres.quartier} onChange={gerer}>
          <option value="">Tous</option>
          {quartiers.map((q) => (
            <option key={q} value={q}>
              {q}
            </option>
          ))}
        </select>
      </label>

      <label>
        Type
        <select name="type" value={filtres.type} onChange={gerer}>
          <option value="">Tous</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>

      <label>
        Prix minimum (FCFA)
        <input
          type="number"
          name="prixMin"
          min="0"
          step="5000"
          value={filtres.prixMin}
          onChange={gerer}
          placeholder="0"
        />
      </label>

      <label>
        Prix maximum (FCFA)
        <input
          type="number"
          name="prixMax"
          min="0"
          step="5000"
          value={filtres.prixMax}
          onChange={gerer}
          placeholder="Illimité"
        />
      </label>

      <button
        type="button"
        className="bouton bouton-secondaire"
        onClick={onReinitialiser}
      >
        Réinitialiser
      </button>
    </form>
  );
}