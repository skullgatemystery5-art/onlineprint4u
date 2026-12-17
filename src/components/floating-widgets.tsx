import { useState, useCallback, useMemo } from 'react';
import { Calculator, X, Minus, Plus, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth-context';
import {
  formatINR,
  PAPER_GSM_OPTIONS,
  PAPER_SIZE_OPTIONS,
  BINDING_OPTIONS,
  LAMINATION_RATES,
  PREMIUM_PHOTO_RATE,
  getPrintRateLocal,
  getBindingPriceLocal,
  RATE_CARD,
  estimateWeight,
} from '@/lib/pricing';
import type { PaperGsm, OrderItem } from '@/lib/database';
import {
  isValidPincode,
  isLocalPincode,
  getShippingMethods,
  formatWeight,
  type CourierType,
} from '@/lib/shipping';
import { siteConfig } from '@/lib/site-config';
import { isValidWhatsAppPhone } from '@/lib/whatsapp';

const selectClass =
  'rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 w-full';

interface CalcResult {
  perPageRate: number;
  printingCost: number;
  bindingCost: number;
  laminationCost: number;
  photoCost: number;
  deliveryCharge: number;
  courierType: CourierType;
  weightGrams: number;
  grandTotal: number;
}

export function FloatingWidgets() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  const [pages, setPages] = useState('');
  const [pincode, setPincode] = useState('');
  const [pageSize, setPageSize] = useState('A4');
  const [printType, setPrintType] = useState<'bw' | 'color'>('bw');
  const [gsm, setGsm] = useState<PaperGsm>('75');
  const [binding, setBinding] = useState<OrderItem['binding']>('none');
  const [copies, setCopies] = useState(1);
  const [side, setSide] = useState<'single' | 'double'>('double');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [lamination, setLamination] = useState<'none' | 'transparent'>('none');
  const [premiumPhoto, setPremiumPhoto] = useState(false);
  const [result, setResult] = useState<CalcResult | null>(null);
  const [error, setError] = useState('');

  const weightGrams = useMemo(() => {
    const totalPages = parseInt(pages, 10) || 0;
    if (totalPages < 1) return 0;
    return Math.round(estimateWeight(totalPages, copies, gsm) * 1000);
  }, [pages, copies, gsm]);

  const availableCouriers = useMemo(() => {
    if (!isValidPincode(pincode)) return [];
    return getShippingMethods(pincode, weightGrams, 0).filter((m) => m.type !== 'pickup' && m.available);
  }, [pincode, weightGrams]);

  const defaultCourierType: CourierType | null = useMemo(() => {
    if (availableCouriers.length === 0) return null;
    return availableCouriers[0].type;
  }, [availableCouriers]);

  const calculate = useCallback(() => {
    const totalPages = parseInt(pages, 10);
    if (!pages || isNaN(totalPages) || totalPages < 1) {
      setError('Please enter a valid number of pages.');
      return;
    }
    setError('');

    const printRate = getPrintRateLocal(gsm, printType, side);
    const bindingPrice = getBindingPriceLocal(binding);
    const laminationRate = LAMINATION_RATES[lamination] ?? 0;

    const printingCost = Math.round(totalPages * copies * printRate * 100) / 100;
    const bindingCost = Math.round(bindingPrice * copies * 100) / 100;
    const laminationCost = Math.round(laminationRate * totalPages * copies * 100) / 100;
    const photoCost = premiumPhoto ? Math.round(PREMIUM_PHOTO_RATE * totalPages * copies * 100) / 100 : 0;

    const subtotal = printingCost + bindingCost + laminationCost + photoCost;

    let deliveryCharge = 0;
    let courierType: CourierType = 'standard';
    if (isValidPincode(pincode) && defaultCourierType) {
      const methods = getShippingMethods(pincode, weightGrams, subtotal).filter(
        (m) => m.type !== 'pickup' && m.available
      );
      const chosen = methods.find((m) => m.type === defaultCourierType) ?? methods[0];
      if (chosen) {
        deliveryCharge = chosen.cost;
        courierType = chosen.type;
      }
    }

    const grandTotal = Math.round((subtotal + deliveryCharge) * 100) / 100;

    setResult({
      perPageRate: printRate,
      printingCost,
      bindingCost,
      laminationCost,
      photoCost,
      deliveryCharge,
      courierType,
      weightGrams,
      grandTotal,
    });
  }, [pages, pincode, printType, gsm, binding, copies, side, orientation, lamination, premiumPhoto, weightGrams, defaultCourierType]);

  const bwStart = RATE_CARD[0].bwSingle;
  const colorStart = RATE_CARD[0].colorDouble;

  return (
    <>
      <div className="fixed bottom-6 left-4 z-50 flex flex-col items-center gap-0 select-none">
        <button
          onClick={() => setOpen(true)}
          aria-label="Open Print Cost Calculator"
          className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1877F2] text-white shadow-lg transition-transform duration-200 hover:scale-110 hover:-rotate-3 active:scale-95"
          style={{ transform: 'rotate(-4deg)' }}
        >
          <Calculator className="h-5 w-5" />
        </button>
        <button
          onClick={() => setOpen(true)}
          aria-label="Get Estimates"
          className="relative mt-0.5 cursor-pointer rounded-sm border-2 border-[#1877F2]/50 bg-[#E7F3FF] px-3 py-1 text-xs font-bold text-[#050505] shadow-md transition-all duration-200 hover:shadow-lg active:scale-95"
          style={{ transform: 'rotate(3deg)', animation: 'estimate-tag-float 3s ease-in-out infinite' }}
        >
          Get estimates
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-[#1877F2] border border-white shadow" />
        </button>
      </div>

      <div className="fixed bottom-6 right-4 z-50 flex flex-col items-center gap-2">
        {!user && (
          <button
            onClick={() => navigate('/login')}
            aria-label="Login"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-lg transition-transform duration-200 hover:scale-110 active:scale-95"
          >
            <LogIn className="h-5 w-5" />
          </button>
        )}
        {isValidWhatsAppPhone(siteConfig.contact.phoneRaw) && (
          <a
            href={`https://wa.me/${siteConfig.contact.phoneRaw}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition-transform duration-200 hover:scale-110 active:scale-95"
            style={{ backgroundColor: '#25D366', animation: 'wa-bounce 3s ease-in-out infinite' }}
          >
            <svg viewBox="0 0 32 32" className="h-8 w-8 fill-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.003 2C8.28 2 2 8.28 2 16.003c0 2.478.65 4.806 1.785 6.826L2 30l7.368-1.764A13.94 13.94 0 0016.003 30C23.72 30 30 23.72 30 16.003 30 8.28 23.72 2 16.003 2zm0 25.385a11.31 11.31 0 01-5.776-1.582l-.413-.247-4.37 1.046 1.067-4.258-.27-.436a11.34 11.34 0 01-1.62-5.905C4.621 9.766 9.767 4.62 16.003 4.62c3.024 0 5.866 1.179 8.003 3.319a11.26 11.26 0 013.313 8.064c0 6.237-5.145 11.382-11.316 11.382zm6.231-8.53c-.342-.17-2.022-1-2.338-1.113-.315-.113-.544-.17-.773.171-.23.342-.886 1.113-1.086 1.343-.2.228-.4.257-.742.086-.342-.171-1.445-.532-2.752-1.697-1.017-.908-1.703-2.03-1.903-2.371-.2-.342-.022-.527.15-.697.155-.154.342-.4.513-.6.172-.2.229-.342.342-.57.115-.228.058-.428-.028-.599-.086-.171-.773-1.864-1.059-2.55-.279-.67-.562-.578-.773-.59l-.657-.01c-.228 0-.599.086-.913.427-.314.342-1.2 1.172-1.2 2.857 0 1.686 1.229 3.315 1.4 3.544.171.228 2.42 3.697 5.864 5.184.82.354 1.46.565 1.957.722.823.261 1.572.224 2.164.136.66-.099 2.022-.827 2.308-1.626.285-.8.285-1.484.199-1.627-.085-.143-.313-.228-.656-.399z" />
            </svg>
          </a>
        )}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ animation: 'modal-fade-in 0.2s ease-out' }}
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => { setOpen(false); setResult(null); setError(''); }}
          />
          <div
            className="relative z-10 w-full max-w-lg rounded-2xl bg-card shadow-2xl overflow-hidden border border-border"
            style={{ animation: 'modal-scale-in 0.2s ease-out' }}
          >
            <div className="bg-[#1877F2] px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Calculator className="h-5 w-5 text-white" />
                <h2 className="text-lg font-bold text-white">Print Cost Calculator</h2>
              </div>
              <button
                onClick={() => { setOpen(false); setResult(null); setError(''); }}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 max-h-[80vh] overflow-y-auto space-y-4">
              {/* Total Pages — top */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Total Pages</label>
                <input
                  type="number"
                  min={1}
                  value={pages}
                  onChange={(e) => { setPages(e.target.value); setResult(null); }}
                  placeholder="e.g. 100"
                  className={selectClass}
                />
              </div>

              {/* Delivery Pincode */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Delivery Pincode</label>
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => { setPincode(e.target.value.replace(/\D/g, '').slice(0, 6)); setResult(null); }}
                  placeholder="e.g. 800013"
                  className={selectClass}
                />
                {pincode.length === 6 && isValidPincode(pincode) && (
                  <p className="text-xs text-emerald-600 font-medium">
                    {isLocalPincode(pincode)
                      ? 'Local Patna area — Same-day delivery available'
                      : 'Outstation — National courier available'}
                  </p>
                )}
                {pincode.length === 6 && !isValidPincode(pincode) && (
                  <p className="text-xs text-red-500 font-medium">Please enter a valid 6-digit pincode</p>
                )}
              </div>

              {/* Print Type — Dropdown */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Color Mode</label>
                <select
                  value={printType}
                  onChange={(e) => { setPrintType(e.target.value as 'bw' | 'color'); setResult(null); }}
                  className={selectClass}
                >
                  <option value="bw">Black &amp; White (B&amp;W)</option>
                  <option value="color">Color</option>
                </select>
                <p className="text-xs text-muted-foreground">
                  {printType === 'bw'
                    ? `Starts at ${formatINR(bwStart)}/page`
                    : `Starts at ${formatINR(colorStart)}/page`}
                </p>
              </div>

              {/* Page Size — Dropdown */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Page Size</label>
                <select
                  value={pageSize}
                  onChange={(e) => { setPageSize(e.target.value); setResult(null); }}
                  className={selectClass}
                >
                  {PAPER_SIZE_OPTIONS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>

              {/* Print Side — Dropdown */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Print Side</label>
                <select
                  value={side}
                  onChange={(e) => { setSide(e.target.value as 'single' | 'double'); setResult(null); }}
                  className={selectClass}
                >
                  <option value="double">Double Side (Back-to-Back / Both Sided)</option>
                  <option value="single">Single Side (One Sided)</option>
                </select>
              </div>

              {/* Print Orientation — Dropdown */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Print Orientation</label>
                <select
                  value={orientation}
                  onChange={(e) => { setOrientation(e.target.value as 'portrait' | 'landscape'); setResult(null); }}
                  className={selectClass}
                >
                  <option value="portrait">Portrait (Vertical)</option>
                  <option value="landscape">Landscape (Horizontal)</option>
                </select>
              </div>

              {/* Paper GSM — Dropdown */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Paper Type (GSM)</label>
                <select
                  value={gsm}
                  onChange={(e) => { setGsm(e.target.value as PaperGsm); setResult(null); }}
                  className={selectClass}
                >
                  {PAPER_GSM_OPTIONS.map((g) => (
                    <option key={g.value} value={g.value}>{g.label}</option>
                  ))}
                </select>
              </div>

              {/* Copies */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Copies</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setCopies((c) => Math.max(1, c - 1)); setResult(null); }}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground hover:bg-muted transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold">{copies}</span>
                  <button
                    onClick={() => { setCopies((c) => c + 1); setResult(null); }}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground hover:bg-muted transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Binding — Dropdown */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Binding / Staple Type</label>
                <select
                  value={binding}
                  onChange={(e) => { setBinding(e.target.value as OrderItem['binding']); setResult(null); }}
                  className={selectClass}
                >
                  {BINDING_OPTIONS.map((b) => (
                    <option key={b.key} value={b.key}>
                      {b.label} {b.key !== 'none' ? `(${b.priceLabel})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Lamination — Dropdown */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">Lamination</label>
                <select
                  value={lamination}
                  onChange={(e) => { setLamination(e.target.value as 'none' | 'transparent'); setResult(null); }}
                  className={selectClass}
                >
                  <option value="none">No Lamination</option>
                  <option value="transparent">Transparent Cover (₹5/page)</option>
                </select>
              </div>

              {/* Premium Photo toggle */}
              <div className="flex items-center justify-between rounded-xl border border-border bg-muted/50 px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-foreground">Premium Photo Prints</p>
                  <p className="text-xs text-muted-foreground">₹25/page for photo-quality printing</p>
                </div>
                <button
                  role="switch"
                  aria-checked={premiumPhoto}
                  onClick={() => { setPremiumPhoto((p) => !p); setResult(null); }}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none ${
                    premiumPhoto ? 'bg-[#1877F2]' : 'bg-muted-foreground/40'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
                      premiumPhoto ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Weight preview */}
              {weightGrams > 0 && (
                <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                  <span>Estimated Weight: <strong className="text-foreground">{formatWeight(weightGrams)}</strong></span>
                  {availableCouriers.length > 0 && (
                    <span className="ml-auto">
                      Courier: <strong className="text-foreground">{availableCouriers[0].label}</strong> — {availableCouriers[0].cost === 0 ? 'Free' : formatINR(availableCouriers[0].cost)}
                    </span>
                  )}
                </div>
              )}

              {error && <p className="text-sm text-red-500">{error}</p>}

              <button
                onClick={calculate}
                className="w-full rounded-xl bg-[#1877F2] py-3 text-sm font-semibold text-white hover:bg-[#166FE5] active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2"
              >
                <Calculator className="h-4 w-4" />
                Calculate Price
              </button>

              {result && (
                <div
                  className="rounded-xl border border-[#1877F2]/20 bg-blue-50 p-4 space-y-2"
                  style={{ animation: 'modal-scale-in 0.18s ease-out' }}
                >
                  <p className="text-sm font-semibold text-[#1877F2] mb-3">Cost Breakdown</p>
                  <div className="flex justify-between text-sm text-foreground">
                    <span>Per-Page Rate</span>
                    <span className="font-medium">{formatINR(result.perPageRate)}</span>
                  </div>
                  {([
                    ['Printing Cost', result.printingCost],
                    ['Binding Cost', result.bindingCost],
                    ...(result.laminationCost > 0 ? [['Lamination Cost', result.laminationCost] as [string, number]] : []),
                    ...(result.photoCost > 0 ? [['Photo Print Cost', result.photoCost] as [string, number]] : []),
                    ['Delivery Charges', result.deliveryCharge],
                  ] as [string, number][]).map(([label, val]) => (
                    <div key={label} className="flex justify-between text-sm text-foreground">
                      <span>{label}</span>
                      <span className="font-medium">{val === 0 && label === 'Delivery Charges' ? 'Free' : formatINR(val)}</span>
                    </div>
                  ))}
                  <div className="border-t border-[#1877F2]/20 pt-2 flex justify-between text-base font-bold text-[#1877F2]">
                    <span>Grand Total</span>
                    <span>{formatINR(result.grandTotal)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground pt-1">* Estimate only. Final price may vary by file count &amp; weight.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
