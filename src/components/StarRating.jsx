export default function StarRating({ value = 0, onChange }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((n) =>
        onChange ? (
          <button
            type="button"
            key={n}
            aria-label={`${n} star`}
            className={n <= value ? "star on" : "star"}
            onClick={() => onChange(n)}
          >
            ★
          </button>
        ) : (
          <span key={n} className={n <= value ? "star on" : "star"}>★</span>
        )
      )}
    </div>
  );
}