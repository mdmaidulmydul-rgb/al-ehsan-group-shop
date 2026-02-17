import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { ShoppingCart } from '@/components/ShoppingCart';
import { Button } from '@/components/ui/button';
import { products, categories } from '@/lib/products';

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  return (
    <div className="min-h-screen bg-background">
      <Header onCartClick={() => setCartOpen(true)} />
      <ShoppingCart open={cartOpen} onOpenChange={setCartOpen} />

      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="container py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-brand-blue mb-2">
                  Al Ehsan Group
                </h1>
                <h2 className="text-2xl md:text-3xl font-bold text-brand-brown bangla-text">
                  অনলাইন শপ
                </h2>
              </div>
              <p className="text-lg text-foreground max-w-lg">
                আমরা আপনাকে সর্বোত্তম মানের পোশাক, গহনা, হস্তশিল্প এবং প্রসাধনী পণ্য সরবরাহ করি।
              </p>
              <div className="flex gap-4">
                <Button
                  onClick={() => {
                    const element = document.getElementById('featured');
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-brand-blue hover:bg-brand-blue/90 text-white bangla-text px-8"
                >
                  কেনাকাটা শুরু করুন
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    const element = document.getElementById('about');
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bangla-text"
                >
                  আমাদের সম্পর্কে জানুন
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/24nIz3cUKe4506PwvlxajZ/sandbox/FtJMub0YGJM1iUTojmHhE8-img-1_1771291215000_na1fn_aGVyby1iYW5uZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80"
                alt="Hero Banner"
                className="w-full h-auto rounded-lg shadow-artisan-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="bg-brand-cream py-12 md:py-16">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-brand-blue">
            বিভাগ
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto bangla-text">
            আমাদের বিভিন্ন পণ্য বিভাগ থেকে আপনার পছন্দের আইটেম খুঁজে পান
          </p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`p-4 rounded-lg font-semibold transition-smooth text-center bangla-text ${
                selectedCategory === null
                  ? 'bg-brand-blue text-white shadow-artisan'
                  : 'bg-white text-foreground hover:bg-brand-blue hover:text-white'
              }`}
            >
              সব পণ্য
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-4 rounded-lg font-semibold transition-smooth text-center bangla-text ${
                  selectedCategory === category.id
                    ? 'bg-brand-blue text-white shadow-artisan'
                    : 'bg-white text-foreground hover:bg-brand-blue hover:text-white'
                }`}
              >
                {category.nameBangla}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="featured" className="py-12 md:py-20">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-brand-blue">
            আমাদের পণ্য
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto bangla-text">
            সর্বোচ্চ মানের হস্তনির্মিত এবং নির্বাচিত পণ্যের বিশাল সংগ্রহ
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground bangla-text text-lg">
                এই বিভাগে কোনো পণ্য নেই
              </p>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-brand-cream py-12 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/24nIz3cUKe4506PwvlxajZ/sandbox/FtJMub0YGJM1iUTojmHhE8-img-3_1771291212000_na1fn_cHJvZHVjdC1zaG93Y2FzZS1jbG90aGluZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80"
                alt="About Us"
                className="w-full h-auto rounded-lg shadow-artisan-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-blue">
                আমাদের সম্পর্কে
              </h2>
              <div className="space-y-4 bangla-text text-foreground">
                <p>
                  Al Ehsan Group একটি বিশ্বস্ত অনলাইন শপ যা উচ্চমানের পোশাক, গহনা, হস্তশিল্প এবং প্রসাধনী পণ্য সরবরাহ করে।
                </p>
                <p>
                  আমরা আমাদের গ্রাহকদের সন্তুষ্টিকে সর্বোচ্চ অগ্রাধিকার দিই এবং প্রতিটি পণ্যে গুণমান নিশ্চিত করি।
                </p>
                <p>
                  আমাদের সংগ্রহ ঐতিহ্যবাহী কারুশিল্প এবং আধুনিক ডিজাইনের নিখুঁত মিশ্রণ।
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-brand-blue">১০০+</p>
                  <p className="text-sm text-muted-foreground bangla-text">পণ্য</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-brand-blue">৫০০+</p>
                  <p className="text-sm text-muted-foreground bangla-text">সন্তুষ্ট গ্রাহক</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-brand-blue">২৪/৭</p>
                  <p className="text-sm text-muted-foreground bangla-text">সহায়তা</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Methods Section */}
      <section id="payment" className="py-12 md:py-20">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-brand-blue">
            পেমেন্ট পদ্ধতি
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto bangla-text">
            আমরা একাধিক নিরাপদ পেমেন্ট পদ্ধতি গ্রহণ করি
          </p>

          <div className="relative">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/24nIz3cUKe4506PwvlxajZ/sandbox/FtJMub0YGJM1iUTojmHhE8-img-5_1771291219000_na1fn_cGF5bWVudC1tZXRob2RzLWJhbm5lcg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80"
              alt="Payment Methods"
              className="w-full h-auto rounded-lg shadow-artisan-lg"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { name: 'বিকাশ (bKash)', emoji: '📱', desc: 'মোবাইল ব্যাংকিং সেবা' },
              { name: 'নগদ (Nagad)', emoji: '💳', desc: 'ডিজিটাল পেমেন্ট' },
              { name: 'ক্যাশ অন ডেলিভারি', emoji: '🚚', desc: 'ডেলিভারিতে নগদ পরিশোধ' },
            ].map((method, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-artisan text-center hover:shadow-artisan-lg transition-smooth"
              >
                <p className="text-4xl mb-3">{method.emoji}</p>
                <h3 className="text-lg font-semibold text-foreground bangla-text mb-2">
                  {method.name}
                </h3>
                <p className="text-sm text-muted-foreground bangla-text">
                  {method.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-charcoal text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Al Ehsan Group</h3>
              <p className="text-sm text-gray-400 bangla-text">
                আমরা আপনার পছন্দের পণ্য সরবরাহে প্রতিশ্রুতিবদ্ধ।
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 bangla-text">বিভাগ</h4>
              <ul className="space-y-2 text-sm text-gray-400 bangla-text">
                <li><a href="#" className="hover:text-white transition-smooth">পোশাক</a></li>
                <li><a href="#" className="hover:text-white transition-smooth">জুয়েলারি</a></li>
                <li><a href="#" className="hover:text-white transition-smooth">হ্যান্ডিক্রাফট</a></li>
                <li><a href="#" className="hover:text-white transition-smooth">কসমেটিক্স</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 bangla-text">সহায়তা</h4>
              <ul className="space-y-2 text-sm text-gray-400 bangla-text">
                <li><a href="#" className="hover:text-white transition-smooth">যোগাযোগ করুন</a></li>
                <li><a href="#" className="hover:text-white transition-smooth">শর্তাবলী</a></li>
                <li><a href="#" className="hover:text-white transition-smooth">গোপনীয়তা নীতি</a></li>
                <li><a href="#" className="hover:text-white transition-smooth">ফেরত নীতি</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 bangla-text">আমাদের সাথে যোগাযোগ করুন</h4>
              <a
                href="https://chat.whatsapp.com/BxjJL85SQd401e4ki543Bk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-smooth bangla-text"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp এ যোগ দিন
              </a>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8">
            <p className="text-center text-sm text-gray-400 bangla-text">
              © ২০২৬ Al Ehsan Group Online Shop. সর্বাধিকার সংরক্ষিত।
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
