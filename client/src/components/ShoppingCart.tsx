import React, { useState } from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';

interface ShoppingCartProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ShoppingCart: React.FC<ShoppingCartProps> = ({ open, onOpenChange }) => {
  const { items, removeFromCart, updateQuantity, clearCart, total } = useCart();
  const [selectedPayment, setSelectedPayment] = useState<string>('');

  const handleCheckout = () => {
    if (!selectedPayment) {
      toast.error('অনুগ্রহ করে একটি পেমেন্ট পদ্ধতি নির্বাচন করুন');
      return;
    }

    if (items.length === 0) {
      toast.error('আপনার কার্ট খালি আছে');
      return;
    }

    const itemsList = items
      .map((item) => `${item.nameBangla} (${item.quantity}x ৳${item.price})`)
      .join('\n');

    const message = `আমি এই পণ্যগুলি অর্ডার করতে চাই:\n\n${itemsList}\n\nমোট: ৳${total}\nপেমেন্ট পদ্ধতি: ${selectedPayment}`;

    const whatsappUrl = `https://chat.whatsapp.com/BxjJL85SQd401e4ki543Bk`;
    window.open(whatsappUrl, '_blank');

    toast.success('আপনার অর্ডার তৈরি হয়েছে! WhatsApp এ আমাদের সাথে যোগাযোগ করুন।');
    clearCart();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="bangla-text text-2xl">আপনার কার্ট</DialogTitle>
        </DialogHeader>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground bangla-text mb-4">আপনার কার্ট খালি আছে</p>
            <Button
              onClick={() => onOpenChange(false)}
              variant="outline"
              className="bangla-text"
            >
              কেনাকাটা চালিয়ে যান
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Cart Items */}
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 pb-4 border-b border-border"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{item.name}</h4>
                    <p className="text-sm text-muted-foreground bangla-text">
                      {item.nameBangla}
                    </p>
                    <p className="text-sm font-bold text-brand-blue mt-1">
                      ৳{item.price}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        updateQuantity(item.id, Math.max(1, item.quantity - 1))
                      }
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-8 text-center font-semibold">
                      {item.quantity}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Remove Button */}
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => removeFromCart(item.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Payment Methods */}
            <div className="space-y-3 border-t border-border pt-4">
              <h3 className="font-semibold bangla-text">পেমেন্ট পদ্ধতি নির্বাচন করুন</h3>
              <div className="space-y-2">
                {[
                  { id: 'bkash', label: 'বিকাশ (bKash)', emoji: '📱' },
                  { id: 'nagad', label: 'নগদ (Nagad)', emoji: '💳' },
                  { id: 'cod', label: 'ক্যাশ অন ডেলিভারি', emoji: '🚚' },
                ].map((method) => (
                  <label
                    key={method.id}
                    className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-brand-cream transition-smooth"
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={selectedPayment === method.id}
                      onChange={(e) => setSelectedPayment(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-lg">{method.emoji}</span>
                    <span className="bangla-text font-medium">{method.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Total and Checkout */}
            <div className="border-t border-border pt-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold bangla-text">মোট:</span>
                <span className="text-3xl font-bold text-brand-blue">৳{total}</span>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => onOpenChange(false)}
                  variant="outline"
                  className="flex-1 bangla-text"
                >
                  চালিয়ে যান
                </Button>
                <Button
                  onClick={handleCheckout}
                  className="flex-1 bg-brand-blue hover:bg-brand-blue/90 text-white bangla-text"
                >
                  অর্ডার করুন
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
