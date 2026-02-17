import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/lib/products';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      nameBangla: product.nameBangla,
      price: product.price,
      image: product.image,
    });
    toast.success(`${product.nameBangla} কার্টে যোগ করা হয়েছে!`);
  };

  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-artisan hover:shadow-artisan-lg transition-smooth hover:-translate-y-1">
      {/* Product Image */}
      <div className="relative overflow-hidden h-64 bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-500"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-smooth" />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="mb-2">
          <p className="text-xs text-brand-brown bangla-text font-medium uppercase tracking-wide">
            {product.categoryBangla}
          </p>
          <h3 className="text-lg font-semibold text-foreground mt-1 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground bangla-text mt-1 line-clamp-1">
            {product.nameBangla}
          </p>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Price and Button */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-brand-blue">
              ৳{product.price}
            </span>
            <span className="text-xs text-muted-foreground bangla-text">মূল্য</span>
          </div>
          <Button
            onClick={handleAddToCart}
            size="sm"
            className="bg-brand-blue hover:bg-brand-blue/90 text-white gap-2 transition-smooth"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline bangla-text">যোগ করুন</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
