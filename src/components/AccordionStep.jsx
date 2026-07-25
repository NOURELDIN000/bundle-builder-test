import { StepIcon } from './Icon';
import ProductCard from './ProductCard';
import { distinctSelectedCount } from '../utils/pricing';

export default function AccordionStep({
  category,
  totalSteps,
  products,
  selections,
  isOpen,
  onToggle,
  nextCategory,
  onGoNext,
  onQtyChange,
  onVariantSelect,
}) {
  const selectedCount = distinctSelectedCount(products, selections);

  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 px-4 sm:px-2 text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex w-6 h-6 shrink-0 items-center justify-center text-ink">
            <StepIcon name={category.icon} />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-semibold tracking-wider text-slate-450 uppercase">
              Step {category.step} of {totalSteps}
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-ink truncate">{category.title}</h2>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 text-brand-600 font-semibold text-sm sm:text-base">
          <span>{selectedCount} selected</span>
          <StepIcon name={isOpen ? 'chevron-up' : 'chevron-down'} className="w-5 h-5" />
        </div>
      </button>

      {isOpen && (
        <div className="pb-6 px-4 sm:px-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-5 gap-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                selection={selections[product.id]}
                singleSelect={!!category.singleSelect}
                onQtyChange={onQtyChange}
                onVariantSelect={onVariantSelect}
              />
            ))}
          </div>

          {nextCategory && (
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={onGoNext}
                className="border-2 border-brand-500 text-brand-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-brand-50 transition-colors"
              >
                Next: {nextCategory.title}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
