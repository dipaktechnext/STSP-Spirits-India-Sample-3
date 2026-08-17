import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Truck,
  CreditCard,
  QrCode,
  Gift,
  ArrowRight,
  ArrowLeft,
  FileText,
  Lock,
  Sparkles,
  MapPin
} from 'lucide-react';
import { CartItem } from '../types';
import { INDIAN_STATES_COMPLIANCE, POPULAR_PINCODES } from '../data/compliance';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  userState: string;
  appliedCoupon: string;
  discountAmount: number;
  onOrderSuccess: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  userState,
  appliedCoupon,
  discountAmount,
  onOrderSuccess,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  
  // Step 1: Address
  const [fullName, setFullName] = useState('Vikramaditya Roy');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [addressLine, setAddressLine] = useState('Flat 402, Royal Palms Residency, Indiranagar');
  const [pinCode, setPinCode] = useState('560038');
  const [city, setCity] = useState('Bengaluru');
  const [selectedState, setSelectedState] = useState(userState || 'Karnataka');

  // Step 2: Legal Age & Identity
  const [idType, setIdType] = useState('Aadhaar Card');
  const [idLastFour, setIdLastFour] = useState('8842');
  const [ageConfirmed, setAgeConfirmed] = useState(true);
  const [termsAgreed, setTermsAgreed] = useState(true);

  // Step 3: Gift Message & Packaging
  const [giftNote, setGiftNote] = useState('To memorable evenings and timeless craftsmanship.');

  // Step 4: Payment
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'concierge'>('upi');
  const [upiId, setUpiId] = useState('vikram@okaxis');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Step 5: Completed Order
  const [orderId, setOrderId] = useState('');
  const [transitPassId, setTransitPassId] = useState('');

  if (!isOpen) return null;

  const rawSubtotal = cartItems.reduce((sum, item) => {
    const itemBasePrice = item.product.price;
    const engravingExtra = item.customEngraving ? 450 : 0;
    const giftExtra = item.giftWrap ? 850 : 0;
    return sum + (itemBasePrice + engravingExtra + giftExtra) * item.quantity;
  }, 0);

  const shippingCost = rawSubtotal >= 5000 ? 0 : 250;
  const finalTotal = Math.max(0, rawSubtotal - discountAmount + shippingCost);

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const generatedOrderId = `STSP-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      const generatedTransitId = `EXCISE-${selectedState.substring(0, 2).toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`;
      setOrderId(generatedOrderId);
      setTransitPassId(generatedTransitId);
      setIsProcessing(false);
      setCurrentStep(5);
      
      // Fire celebration confetti
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#d4af37', '#f3e5ab', '#ffffff', '#aa7c11']
        });
      } catch (e) {
        // ignore
      }

      onOrderSuccess();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
      {/* Background ambient lighting */}
      <div className="fixed w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative w-full max-w-4xl bg-[#0a0a0a] border border-[#C5A059]/35 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[95vh] flex flex-col text-left">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#121212]/90 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="font-serif-luxury text-sm font-bold text-[#C5A059] tracking-widest uppercase">
              STSP Luxury Concierge
            </span>
            <span className="text-white/20">•</span>
            <span className="text-xs text-[#9a9a9a] uppercase tracking-wider">
              {currentStep === 5 ? 'Order Placed' : `Step ${currentStep} of 4`}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#181818] text-[#9a9a9a] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Progress Indicator (if not on success screen) */}
        {currentStep < 5 && (
          <div className="px-6 py-3 bg-[#141414] border-b border-white/5 grid grid-cols-4 gap-2 text-xs">
            {[
              { num: 1, label: 'Delivery' },
              { num: 2, label: 'Excise ID' },
              { num: 3, label: 'Gifting' },
              { num: 4, label: 'Payment' }
            ].map((step) => (
              <div
                key={step.num}
                className={`flex items-center gap-2 pb-1 border-b-2 transition-colors ${
                  currentStep === step.num
                    ? 'border-[#C5A059] text-[#C5A059] font-bold'
                    : currentStep > step.num
                    ? 'border-emerald-500 text-emerald-400 font-medium'
                    : 'border-white/10 text-[#717171]'
                }`}
              >
                <span className="text-[11px] font-mono">{step.num}.</span>
                <span className="truncate hidden sm:inline">{step.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Main Content Area */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          
          {/* STEP 1: Delivery Address */}
          {currentStep === 1 && (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <h3 className="text-xl font-serif-luxury font-bold text-[#f5f2ed]">
                  1. Delivery Address & PIN Code
                </h3>
                <p className="text-xs text-[#9a9a9a]">
                  Insulated temperature-controlled dispatch with physical signature upon arrival.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-[#C5A059] font-semibold mb-1 uppercase tracking-wider text-[11px]">
                    Recipient Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-[#717171] focus:outline-none focus:border-[#C5A059]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#C5A059] font-semibold mb-1 uppercase tracking-wider text-[11px]">
                    Mobile Phone (For Dispatch OTP)
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-[#717171] focus:outline-none focus:border-[#C5A059]"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[#C5A059] font-semibold mb-1 uppercase tracking-wider text-[11px]">
                    Street Address / Villa / Apartment Details
                  </label>
                  <input
                    type="text"
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-[#717171] focus:outline-none focus:border-[#C5A059]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#C5A059] font-semibold mb-1 uppercase tracking-wider text-[11px]">
                    PIN Code (6-Digits)
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-[#717171] focus:outline-none focus:border-[#C5A059]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#C5A059] font-semibold mb-1 uppercase tracking-wider text-[11px]">
                    State / Jurisdiction
                  </label>
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#C5A059]"
                  >
                    {Object.keys(INDIAN_STATES_COMPLIANCE).map((st) => (
                      <option key={st} value={st}>
                        {st} (Age {INDIAN_STATES_COMPLIANCE[st].minAge}+)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#141414] border border-[#C5A059]/20 flex items-center justify-between text-xs text-[#9a9a9a]">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#C5A059]" />
                  <span>Estimated Delivery: <strong className="text-[#f5f2ed]">Express 90 Mins Concierge</strong></span>
                </div>
                <span className="text-emerald-400 font-semibold">{shippingCost === 0 ? 'FREE' : '₹250'}</span>
              </div>
            </div>
          )}

          {/* STEP 2: Legal Age & Government ID Attestation */}
          {currentStep === 2 && (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <h3 className="text-xl font-serif-luxury font-bold text-[#f5f2ed]">
                  2. Government ID & Legal Drinking Age Attestation
                </h3>
                <p className="text-xs text-[#9a9a9a]">
                  State Excise compliance requires recording government photo ID details for age verification.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#141414] border border-[#C5A059]/25 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[#C5A059] font-semibold mb-1 uppercase tracking-wider text-[11px]">
                      Select ID Document Type
                    </label>
                    <select
                      value={idType}
                      onChange={(e) => setIdType(e.target.value)}
                      className="w-full bg-[#101010] border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="Aadhaar Card">Aadhaar Card (UIDAI)</option>
                      <option value="Driving License">Driving License</option>
                      <option value="Indian Passport">Indian Passport</option>
                      <option value="Voter ID">Voter ID Card</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#C5A059] font-semibold mb-1 uppercase tracking-wider text-[11px]">
                      Last 4 Digits of ID
                    </label>
                    <input
                      type="text"
                      maxLength={4}
                      value={idLastFour}
                      onChange={(e) => setIdLastFour(e.target.value)}
                      placeholder="e.g. 8842"
                      className="w-full bg-[#101010] border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#c5c9d6]">
                    <input
                      type="checkbox"
                      checked={ageConfirmed}
                      onChange={(e) => setAgeConfirmed(e.target.checked)}
                      className="mt-0.5 rounded border-gray-700 bg-gray-900 text-[#C5A059] focus:ring-[#C5A059]"
                    />
                    <span>
                      I solemnly affirm that I am above the legal drinking age in <strong>{selectedState}</strong> ({INDIAN_STATES_COMPLIANCE[selectedState]?.minAge || 21}+) and will present the original physical ID upon delivery.
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#c5c9d6]">
                    <input
                      type="checkbox"
                      checked={termsAgreed}
                      onChange={(e) => setTermsAgreed(e.target.checked)}
                      className="mt-0.5 rounded border-gray-700 bg-gray-900 text-[#C5A059] focus:ring-[#C5A059]"
                    />
                    <span>
                      I understand that alcohol consumption is strictly for personal celebration and adhere to statutory warnings against drinking and driving.
                    </span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Gift Message & Packaging */}
          {currentStep === 3 && (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <h3 className="text-xl font-serif-luxury font-bold text-[#f5f2ed]">
                  3. Luxury Gifting & Handwritten Calligraphy Card
                </h3>
                <p className="text-xs text-[#9a9a9a]">
                  Every STSP bottle can be accompanied by an embossed gold-foil greeting card.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#141414] border border-white/10 space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold mb-1">
                    Handwritten Gold Foil Greeting Message
                  </label>
                  <textarea
                    rows={3}
                    maxLength={150}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Enter your personalized wish for the recipient..."
                    className="w-full bg-[#101010] border border-white/10 rounded-xl p-3 text-xs text-white placeholder-[#717171] focus:outline-none focus:border-[#C5A059]"
                  />
                  <div className="text-[10px] text-[#717171] text-right mt-1">
                    {giftNote.length}/150 characters
                  </div>
                </div>

                <div className="p-3 bg-[#101010] rounded-xl border border-[#C5A059]/20 flex items-center gap-3 text-xs text-[#d1d5db]">
                  <Gift className="w-5 h-5 text-[#C5A059] shrink-0" />
                  <div>
                    <span className="text-[#f5f2ed] font-semibold">Complimentary Gold Ribbon Packaging: </span>
                    Included on all order tiers for supreme unboxing luxury.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Payment Selection */}
          {currentStep === 4 && (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <h3 className="text-xl font-serif-luxury font-bold text-[#f5f2ed]">
                  4. Secure Payment Selection
                </h3>
                <p className="text-xs text-[#9a9a9a]">
                  256-bit encrypted checkout via certified Indian banking gateways.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-4 rounded-2xl border text-left space-y-2 transition-all cursor-pointer ${
                    paymentMethod === 'upi'
                      ? 'bg-[#C5A059]/15 border-[#C5A059] text-[#C5A059]'
                      : 'bg-[#141414] border-white/10 text-[#9a9a9a]'
                  }`}
                >
                  <QrCode className="w-5 h-5 text-[#C5A059]" />
                  <div className="font-bold text-xs text-[#f5f2ed]">Instant UPI (GPay/PhonePe)</div>
                  <div className="text-[10px] text-[#717171]">Zero transaction surcharge</div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-2xl border text-left space-y-2 transition-all cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'bg-[#C5A059]/15 border-[#C5A059] text-[#C5A059]'
                      : 'bg-[#141414] border-white/10 text-[#9a9a9a]'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-[#C5A059]" />
                  <div className="font-bold text-xs text-[#f5f2ed]">Luxury Credit/Debit Card</div>
                  <div className="text-[10px] text-[#717171]">Amex, Visa, Diners Club, Mastercard</div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('concierge')}
                  className={`p-4 rounded-2xl border text-left space-y-2 transition-all cursor-pointer ${
                    paymentMethod === 'concierge'
                      ? 'bg-[#C5A059]/15 border-[#C5A059] text-[#C5A059]'
                      : 'bg-[#141414] border-white/10 text-[#9a9a9a]'
                  }`}
                >
                  <Truck className="w-5 h-5 text-[#C5A059]" />
                  <div className="font-bold text-xs text-[#f5f2ed]">Concierge on Delivery</div>
                  <div className="text-[10px] text-[#717171]">Pay via POS Machine / QR at Door</div>
                </button>
              </div>

              {paymentMethod === 'upi' && (
                <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-2 text-xs">
                  <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold">
                    Enter Virtual Payment Address (VPA / UPI ID)
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@okhdfcbank"
                    className="w-full bg-[#101010] border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[#C5A059]"
                  />
                  <div className="text-[10px] text-[#717171]">
                    A payment request of <strong>₹{finalTotal.toLocaleString('en-IN')}</strong> will be sent to your UPI app.
                  </div>
                </div>
              )}

              {/* Order Summary Recap */}
              <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-2 text-xs text-[#9a9a9a]">
                <div className="flex justify-between">
                  <span>Cart Items ({cartItems.length})</span>
                  <span className="text-[#f5f2ed]">₹{rawSubtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount ({appliedCoupon})</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Insulated Luxury Delivery</span>
                  <span className="text-[#f5f2ed]">{shippingCost === 0 ? 'FREE' : '₹250'}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#f5f2ed] pt-2 border-t border-white/10">
                  <span>Final Amount Payable</span>
                  <span className="text-base text-[#C5A059]">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Order Completed Celebration Screen */}
          {currentStep === 5 && (
            <div className="text-center py-6 space-y-6 animate-fadeIn">
              <div className="w-20 h-20 rounded-full bg-[#181818] border-2 border-[#C5A059] text-[#C5A059] flex items-center justify-center mx-auto shadow-2xl shadow-[#C5A059]/25">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <span className="text-xs uppercase font-mono tracking-widest text-[#C5A059]">
                  Order Successfully Placed
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#f5f2ed]">
                  Raise the Spirit of India
                </h3>
                <p className="text-xs text-[#9a9a9a] max-w-md mx-auto">
                  Thank you, <strong className="text-[#f5f2ed]">{fullName}</strong>. Your artisanal spirits have been allocated and prepped for climate-controlled dispatch.
                </p>
              </div>

              {/* Order Reference details box */}
              <div className="max-w-md mx-auto p-5 rounded-2xl bg-[#141414] border border-[#C5A059]/30 text-left space-y-2.5 text-xs text-[#c5c9d6]">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[#717171]">Order ID:</span>
                  <span className="font-mono font-bold text-[#C5A059]">{orderId}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[#717171]">State Excise Pass:</span>
                  <span className="font-mono text-[#f5f2ed]">{transitPassId}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[#717171]">Delivery Destination:</span>
                  <span className="text-[#f5f2ed] font-medium truncate max-w-[220px]">{city}, {selectedState} ({pinCode})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#717171]">Total Paid:</span>
                  <span className="font-bold text-[#C5A059]">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl bg-[#C5A059] hover:bg-[#d4b57a] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-[#C5A059]/20"
                >
                  Return to Spirits Boutique
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer Navigation Buttons (Step 1 - 4) */}
        {currentStep < 5 && (
          <div className="p-6 border-t border-white/10 bg-[#121212]/90 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="px-4 py-2.5 rounded-xl bg-[#181818] text-[#f5f2ed] hover:bg-[#222222] text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-[#181818] text-[#9a9a9a] hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Cancel
              </button>
            )}

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={() => {
                  if (currentStep === 2 && (!ageConfirmed || !termsAgreed)) {
                    alert('Please confirm the legal drinking age attestation to proceed.');
                    return;
                  }
                  setCurrentStep(currentStep + 1);
                }}
                className="px-6 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4b57a] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                disabled={isProcessing}
                onClick={handlePlaceOrder}
                className="px-7 py-3 rounded-xl bg-[#C5A059] hover:bg-[#d4b57a] text-[#0a0a0a] font-bold text-xs uppercase tracking-[0.15em] transition-all duration-300 hover:shadow-xl hover:shadow-[#C5A059]/30 cursor-pointer flex items-center gap-2 disabled:opacity-50"
              >
                {isProcessing ? (
                  <span>Authorizing Concierge...</span>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5 text-[#0a0a0a]" />
                    <span>Pay ₹{finalTotal.toLocaleString('en-IN')} & Place Order</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
