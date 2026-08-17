import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Gift, Sparkles, ShieldCheck, Tag, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
  userState: string;
  appliedCoupon: string;
  onApplyCoupon: (code: string) => { success: boolean; message: string };
  discountAmount: number;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  userState,
  appliedCoupon,
  onApplyCoupon,
  discountAmount,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const rawSubtotal = cartItems.reduce((sum, item) => {
    const itemBasePrice = item.product.price;
    const engravingExtra = item.customEngraving ? 450 : 0;
    const giftExtra = item.giftWrap ? 850 : 0;
    return sum + (itemBasePrice + engravingExtra + giftExtra) * item.quantity;
  }, 0);

  const freeShippingThreshold = 5000;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - rawSubtotal);
  const finalTotal = Math.max(0, rawSubtotal - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = onApplyCoupon(couponInput.trim());
    setCouponFeedback(res);
    if (res.success) {
      setCouponInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0a0a0a] border-l border-[#C5A059]/30 shadow-2xl flex flex-col justify-between text-left">
          
          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#121212]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#181818] border border-[#C5A059]/40 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
              </div>
              <div>
                <h3 className="font-serif-luxury text-base font-bold text-[#f5f2ed]">
                  Your Personal Bar
                </h3>
                <div className="text-[11px] text-[#9a9a9a]">
                  {cartItems.length} {cartItems.length === 1 ? 'bottle' : 'bottles'} selected
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#9a9a9a] hover:text-white hover:bg-white/5 cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="px-5 py-3 bg-[#141414] border-b border-white/5 text-xs text-[#9a9a9a]">
            {remainingForFreeShipping > 0 ? (
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px]">
                  <span>Add <strong className="text-[#C5A059]">₹{remainingForFreeShipping.toLocaleString('en-IN')}</strong> for Free Luxury Courier</span>
                  <span>{Math.round((rawSubtotal / freeShippingThreshold) * 100)}%</span>
                </div>
                <div className="w-full bg-[#202020] h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#C5A059] h-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (rawSubtotal / freeShippingThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-xs">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Unlocked Complimentary Insulated Courier in {userState}!</span>
              </div>
            )}
          </div>

          {/* Scrollable Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#141414] text-[#C5A059] flex items-center justify-center mx-auto text-2xl border border-white/10">
                  🥃
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif-luxury text-base font-bold text-[#f5f2ed]">
                    Your Bar is currently empty
                  </h4>
                  <p className="text-xs text-[#717171] max-w-xs mx-auto">
                    Explore our award-winning Single Malts, Craft Gins, and Solera Rums to begin your tasting journey.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-[#C5A059] text-[#0a0a0a] text-xs font-bold uppercase tracking-wider hover:bg-[#d4b57a] transition-colors cursor-pointer"
                >
                  Discover Spirits
                </button>
              </div>
            ) : (
              cartItems.map((item) => {
                const itemTotal =
                  (item.product.price +
                    (item.customEngraving ? 450 : 0) +
                    (item.giftWrap ? 850 : 0)) *
                  item.quantity;

                return (
                  <div
                    key={item.product.id}
                    className="p-4 rounded-2xl bg-[#121212] border border-white/5 flex gap-3 text-left relative"
                  >
                    {/* Bottle thumbnail */}
                    <div className="w-16 h-20 rounded-xl bg-[#181818] p-1 flex items-center justify-center shrink-0 border border-white/5">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="max-h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Bottle info */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="text-[10px] uppercase tracking-wider text-[#C5A059] font-semibold">
                        {item.product.category} • {item.product.abv}% ABV
                      </div>
                      <h4 className="font-serif-luxury text-xs sm:text-sm font-bold text-[#f5f2ed] truncate">
                        {item.product.name}
                      </h4>

                      {/* Customization pills */}
                      {item.customEngraving && (
                        <div className="text-[10px] text-[#f5f2ed] bg-[#1a1a1a] px-2 py-0.5 rounded border border-[#C5A059]/30 inline-block truncate max-w-[200px]">
                          ✒️ Engraving: "{item.customEngraving}"
                        </div>
                      )}
                      {item.giftWrap && (
                        <div className="text-[10px] text-[#C5A059] flex items-center gap-1">
                          <Gift className="w-3 h-3" /> Teakwood Gift Box
                        </div>
                      )}

                      {/* Price & Quantity Controls */}
                      <div className="flex items-center justify-between pt-2">
                        <div className="text-xs font-bold text-[#f5f2ed]">
                          ₹{itemTotal.toLocaleString('en-IN')}
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="flex items-center bg-[#181818] rounded-lg border border-white/10 p-0.5">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, -1)}
                              className="w-5 h-5 flex items-center justify-center text-xs text-[#9a9a9a] hover:text-white"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, 1)}
                              className="w-5 h-5 flex items-center justify-center text-xs text-[#9a9a9a] hover:text-white"
                            >
                              +
                            </button>
                          </div>

                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="p-1 text-[#717171] hover:text-red-400 transition-colors"
                            title="Remove bottle"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer & Checkout Action */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-white/10 bg-[#121212] space-y-4">
              
              {/* Coupon Code Section */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#C5A059]" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Coupon (Try STSPFIRST10)"
                    className="w-full bg-[#181818] border border-white/10 rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-[#717171] uppercase focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3 py-2 bg-[#1f1f1f] hover:bg-[#282828] border border-white/10 text-xs text-[#f5f2ed] rounded-xl font-medium cursor-pointer"
                >
                  Apply
                </button>
              </form>

              {appliedCoupon && (
                <div className="p-2 rounded-lg bg-[#C5A059]/15 border border-[#C5A059]/30 text-xs text-[#C5A059] flex items-center justify-between">
                  <span>Coupon <strong>{appliedCoupon}</strong> Applied</span>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              {couponFeedback && !appliedCoupon && (
                <div className="text-[11px] text-amber-400">
                  {couponFeedback.message}
                </div>
              )}

              {/* Subtotal Calculations */}
              <div className="space-y-1.5 text-xs text-[#9a9a9a]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#f5f2ed]">₹{rawSubtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>State Excise & GST</span>
                  <span className="text-emerald-400">Included</span>
                </div>
                <div className="flex justify-between">
                  <span>Insulated Luxury Courier</span>
                  <span className="text-[#f5f2ed]">
                    {remainingForFreeShipping === 0 ? 'FREE' : '₹250'}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#f5f2ed] pt-2 border-t border-white/10">
                  <span>Total Due</span>
                  <span className="text-base text-[#C5A059]">
                    ₹{(finalTotal + (remainingForFreeShipping === 0 ? 0 : 250)).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full py-3.5 px-6 rounded-xl bg-[#C5A059] hover:bg-[#d4b57a] text-[#0a0a0a] font-bold text-xs uppercase tracking-[0.15em] transition-all duration-300 hover:shadow-xl hover:shadow-[#C5A059]/25 hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Proceed to Luxury Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#0a0a0a]" />
              </button>

              <div className="text-[10px] text-[#717171] text-center flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>100% Encrypted & State Excise Compliant</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
