export default function QuantityStepper({ qty, onChange, disabled = false, size = 'md' }) {
  const dims = size === 'sm' ? 'w-7 h-7 text-sm' : 'w-8 h-8 text-base';

  return (
    <div className="flex items-center gap-2 select-none">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={disabled}
        onClick={() => onChange(Math.max(0, qty - 1))}
        className={`stepper-btn ${dims} rounded-md border border-slate-200 flex items-center justify-center
          ${disabled ? 'opacity-40 cursor-not-allowed text-slate-400' : 'text-slate-600 hover:bg-slate-50 active:bg-slate-100'}`}
      >
        &minus;
      </button>
      <span className={`min-w-[1.25rem] text-center font-semibold text-ink ${size === 'sm' ? 'text-sm' : ''}`}>
        {qty}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={disabled}
        onClick={() => onChange(qty + 1)}
        className={`stepper-btn ${dims} rounded-md border border-slate-200 flex items-center justify-center
          ${disabled ? 'opacity-40 cursor-not-allowed text-slate-400' : 'text-slate-600 hover:bg-slate-50 active:bg-slate-100'}`}
      >
        +
      </button>
    </div>
  );
}
