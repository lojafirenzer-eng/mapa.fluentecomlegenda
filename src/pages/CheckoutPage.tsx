import { useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CreditCard,
  Info,
  Loader2,
  QrCode,
  RefreshCw,
} from 'lucide-react';
import {
  OFFER_CONFIG,
  calculateOfferPricing,
  formatBRL,
  type OrderBumpId,
  type PaymentMethod,
} from '../config/offer';
import {
  extractUtmsFromSearch,
  formatCpfMask,
  formatWhatsAppMask,
  onlyDigits,
  validateCustomerForm,
  type CustomerFieldErrors,
  type CustomerFormData,
} from '../utils/validation';
import { BumpArtwork } from '../components/checkout/BumpArtwork';
import { OrderSummary } from '../components/checkout/OrderSummary';

interface CheckoutPageProps {
  onNavigate: (path: string) => void;
}

function createIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `chk_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function isSafeRedirectUrl(url: string): boolean {
  if (url.startsWith('/') && !url.startsWith('//')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function CheckoutPage({ onNavigate }: CheckoutPageProps) {
  const [customer, setCustomer] = useState<CustomerFormData>({
    fullName: '',
    email: '',
    whatsapp: '',
    cpf: '',
  });
  const [fieldErrors, setFieldErrors] = useState<CustomerFieldErrors>({});
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);

  // All order bumps MUST start unchecked
  const [selectedBumpIds, setSelectedBumpIds] = useState<OrderBumpId[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [testModeNotice, setTestModeNotice] = useState<string | null>(null);
  const [gatewayError, setGatewayError] = useState<string | null>(null);

  const submittingLockRef = useRef(false);
  const idempotencyKeyRef = useRef<string>(createIdempotencyKey());

  const pricing = useMemo(
    () => calculateOfferPricing(selectedBumpIds),
    [selectedBumpIds],
  );

  const formattedTotal = formatBRL(pricing.totalCents);
  const individualAllFourTotalCents = useMemo(
    () => OFFER_CONFIG.orderBumps.reduce((sum, b) => sum + b.priceCents, 0),
    [],
  );

  const resetSubmissionNotices = () => {
    setTestModeNotice(null);
    setGatewayError(null);
    idempotencyKeyRef.current = createIdempotencyKey();
  };

  const handleFieldChange = (field: keyof CustomerFormData, rawValue: string) => {
    let nextValue = rawValue;
    if (field === 'whatsapp') {
      nextValue = formatWhatsAppMask(rawValue);
    } else if (field === 'cpf') {
      nextValue = formatCpfMask(rawValue);
    }

    const updated: CustomerFormData = { ...customer, [field]: nextValue };
    setCustomer(updated);
    resetSubmissionNotices();

    if (hasSubmittedOnce || fieldErrors[field]) {
      const nextErrors = validateCustomerForm(updated);
      setFieldErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleFieldBlur = (field: keyof CustomerFormData) => {
    const nextErrors = validateCustomerForm(customer);
    if (customer[field].trim().length > 0 || hasSubmittedOnce) {
      setFieldErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleToggleCombo = () => {
    resetSubmissionNotices();
    setSelectedBumpIds((prev) => {
      const currentPricing = calculateOfferPricing(prev);
      if (currentPricing.comboApplied) {
        return [];
      }
      return [...OFFER_CONFIG.combo.includedIds];
    });
  };

  const handleToggleBump = (id: OrderBumpId) => {
    resetSubmissionNotices();
    setSelectedBumpIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const handleRemoveBump = (id: OrderBumpId) => {
    resetSubmissionNotices();
    setSelectedBumpIds((prev) => prev.filter((item) => item !== id));
  };

  const focusFirstInvalidField = (errors: CustomerFieldErrors) => {
    const order: (keyof CustomerFormData)[] = ['fullName', 'email', 'whatsapp', 'cpf'];
    const firstKey = order.find((key) => Boolean(errors[key]));
    if (!firstKey) return;
    const inputEl = document.getElementById(`field-${firstKey}`);
    if (inputEl) {
      inputEl.focus();
      inputEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const executeCheckoutSubmit = async () => {
    if (submittingLockRef.current) return;

    setHasSubmittedOnce(true);
    setTestModeNotice(null);
    setGatewayError(null);

    const errors = validateCustomerForm(customer);
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      focusFirstInvalidField(errors);
      return;
    }

    if (!OFFER_CONFIG.gateway.enabled) {
      setTestModeNotice(
        'Modo de teste: o pagamento ainda não está ativo. Nenhuma cobrança foi feita.',
      );
      return;
    }

    submittingLockRef.current = true;
    setIsSubmitting(true);

    try {
      const utms = extractUtmsFromSearch(window.location.search);
      const response = await fetch(OFFER_CONFIG.gateway.checkoutEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customer: {
            fullName: customer.fullName.trim(),
            email: customer.email.trim(),
            whatsapp: onlyDigits(customer.whatsapp),
            cpf: onlyDigits(customer.cpf),
          },
          paymentMethod,
          itemIds: pricing.submittedItemIds,
          utms,
          idempotencyKey: idempotencyKeyRef.current,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        paymentUrl?: string;
        error?: string;
        fieldErrors?: CustomerFieldErrors;
      };

      if (!response.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
          focusFirstInvalidField(payload.fieldErrors);
        }
        setGatewayError(
          payload.error ||
            'Não foi possível iniciar o pagamento agora. Tente novamente em instantes.',
        );
        return;
      }

      if (!payload.paymentUrl || !isSafeRedirectUrl(payload.paymentUrl)) {
        setGatewayError(
          'O gateway não retornou um endereço de pagamento válido. Tente novamente.',
        );
        return;
      }

      window.location.assign(payload.paymentUrl);
    } catch {
      setGatewayError(
        'Não foi possível conectar ao servidor de pagamento. Verifique sua conexão e tente novamente.',
      );
    } finally {
      submittingLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void executeCheckoutSubmit();
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#111827]">
      {/* Simple Header */}
      <header className="bg-white border-b border-[#DCE4F0]">
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#1D2F6F] whitespace-nowrap">
            {OFFER_CONFIG.brand.productName}
          </span>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D2F6F] hover:text-[#FF6B57] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Voltar para a oferta</span>
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1080px] mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-28 lg:pb-14">
        <div className="lg:flex lg:items-start lg:gap-8">
          {/* Left Column: Steps 1, 2, 3 */}
          <form
            id="checkout-form"
            onSubmit={handleFormSubmit}
            noValidate
            className="flex-1 min-w-0 space-y-6"
          >
            {/* Mobile Collapsible Summary */}
            <OrderSummary
              pricing={pricing}
              onRemoveBump={handleRemoveBump}
              variant="mobile"
              mobileExpanded={mobileSummaryOpen}
              onToggleMobile={() => setMobileSummaryOpen((prev) => !prev)}
            />

            {/* ETAPA 1: SEUS DADOS */}
            <section
              aria-labelledby="step-1-heading"
              className="bg-white rounded-2xl border border-[#DCE4F0] p-5 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-7 h-7 rounded-full bg-[#1D2F6F] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                  1
                </span>
                <h1
                  id="step-1-heading"
                  className="font-display text-xl sm:text-2xl font-bold text-[#1D2F6F] leading-tight"
                >
                  Para onde enviamos o seu acesso?
                </h1>
              </div>

              <div className="space-y-4">
                {/* Nome completo */}
                <div>
                  <label
                    htmlFor="field-fullName"
                    className="block text-sm font-semibold text-[#1D2F6F] mb-1.5"
                  >
                    Nome completo
                  </label>
                  <input
                    id="field-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Seu nome e sobrenome"
                    value={customer.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    onBlur={() => handleFieldBlur('fullName')}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    aria-describedby={fieldErrors.fullName ? 'error-fullName' : undefined}
                    className={`w-full h-[52px] px-4 rounded-xl bg-white border text-base text-[#111827] placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D2F6F]/20 ${
                      fieldErrors.fullName
                        ? 'border-[#DC2626] focus:border-[#DC2626]'
                        : 'border-[#CBD5E1] focus:border-[#1D2F6F]'
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p
                      id="error-fullName"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#DC2626]"
                    >
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                {/* E-mail */}
                <div>
                  <label
                    htmlFor="field-email"
                    className="block text-sm font-semibold text-[#1D2F6F] mb-1.5"
                  >
                    E-mail
                  </label>
                  <input
                    id="field-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    required
                    autoComplete="email"
                    placeholder="voce@exemplo.com"
                    value={customer.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    onBlur={() => handleFieldBlur('email')}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? 'helper-email error-email' : 'helper-email'
                    }
                    className={`w-full h-[52px] px-4 rounded-xl bg-white border text-base text-[#111827] placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D2F6F]/20 ${
                      fieldErrors.email
                        ? 'border-[#DC2626] focus:border-[#DC2626]'
                        : 'border-[#CBD5E1] focus:border-[#1D2F6F]'
                    }`}
                  />
                  <p id="helper-email" className="mt-1.5 text-xs text-[#475569]">
                    Confira com atenção. O material chega neste endereço.
                  </p>
                  {fieldErrors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1 text-xs font-medium text-[#DC2626]"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                {/* WhatsApp + CPF grid on sm+ */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="field-whatsapp"
                      className="block text-sm font-semibold text-[#1D2F6F] mb-1.5"
                    >
                      WhatsApp com DDD
                    </label>
                    <input
                      id="field-whatsapp"
                      name="whatsapp"
                      type="tel"
                      inputMode="numeric"
                      required
                      autoComplete="tel-national"
                      placeholder="(11) 99999-9999"
                      value={customer.whatsapp}
                      onChange={(e) => handleFieldChange('whatsapp', e.target.value)}
                      onBlur={() => handleFieldBlur('whatsapp')}
                      aria-invalid={Boolean(fieldErrors.whatsapp)}
                      aria-describedby={fieldErrors.whatsapp ? 'error-whatsapp' : undefined}
                      className={`w-full h-[52px] px-4 rounded-xl bg-white border text-base text-[#111827] placeholder:text-[#94A3B8] tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D2F6F]/20 ${
                        fieldErrors.whatsapp
                          ? 'border-[#DC2626] focus:border-[#DC2626]'
                          : 'border-[#CBD5E1] focus:border-[#1D2F6F]'
                      }`}
                    />
                    {fieldErrors.whatsapp && (
                      <p
                        id="error-whatsapp"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#DC2626]"
                      >
                        {fieldErrors.whatsapp}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-cpf"
                      className="block text-sm font-semibold text-[#1D2F6F] mb-1.5"
                    >
                      CPF
                    </label>
                    <input
                      id="field-cpf"
                      name="cpf"
                      type="text"
                      inputMode="numeric"
                      required
                      autoComplete="off"
                      placeholder="000.000.000-00"
                      value={customer.cpf}
                      onChange={(e) => handleFieldChange('cpf', e.target.value)}
                      onBlur={() => handleFieldBlur('cpf')}
                      aria-invalid={Boolean(fieldErrors.cpf)}
                      aria-describedby={fieldErrors.cpf ? 'error-cpf' : undefined}
                      className={`w-full h-[52px] px-4 rounded-xl bg-white border text-base text-[#111827] placeholder:text-[#94A3B8] tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D2F6F]/20 ${
                        fieldErrors.cpf
                          ? 'border-[#DC2626] focus:border-[#DC2626]'
                          : 'border-[#CBD5E1] focus:border-[#1D2F6F]'
                      }`}
                    />
                    {fieldErrors.cpf && (
                      <p
                        id="error-cpf"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#DC2626]"
                      >
                        {fieldErrors.cpf}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* ETAPA 2: ORDER BUMPS */}
            <section
              aria-labelledby="step-2-heading"
              className="bg-white rounded-2xl border border-[#DCE4F0] p-5 sm:p-7"
            >
              <div className="flex items-start gap-3 mb-5">
                <span className="w-7 h-7 rounded-full bg-[#1D2F6F] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  2
                </span>
                <div>
                  <h2
                    id="step-2-heading"
                    className="font-display text-xl sm:text-2xl font-bold text-[#1D2F6F] leading-tight"
                  >
                    Coloque os mapas em prática
                  </h2>
                  <p className="mt-1 text-sm text-[#475569]">
                    Adicione só o que fizer sentido para você.
                  </p>
                </div>
              </div>

              <div className="space-y-3.5">
                {/* COMBO CARD DESTACADO ACIMA DOS 4 ITENS */}
                <label
                  htmlFor="bump-combo-4"
                  data-testid="bump-card-combo-4"
                  className={`block rounded-2xl p-4 sm:p-5 transition-colors cursor-pointer select-none ${
                    pricing.comboApplied
                      ? 'border-2 border-[#1D2F6F] bg-[#EDF8F2]'
                      : 'border-2 border-[#FF6B57]/60 bg-[#FFF9F8] hover:border-[#1D2F6F]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="pt-0.5 shrink-0">
                      <input
                        id="bump-combo-4"
                        type="checkbox"
                        checked={pricing.comboApplied}
                        onChange={handleToggleCombo}
                        className="w-5 h-5 rounded border-[#94A3B8] accent-[#1D2F6F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2F6F]"
                      />
                    </div>

                    <BumpArtwork
                      id="combo-4"
                      alt={OFFER_CONFIG.combo.name}
                      selected={pricing.comboApplied}
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <div>
                          <span className="block text-[11px] font-bold tracking-wide text-[#C44232] uppercase">
                            Melhor custo-benefício
                          </span>
                          <span className="font-display text-base sm:text-[17px] font-bold text-[#1D2F6F]">
                            {OFFER_CONFIG.combo.name}
                          </span>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs text-[#64748B] line-through tabular-nums mr-1.5">
                            {formatBRL(individualAllFourTotalCents)}
                          </span>
                          <span className="font-display text-base sm:text-lg font-extrabold text-[#1D2F6F] tabular-nums">
                            {formatBRL(OFFER_CONFIG.combo.priceCents)}
                          </span>
                        </div>
                      </div>

                      <p className="mt-1.5 text-sm text-[#374151] leading-relaxed">
                        {OFFER_CONFIG.combo.description}
                      </p>

                      {pricing.comboApplied && (
                        <p className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#1D2F6F]">
                          <Check className="w-3.5 h-3.5 text-[#156E47]" />
                          <span>Adicionado</span>
                        </p>
                      )}
                    </div>
                  </div>
                </label>

                {/* SMART HINT WHEN 3 EXERCISE BLOCKS ARE SELECTED WITHOUT VIDEOS */}
                {pricing.showVideosCheaperHint && (
                  <div
                    role="status"
                    data-testid="videos-cheaper-hint"
                    className="rounded-xl bg-[#EDF8F2] border border-[#BDE7D3] px-4 py-3 flex items-start gap-2.5 text-sm text-[#1D2F6F]"
                  >
                    <Info className="w-4 h-4 text-[#156E47] shrink-0 mt-0.5" />
                    <p className="font-semibold">
                      Adicione os vídeos e pague{' '}
                      {formatBRL(pricing.videosCheaperDifferenceCents)} a menos no total.
                    </p>
                  </div>
                )}

                {/* FOUR INDIVIDUAL ORDER BUMPS */}
                {OFFER_CONFIG.orderBumps.map((bump) => {
                  const isChecked = pricing.selectedBumpIds.includes(bump.id);
                  return (
                    <label
                      key={bump.id}
                      htmlFor={`bump-${bump.id}`}
                      data-testid={`bump-card-${bump.id}`}
                      className={`block rounded-2xl p-4 transition-colors cursor-pointer select-none ${
                        isChecked
                          ? 'border-2 border-[#1D2F6F] bg-[#EDF8F2]'
                          : 'border border-[#DCE4F0] bg-white hover:border-[#1D2F6F]/50'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="pt-0.5 shrink-0">
                          <input
                            id={`bump-${bump.id}`}
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleBump(bump.id)}
                            className="w-5 h-5 rounded border-[#94A3B8] accent-[#1D2F6F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2F6F]"
                          />
                        </div>

                        <BumpArtwork
                          id={bump.id}
                          imageSrc={bump.image}
                          alt={bump.name}
                          selected={isChecked}
                        />

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <span className="font-display text-base font-bold text-[#1D2F6F]">
                              {bump.name}
                            </span>
                            <span className="font-display text-base font-bold text-[#1D2F6F] tabular-nums whitespace-nowrap shrink-0">
                              + {formatBRL(bump.priceCents)}
                            </span>
                          </div>

                          <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                            {bump.description}
                          </p>

                          {isChecked && (
                            <p className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#1D2F6F]">
                              <Check className="w-3.5 h-3.5 text-[#156E47]" />
                              <span>Adicionado</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* ETAPA 3: PAGAMENTO */}
            <section
              aria-labelledby="step-3-heading"
              className="bg-white rounded-2xl border border-[#DCE4F0] p-5 sm:p-7"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-7 h-7 rounded-full bg-[#1D2F6F] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                  3
                </span>
                <h2
                  id="step-3-heading"
                  className="font-display text-xl sm:text-2xl font-bold text-[#1D2F6F] leading-tight"
                >
                  Como você prefere pagar?
                </h2>
              </div>

              <fieldset className="space-y-3">
                <legend className="sr-only">Escolha a forma de pagamento</legend>

                {/* PIX */}
                <label
                  htmlFor="payment-pix"
                  className={`block rounded-2xl p-4 transition-colors cursor-pointer ${
                    paymentMethod === 'pix'
                      ? 'border-2 border-[#1D2F6F] bg-[#EDF8F2]'
                      : 'border border-[#DCE4F0] bg-white hover:border-[#1D2F6F]/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      id="payment-pix"
                      type="radio"
                      name="paymentMethod"
                      value="pix"
                      checked={paymentMethod === 'pix'}
                      onChange={() => {
                        setPaymentMethod('pix');
                        resetSubmissionNotices();
                      }}
                      className="mt-1 w-4 h-4 accent-[#1D2F6F] cursor-pointer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <QrCode className="w-4 h-4 text-[#1D2F6F] shrink-0" />
                        <span className="font-display text-base font-bold text-[#1D2F6F]">
                          Pix
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                        O código aparece na próxima etapa. O acesso é enviado após a confirmação.
                      </p>
                    </div>
                  </div>
                </label>

                {/* CARTÃO */}
                <label
                  htmlFor="payment-card"
                  className={`block rounded-2xl p-4 transition-colors cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-2 border-[#1D2F6F] bg-[#EDF8F2]'
                      : 'border border-[#DCE4F0] bg-white hover:border-[#1D2F6F]/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      id="payment-card"
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => {
                        setPaymentMethod('card');
                        resetSubmissionNotices();
                      }}
                      className="mt-1 w-4 h-4 accent-[#1D2F6F] cursor-pointer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-[#1D2F6F] shrink-0" />
                        <span className="font-display text-base font-bold text-[#1D2F6F]">
                          Cartão
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                        Você informa o cartão no ambiente seguro do gateway e vê as parcelas antes
                        de confirmar.
                      </p>
                    </div>
                  </div>
                </label>
              </fieldset>

              {/* Test mode message (when gateway.enabled === false) */}
              {testModeNotice && (
                <div
                  role="status"
                  data-testid="test-mode-notice"
                  className="mt-5 rounded-xl bg-[#F4F7FB] border border-[#1D2F6F]/30 p-4 flex items-start gap-3 text-sm text-[#1D2F6F]"
                >
                  <Info className="w-5 h-5 text-[#1D2F6F] shrink-0 mt-0.5" />
                  <p className="font-medium leading-relaxed">{testModeNotice}</p>
                </div>
              )}

              {/* Gateway error message with retry */}
              {gatewayError && (
                <div
                  role="alert"
                  data-testid="gateway-error-notice"
                  className="mt-5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-4 space-y-3"
                >
                  <div className="flex items-start gap-3 text-sm text-[#991B1B]">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p className="font-medium leading-relaxed">{gatewayError}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void executeCheckoutSubmit()}
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#991B1B] underline hover:text-[#7F1D1D] cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Tentar novamente</span>
                  </button>
                </div>
              )}

              {/* Primary Submit Button */}
              <div className="mt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-testid="checkout-submit-btn"
                  className="w-full h-14 px-6 rounded-xl bg-[#FF6B57] hover:bg-[#EB5A46] active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed text-white font-display font-bold text-base sm:text-lg shadow-[0_8px_20px_rgba(255,107,87,0.3)] transition inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D2F6F]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin shrink-0" />
                      <span>Preparando pagamento...</span>
                    </>
                  ) : (
                    <span className="tabular-nums">
                      Ir para o pagamento • {formattedTotal}
                    </span>
                  )}
                </button>
                <p className="mt-3 text-center text-xs sm:text-sm font-medium text-[#475569]">
                  Pagamento único • {OFFER_CONFIG.mainProduct.guaranteeDays} dias de garantia
                </p>
              </div>
            </section>
          </form>

          {/* Right Column: Desktop Sticky Order Summary (380px) */}
          <OrderSummary
            pricing={pricing}
            onRemoveBump={handleRemoveBump}
            variant="desktop"
          />
        </div>
      </main>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#DCE4F0] shadow-[0_-6px_20px_rgba(29,47,111,0.08)] px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-3">
          <div className="shrink-0">
            <p className="text-[11px] font-semibold text-[#64748B] leading-none">Total</p>
            <p
              data-testid="mobile-bar-total"
              className="mt-1 font-display text-lg font-extrabold text-[#1D2F6F] tabular-nums leading-none"
            >
              {formattedTotal}
            </p>
          </div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => void executeCheckoutSubmit()}
            data-testid="mobile-submit-btn"
            className="flex-1 h-12 px-4 rounded-xl bg-[#FF6B57] hover:bg-[#EB5A46] disabled:opacity-65 disabled:cursor-not-allowed text-white font-display font-bold text-sm sm:text-base transition inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                <span>Enviando...</span>
              </>
            ) : (
              <span className="tabular-nums">Ir para o pagamento</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
