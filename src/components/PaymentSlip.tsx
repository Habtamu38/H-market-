import React, { useRef } from 'react';
import { Order, Language } from '../types';
import { Printer, X, FileText, CheckCircle, MapPin, Phone, Mail, ShoppingBag, ShieldCheck, HelpCircle } from 'lucide-react';

interface PaymentSlipProps {
  order: Order;
  onClose: () => void;
  lang: Language;
}

export default function PaymentSlip({ order, onClose, lang }: PaymentSlipProps) {
  const printableRef = useRef<HTMLDivElement>(null);

  const isAmharic = lang === 'am';

  const handlePrint = () => {
    // Add printable section to document body class temporarily to control printing cleanly
    const slipElement = printableRef.current;
    if (!slipElement) return;

    // Apply the printing classes
    slipElement.classList.add('print-section');
    
    // Create custom class on body to identify printing
    document.body.classList.add('printing-active');

    // Trigger printing
    window.print();

    // Cleanup after printing
    setTimeout(() => {
      slipElement.classList.remove('print-section');
      document.body.classList.remove('printing-active');
    }, 500);
  };

  // Extract date variables
  const orderDate = order.date || new Date().toLocaleDateString();
  const paymentMethodLabel = order.paymentMethod === 'cod' 
    ? (isAmharic ? 'እጅ በእጅ ክፍያ (Cash on Delivery)' : 'Cash on Delivery') 
    : order.paymentMethod === 'telebirr' 
      ? (isAmharic ? 'ቴሌብር (Telebirr Mobile Money)' : 'Telebirr Mobile Payment')
      : (isAmharic ? 'የባንክ ማስተላለፍ (Bank Transfer)' : 'CBE / Awash Bank Transfer');

  // Ethiopian Tax/VAT is standard 15% - let's show an itemized calculation for transparency
  const rawSubtotal = order.total / 1.15;
  const vatAmount = order.total - rawSubtotal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto no-print">
      {/* Modal Container */}
      <div className="relative w-full max-w-2xl rounded-2xl border border-border-card bg-bg-card shadow-2xl transition-all duration-300 max-h-[90vh] flex flex-col">
        
        {/* Header - No Print */}
        <div className="flex items-center justify-between border-b border-border-main px-6 py-4 no-print">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-600" />
            <h3 className="font-sans text-sm font-bold text-text-main">
              {isAmharic ? 'የክፍያ ማረጋገጫ ደረሰኝ' : 'Payment Slip & Receipt Invoice'}
            </h3>
          </div>
          <button 
            onClick={onClose} 
            className="rounded-lg p-1.5 text-text-muted hover:bg-bg-alt hover:text-text-main transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Preview Area - No Print */}
        <div className="flex-1 overflow-y-auto p-6 bg-bg-alt/30">
          
          {/* Printable Document Box */}
          <div 
            ref={printableRef}
            className="bg-white text-slate-900 border border-slate-200/80 rounded-xl p-8 shadow-xs max-w-xl mx-auto font-sans"
            style={{ color: '#0f172a', backgroundColor: '#ffffff' }}
          >
            {/* Store Branding Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-start border-b border-dashed border-slate-300 pb-6 gap-4">
              <div className="space-y-1.5 text-left">
                <span className="text-xl font-black tracking-tight text-blue-600 font-sans block uppercase">
                  H-Market
                </span>
                <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase block">
                  Premium Tech, Guaranteed Trust
                </span>
                <p className="text-[11px] text-slate-500 leading-relaxed font-mono">
                  Bole Road, Behind Edna Mall<br />
                  Addis Ababa, Ethiopia<br />
                  Tel: +251 938 680 030
                </p>
              </div>

              {/* Status & Barcode placeholder */}
              <div className="text-left md:text-right space-y-1">
                <span className="inline-block rounded-md bg-emerald-50 border border-emerald-200 px-3 py-1 text-[10px] font-black text-emerald-700 tracking-wider uppercase">
                  {order.status === 'Delivered' 
                    ? (isAmharic ? 'የተረከበ / ተከፍሏል' : 'PAID & DELIVERED') 
                    : (isAmharic ? 'ክፍያ በሂደት ላይ' : 'AUTHORIZED / PROCESSING')}
                </span>
                <div className="pt-2">
                  <span className="text-[9px] font-bold text-slate-400 block uppercase">Receipt Date</span>
                  <span className="text-xs font-mono text-slate-800 font-semibold">{orderDate}</span>
                </div>
                <div>
                  <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono">Receipt Reference</span>
                  <span className="text-xs font-mono text-blue-600 font-bold">{order.id}</span>
                </div>
              </div>
            </div>

            {/* Document Title Banner */}
            <div className="text-center py-4 my-2 border-b border-slate-100">
              <h2 className="text-sm font-extrabold tracking-widest text-slate-800 uppercase font-sans">
                {isAmharic ? 'የክፍያ ማረጋገጫ ደረሰኝ' : 'Official Payment Slip'}
              </h2>
              <span className="text-[9px] text-slate-400 block font-mono mt-0.5">
                {isAmharic ? 'ህጋዊ ያልሆነ ለዋስትና ጊዜ ማስከበሪያ ብቻ የሚውል' : 'Warranty Proof & Delivery Confirmation Slip'}
              </span>
            </div>

            {/* Customer & Shipping Summary */}
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 text-xs py-4 border-b border-slate-200/60 text-left">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Customer Details</span>
                <div className="space-y-0.5">
                  <span className="font-extrabold text-slate-800 block text-sm">{order.fullName}</span>
                  <span className="text-slate-500 font-mono flex items-center gap-1">
                    <Phone className="h-3 w-3 shrink-0" /> {order.phone}
                  </span>
                  <span className="text-slate-500 font-mono block">Addis Ababa, ET</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Logistics & Settlement</span>
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-700 block">
                    <span className="text-slate-400">Via:</span> {paymentMethodLabel}
                  </span>
                  <span className="text-slate-600 flex items-start gap-1">
                    <MapPin className="h-3 w-3 mt-0.5 shrink-0 text-slate-400" />
                    <span>{order.shippingAddress || '2-Hour Delivery Point'}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Items Table */}
            <div className="py-4 space-y-3 text-left">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Itemized Purchases</span>
              
              <div className="w-full space-y-2 border-b border-slate-100 pb-3">
                {/* Header row */}
                <div className="flex text-[10px] font-bold text-slate-500 uppercase pb-1 border-b border-slate-200/50">
                  <span className="flex-1">Product Description</span>
                  <span className="w-16 text-center">Qty</span>
                  <span className="w-24 text-right">Unit Price</span>
                  <span className="w-24 text-right">Total</span>
                </div>

                {/* Body Rows */}
                {order.items.map((it) => {
                  const itemPrice = it.product.discount 
                    ? it.product.price * (1 - it.product.discount / 100) 
                    : it.product.price;
                  const itemTotal = itemPrice * it.quantity;

                  return (
                    <div key={it.product.id} className="flex text-xs py-1 border-b border-slate-100/50 last:border-none">
                      <div className="flex-1 pr-2">
                        <span className="font-bold text-slate-800 block">{it.product.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">Cat: {it.product.category}</span>
                      </div>
                      <span className="w-16 text-center text-slate-600 font-mono self-center">{it.quantity}</span>
                      <span className="w-24 text-right text-slate-600 font-mono self-center">${itemPrice.toLocaleString()}</span>
                      <span className="w-24 text-right font-bold text-slate-800 font-mono self-center">${itemTotal.toLocaleString()}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Financial Calculations Grid */}
            <div className="flex justify-end pt-2 text-left">
              <div className="w-72 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal (ያለ ተጨማሪ እሴት ታክስ):</span>
                  <span className="font-semibold text-slate-700 font-mono">${rawSubtotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">VAT (15% ተጨማሪ እሴት ታክስ):</span>
                  <span className="font-semibold text-slate-700 font-mono">${vatAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Delivery Service (ማድረሻ):</span>
                  <span className="text-emerald-600 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold border-t border-slate-300 pt-2.5 text-slate-900">
                  <span>Grand Total (ጠቅላላ ድምር):</span>
                  <span className="text-blue-600 font-mono">${order.total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Authenticity Cert Checkbox Stamp / Seal block */}
            <div className="mt-8 pt-6 border-t border-dashed border-slate-300 grid grid-cols-2 gap-4 text-left">
              <div className="space-y-2 border-r border-slate-100 pr-4">
                <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-blue-700 uppercase">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Warranty Certified</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  This electronic slip acts as a primary warranty certificate valid for up to 2 years depending on item brand specifications. Keep safe.
                </p>
              </div>

              <div className="flex flex-col justify-end items-end space-y-1 pl-4">
                <div className="h-10 w-24 border border-dashed border-slate-200 rounded-lg flex items-center justify-center opacity-60">
                  <span className="text-[8px] uppercase tracking-widest font-mono text-slate-400">H-Market Seal</span>
                </div>
                <div className="border-t border-slate-200 w-32 text-center mt-2 pt-1">
                  <span className="text-[9px] text-slate-400 font-mono block">Authorized Signatory</span>
                </div>
              </div>
            </div>

            {/* Receipt Footer note */}
            <p className="text-center text-[10px] text-slate-400 mt-8 pt-4 border-t border-slate-100">
              {isAmharic 
                ? 'ስለገዙ እናመሰግናለን! ለዋስትና ማረጋገጫ ይህንን ደረሰኝ ይያዙ።' 
                : 'Thank you for shopping with H-Market Electronics! Please retain this slip for any warranty queries.'}
            </p>
          </div>

        </div>

        {/* Modal Footer Controls - No Print */}
        <div className="border-t border-border-main px-6 py-4 flex gap-2 justify-end bg-bg-card no-print">
          <button 
            type="button"
            onClick={onClose}
            className="rounded-xl border border-border-card px-4 py-2 text-xs font-bold text-text-main hover:bg-bg-alt/40"
          >
            {isAmharic ? 'ዝጋ' : 'Close'}
          </button>
          
          <button 
            type="button"
            onClick={handlePrint}
            className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white shadow-xs hover:bg-blue-700 active:scale-95 flex items-center gap-2"
          >
            <Printer className="h-4 w-4" />
            <span>{isAmharic ? 'ደረሰኝ አትም' : 'Print Receipt Slip'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
