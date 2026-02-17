import React, { useState } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onCartClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onCartClick }) => {
  const { itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm transition-smooth">
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-brand rounded-lg flex items-center justify-center text-white font-bold text-lg">
              A
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-brand-blue">Al Ehsan</h1>
              <p className="text-xs text-brand-brown bangla-text">অনলাইন শপ</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#categories" className="text-sm font-medium text-foreground hover:text-brand-blue transition-smooth">
              <span className="bangla-text">বিভাগ</span>
            </a>
            <a href="#featured" className="text-sm font-medium text-foreground hover:text-brand-blue transition-smooth">
              <span className="bangla-text">পণ্য</span>
            </a>
            <a href="#about" className="text-sm font-medium text-foreground hover:text-brand-blue transition-smooth">
              <span className="bangla-text">আমাদের সম্পর্কে</span>
            </a>
            <a href="#payment" className="text-sm font-medium text-foreground hover:text-brand-blue transition-smooth">
              <span className="bangla-text">পেমেন্ট</span>
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Button
              onClick={onCartClick}
              variant="outline"
              size="sm"
              className="relative transition-smooth hover:bg-brand-cream"
            >
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-blue text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {itemCount}
                </span>
              )}
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-border">
            <a href="#categories" className="block py-2 text-sm font-medium text-foreground hover:text-brand-blue">
              <span className="bangla-text">বিভাগ</span>
            </a>
            <a href="#featured" className="block py-2 text-sm font-medium text-foreground hover:text-brand-blue">
              <span className="bangla-text">পণ্য</span>
            </a>
            <a href="#about" className="block py-2 text-sm font-medium text-foreground hover:text-brand-blue">
              <span className="bangla-text">আমাদের সম্পর্কে</span>
            </a>
            <a href="#payment" className="block py-2 text-sm font-medium text-foreground hover:text-brand-blue">
              <span className="bangla-text">পেমেন্ট</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};
