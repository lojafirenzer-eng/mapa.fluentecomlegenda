import { ChevronDown, ChevronUp, X } from 'lucide-react';
import {
  OFFER_CONFIG,
  formatBRL,
  type CalculatedPricing,
  type OrderBumpId,
} from '../../config/offer';

interface OrderSummaryProps {
  pricing: CalculatedPricing;
  onRemoveBump: (id: OrderBumpId) => void;
  variant: 'desktop' | 'mobile';
  mobileExpanded?: boolean;
  onToggleMobile?: () => void;
}

export function OrderSummary({
  pricing,
  onRemoveBump,
  variant,
  mobileExpanded = false,
  onToggleMobile,
}: OrderSummaryProps) {
  const itemCount = 1 + pricing.selectedBumps.length;
  const formattedTotal = formatBRL(pricing.totalCents);

  const summaryBody = (
    <div className="space-y-4">
      {/* Main product row */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#1D2F6F] leading-snug">
            {OFFER_CONFIG.mainProduct.summaryTitle}
          </p>
          <p className="text-xs text-[#64748B] mt-0.5">Acesso digital imediato</p>
        </div>
        <span className="text-sm font-bold text-[#111827] tabular-nums whitespace-nowrap shrink-0">
          {formatBRL(pricing.basePriceCents)}
        </span>
      </div>

      {/* Selected order bumps */}
      {pricing.selectedBumps.length > 0 && (
        <div className="pt-3 border-t border-[#E6ECF5] space-y-3">
          <p className="text-xs font-semibold text-[#64748B]">
            Extras adicionados ({pricing.selectedBumps.length})
          </p>

          <ul className="space-y-2.5">
            {pricing.selectedBumps.map((bump) => (
              <li
                key={bump.id}
                className="flex items-start justify-between gap-2 text-sm"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-[#1F2937] leading-snug">{bump.name}</p>
                  <button
                    type="button"
                    onClick={() => onRemoveBump(bump.id)}
                    aria-label={`Remover ${bump.name} do pedido`}
                    className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#DC2626] transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                    <span>Remover</span>
                  </button>
                </div>
                <span className="text-sm font-semibold text-[#1F2937] tabular-nums whitespace-nowrap shrink-0">
                  {formatBRL(bump.priceCents)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Combo economy line */}
      {pricing.comboApplied && pricing.comboSavingsCents > 0 && (
        <div className="rounded-xl bg-[#EDF8F2] border border-[#BDE7D3] px-3.5 py-2.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#1D2F6F]">
              Economia do combo aplicada
            </p>
            <p className="text-[11px] text-[#285943]">
              {OFFER_CONFIG.combo.name}
            </p>
          </div>
          <span className="text-sm font-bold text-[#156E47] tabular-nums whitespace-nowrap shrink-0">
            − {formatBRL(pricing.comboSavingsCents)}
          </span>
        </div>
      )}

      {/* Total row */}
      <div className="pt-4 border-t border-[#DCE4F0] flex items-baseline justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-[#1D2F6F]">Total</p>
          <p className="text-xs text-[#64748B]">Pagamento único</p>
        </div>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="text-right"
        >
          <span className="sr-only">Total atualizado do pedido: </span>
          <span
            data-testid={`summary-total-${variant}`}
            className="font-display text-2xl font-extrabold text-[#1D2F6F] tabular-nums"
          >
            {formattedTotal}
          </span>
        </div>
      </div>
    </div>
  );

  if (variant === 'mobile') {
    return (
      <section
        aria-label="Resumo do pedido"
        className="lg:hidden bg-white rounded-2xl border border-[#DCE4F0] overflow-hidden"
      >
        <button
          type="button"
          onClick={onToggleMobile}
          aria-expanded={mobileExpanded}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#FAFBFD] transition-colors"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-display text-sm font-bold text-[#1D2F6F]">
              Resumo do pedido
            </span>
            <span className="text-xs text-[#64748B] whitespace-nowrap">
              ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
            </span>
            {mobileExpanded ? (
              <ChevronUp className="w-4 h-4 text-[#1D2F6F] shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#1D2F6F] shrink-0" />
            )}
          </div>
          <span
            aria-live="polite"
            aria-atomic="true"
            data-testid="summary-total-mobile-header"
            className="font-display text-base font-extrabold text-[#1D2F6F] tabular-nums whitespace-nowrap shrink-0"
          >
            {formattedTotal}
          </span>
        </button>

        {mobileExpanded && (
          <div className="px-4 pb-4 pt-3 border-t border-[#E6ECF5]">{summaryBody}</div>
        )}
      </section>
    );
  }

  return (
    <aside
      aria-label="Resumo do pedido"
      className="hidden lg:block w-[380px] shrink-0 sticky top-6"
    >
      <div className="bg-white rounded-2xl border border-[#DCE4F0] p-6">
        <div className="flex items-baseline justify-between gap-2 pb-4 mb-4 border-b border-[#E6ECF5]">
          <h2 className="font-display text-lg font-bold text-[#1D2F6F]">
            Resumo do pedido
          </h2>
          <span className="text-xs font-medium text-[#64748B] tabular-nums">
            {itemCount} {itemCount === 1 ? 'item' : 'itens'}
          </span>
        </div>
        {summaryBody}
      </div>
    </aside>
  );
}
