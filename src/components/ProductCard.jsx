import { ProductArt, ProductImage } from './Icon';
import QuantityStepper from './QuantityStepper';
import VariantSelector from './VariantSelector';
import { formatMoney, formatPriceOrFree, getVariantKey, getQtyForVariant } from '../utils/pricing';

export default function ProductCard({ product, selection, singleSelect, onQtyChange, onVariantSelect }) {
  const activeKey = getVariantKey(product, selection?.activeVariantId);
  const activeQty = getQtyForVariant(selection, activeKey);
  const isSelected = activeQty > 0;
  // Cards always show the per-unit price; the review panel multiplies by qty.

  return (
    <div
      className={`card-select relative bg-white rounded-2xl border-2 p-4 flex flex-col
        ${isSelected ? 'border-brand-500 shadow-panel' : 'border-slate-100 shadow-card'}`}
    >
      {product.badge && !product.badgeInImage && (
        <span className="absolute top-3 left-3 z-10 bg-brand-600 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
          {product.badge}
        </span>
      )}

      <div className="w-full aspect-[4/3] mb-3 rounded-xl overflow-hidden">
        {product.image ? (
          <ProductImage src={product.image} alt={product.name} />
        ) : (
          <ProductArt art={product.art} />
        )}
      </div>

      <h3 className="font-bold text-ink text-[15px] leading-snug">
        {product.brandPrefix ? (
          <>
            {product.brandPrefix} <span>{product.name}</span>
          </>
        ) : (
          product.name
        )}
      </h3>

      <p className="text-[13px] text-slate-500 mt-1 leading-snug">
        {product.description}{' '}
        {product.learnMoreUrl && (
          <a href={product.learnMoreUrl} className="text-brand-600 underline underline-offset-2 font-medium">
            Learn More
          </a>
        )}
      </p>

      {product.variants && (
        <div className="mt-3">
          <VariantSelector
            variants={product.variants}
            activeVariantId={selection?.activeVariantId}
            onSelect={(vid) => onVariantSelect(product.id, vid)}
          />
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        {singleSelect ? (
          <button
            type="button"
            onClick={() => onQtyChange(product.id, null, isSelected ? 0 : 1)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full border
              ${isSelected ? 'bg-brand-600 border-brand-600 text-white' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}
          >
            {isSelected ? 'Selected' : 'Select'}
          </button>
        ) : (
          <QuantityStepper
            qty={activeQty}
            disabled={!!product.locked}
            onChange={(q) => onQtyChange(product.id, selection?.activeVariantId, q)}
          />
        )}

        <div className="text-right leading-tight">
          {product.compareAtPrice != null && (
            <div className="text-strike text-[13px] line-through">{formatMoney(product.compareAtPrice)}</div>
          )}
          <div className="font-bold text-ink">
            {formatPriceOrFree(product.price)}
            {product.priceSuffix || ''}
          </div>
        </div>
      </div>
    </div>
  );
}
