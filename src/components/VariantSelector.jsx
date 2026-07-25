export default function VariantSelector({ variants, activeVariantId, onSelect }) {
  if (!variants || variants.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {variants.map((v) => {
        const isActive = v.id === activeVariantId;
        return (
          <button
            key={v.id}
            type="button"
            onClick={() => onSelect(v.id)}
            aria-pressed={isActive}
            className={`chip flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full border text-xs font-medium
              ${isActive ? 'border-brand-500 text-ink' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}
          >
            {v.swatchImage ? (
              <img
                src={v.swatchImage}
                alt=""
                className="w-5 h-5 rounded-full object-cover border border-black/10 bg-white"
              />
            ) : (
              <span
                className="w-4 h-4 rounded-full border border-black/10"
                style={{ background: v.swatch }}
              />
            )}
            {v.label}
          </button>
        );
      })}
    </div>
  );
}
