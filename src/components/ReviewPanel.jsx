import { useEffect, useRef, useState } from "react";
import { ProductArt, ProductImage, StepIcon } from "./Icon";
import QuantityStepper from "./QuantityStepper";
import {
  formatMoney,
  formatPriceOrFree,
  getActiveLines,
} from "../utils/pricing";

function ReviewLine({ product, line, onQtyChange, disabled, hideStepper }) {
  const variant = product.variants?.find((v) => v.id === line.variantId);
  const label = variant ? `${product.name} — ${variant.label}` : product.name;
  const isMonthly = !!product.priceSuffix;
  const compareTotal =
    product.compareAtPrice != null ? product.compareAtPrice * line.qty : null;
  const saleTotal = product.price * line.qty;

  return (
    <div className="flex items-center gap-3 py-3">
      <div className="w-11 h-11 shrink-0 rounded-lg overflow-hidden">
        {product.image ? (
          <ProductImage src={product.image} alt={product.name} />
        ) : (
          <ProductArt art={product.art} />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[14px] font-semibold text-ink truncate">
          {label}
        </div>
      </div>
      {!hideStepper && (
        <QuantityStepper
          qty={line.qty}
          onChange={(q) => onQtyChange(product.id, line.variantId, q)}
          disabled={disabled}
          size="sm"
        />
      )}
      <div className="text-right leading-tight w-20 shrink-0">
        {compareTotal != null && (
          <div className="text-slate-400 text-[12px] line-through">
            {formatMoney(compareTotal)}
          </div>
        )}
        <div className="font-bold text-brand-600 text-[14px]">
          {isMonthly
            ? formatMoney(product.price)
            : formatPriceOrFree(saleTotal)}
          {product.priceSuffix || ""}
        </div>
      </div>
    </div>
  );
}

export default function ReviewPanel({
  categories,
  productsByCategory,
  selections,
  onQtyChange,
  totals,
  extras,
  onSave,
}) {
  const [justSaved, setJustSaved] = useState(false);
  const hideTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(hideTimerRef.current), []);

  const handleSaveClick = () => {
    onSave();
    setJustSaved(true);
    clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setJustSaved(false), 5000);
  };

  return (
    <aside className="bg-brand-50 rounded-none lg:rounded-3xl p-6 sm:p-7">
      <div className="xl:grid xl:grid-cols-[1fr_480px] xl:gap-24">
        <div>
          <div className="text-[11px] font-semibold tracking-wider text-slate-450 uppercase mb-2">
            Review
          </div>
          <h2 className="text-2xl sm:text-[28px] font-extrabold text-ink leading-tight">
            Your security system
          </h2>
          <p className="text-slate-500 text-sm mt-2 leading-snug">
            Review your personalized protection system designed to keep what
            matters most safe.
          </p>

          <div className="mt-4 border-t border-brand-200/70" />

          {categories.map((category) => {
            const products = productsByCategory[category.id] || [];
            const lines = products.flatMap((product) =>
              getActiveLines(product, selections[product.id]).map((line) => ({
                product,
                line,
              })),
            );
            if (lines.length === 0) return null;

            return (
              <div key={category.id} className="border-b border-brand-200/70">
                <div className="text-[11px] font-semibold tracking-wider text-slate-450 uppercase pt-4">
                  {category.reviewGroup}
                </div>
                {lines.map(({ product, line }) => (
                  <ReviewLine
                    key={`${product.id}:${line.key}`}
                    product={product}
                    line={line}
                    onQtyChange={onQtyChange}
                    disabled={!!product.locked}
                    hideStepper={!!category.singleSelect}
                  />
                ))}
              </div>
            );
          })}

          <div className="flex items-center gap-3 py-3 border-b border-brand-200/70">
            <div className="w-11 h-11 shrink-0 rounded-lg bg-white flex items-center justify-center p-1.5">
              {extras.shippingIcon ? (
                <img
                  src={extras.shippingIcon}
                  alt=""
                  className="w-full h-full object-contain"
                />
              ) : (
                <StepIcon name="truck" className="w-6 h-6" />
              )}
            </div>
            <div className="flex-1 text-[14px] font-semibold text-ink">
              Fast Shipping
            </div>
            <div className="text-right leading-tight">
              <div className="text-slate-400 text-[12px] line-through">
                {formatMoney(extras.shippingCompareAt)}
              </div>
              <div className="font-bold text-brand-600 text-[14px]">FREE</div>
            </div>
          </div>
        </div>
        <div>
          <div
            className="flex flex-wrap items-start justify-between gap-x-4 gap-y-5 py-5 xl:flex-col xl:justify-start xl:gap-y-3 xl:w-full "
           
          >
            <div
              className="flex items-start gap-8 max-w-[280px] xl:max-w-none xl:w-full xl:align-content-center"
             
            >
              <div className="shrink-0 w-[90px] h-[90px]  ">
                {extras.guaranteeBadge ? (
                  <img
                    src={extras.guaranteeBadge}
                    alt="100% Wyze satisfaction guarantee"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-brand-600 text-white flex items-center justify-center text-center p-2 leading-[1.05]">
                    <span className="text-[10px] font-bold">
                      100%
                      <br />
                      Wyze
                      <br />
                      satisfaction
                      <br />
                      guarantee
                    </span>
                  </div>
                )}
              </div>
              <div className="hidden xl:block xl:pt-3 ">
                <div className="font-bold text-ink text-[15px]">
                  {extras.guaranteeDays}-day hassle-free returns
                </div>
                <p className="text-slate-500 text-[13px] mt-0.5 leading-snug">
                  If you're not totally in love with the <br /> product, we will
                  refund you 100%.
                </p>
              </div>
            </div>

            <div
              className="text-right ml-auto xl:ml-0 xl:w-full xl:flex xl:items-center xl:justify-between xl:text-left xl:gap-6 "
              
            >
              <span className="inline-block bg-brand-600 text-white text-[12px] font-semibold px-3 py-1.5 rounded-md whitespace-nowrap mb-2 xl:mb-0">
                as low as {formatMoney(extras.financingPerMonth)}/mo
              </span>
              <div className="flex items-baseline justify-end gap-2">
                {totals.compareTotal > totals.saleTotal && (
                  <span className="text-slate-400 line-through text-base">
                    {formatMoney(totals.compareTotal)}
                  </span>
                )}
                <span className="text-3xl font-extrabold text-brand-600">
                  {formatMoney(totals.saleTotal)}
                </span>
              </div>
            </div>
          </div>

          {totals.savings > 0 && (
            <div className="text-center text-savings font-semibold text-sm mt-4">
              Congrats! You're saving {formatMoney(totals.savings)} on your
              security bundle!
            </div>
          )}

          <button
            type="button"
            className="w-full mt-4 bg-brand-600 hover:bg-brand-700 text-white font-bold text-[15px] py-3.5 rounded-lg transition-colors"
            onClick={() =>
              window.alert("This is a prototype — checkout is not implemented.")
            }
          >
            Checkout
          </button>

          <div className="text-center mt-3">
            <button
              type="button"
              onClick={handleSaveClick}
              className="text-slate-600 text-sm underline underline-offset-2 hover:text-ink"
            >
              Save my system for later
            </button>
            {justSaved && (
              <div className="text-[12px] text-savings mt-1">
                Saved — it'll be here when you come back.
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
