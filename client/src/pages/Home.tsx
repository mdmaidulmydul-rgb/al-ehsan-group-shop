import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              A
            </div>
            <div>
              <h1 className="text-2xl font-bold text-blue-600">Al Ehsan Group</h1>
              <p className="text-sm text-gray-600 font-bangla">অনলাইন শপ</p>
            </div>
          </div>
          <Button 
            onClick={() => setLocation('/dashboard')}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <span className="font-bangla">ড্যাশবোর্ড দেখুন</span>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-5xl font-bold text-blue-900">
              Al Ehsan Group
            </h2>
            <p className="text-2xl font-bangla text-blue-700">
              অনলাইন শপ ও ব্যবসা ব্যবস্থাপনা
            </p>
          </div>

          <p className="text-lg text-gray-700 font-bangla leading-relaxed">
            আমরা আপনাকে সর্বোত্তম মানের পোশাক, গহনা, হস্তশিল্প এবং প্রসাধনী পণ্য সরবরাহ করি।
            আমাদের ব্যবসা ব্যবস্থাপনা ড্যাশবোর্ড ব্যবহার করে আপনার অর্ডার, গ্রাহক এবং বিক্রয় সহজেই পরিচালনা করুন।
          </p>

          <div className="flex gap-4 justify-center pt-8">
            <Button 
              onClick={() => setLocation('/dashboard')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-bangla"
            >
              ড্যাশবোর্ড অ্যাক্সেস করুন
            </Button>
            <Button 
              variant="outline"
              className="px-8 py-6 text-lg font-bangla border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              আরও জানুন
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 text-blue-900 font-bangla">
            ড্যাশবোর্ডের বৈশিষ্ট্য
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-blue-50 rounded-lg">
              <div className="text-4xl mb-4">📊</div>
              <h4 className="text-xl font-bold mb-2 font-bangla">বিক্রয় বিশ্লেষণ</h4>
              <p className="text-gray-700 font-bangla">
                রিয়েল-টাইম বিক্রয় ডেটা এবং চার্ট দেখুন
              </p>
            </div>

            <div className="p-6 bg-blue-50 rounded-lg">
              <div className="text-4xl mb-4">📦</div>
              <h4 className="text-xl font-bold mb-2 font-bangla">অর্ডার ব্যবস্থাপনা</h4>
              <p className="text-gray-700 font-bangla">
                সব অর্ডার এক জায়গায় পরিচালনা করুন
              </p>
            </div>

            <div className="p-6 bg-blue-50 rounded-lg">
              <div className="text-4xl mb-4">👥</div>
              <h4 className="text-xl font-bold mb-2 font-bangla">গ্রাহক ব্যবস্থাপনা</h4>
              <p className="text-gray-700 font-bangla">
                গ্রাহক তথ্য এবং ক্রয় ইতিহাস দেখুন
              </p>
            </div>

            <div className="p-6 bg-blue-50 rounded-lg">
              <div className="text-4xl mb-4">💬</div>
              <h4 className="text-xl font-bold mb-2 font-bangla">বার্তা টেমপ্লেট</h4>
              <p className="text-gray-700 font-bangla">
                হোয়াটসঅ্যাপের জন্য প্রি-রাইটেন বার্তা
              </p>
            </div>

            <div className="p-6 bg-blue-50 rounded-lg">
              <div className="text-4xl mb-4">💳</div>
              <h4 className="text-xl font-bold mb-2 font-bangla">পেমেন্ট ট্র্যাকিং</h4>
              <p className="text-gray-700 font-bangla">
                বিকাশ, নগদ এবং ক্যাশ অন ডেলিভারি ট্র্যাক করুন
              </p>
            </div>

            <div className="p-6 bg-blue-50 rounded-lg">
              <div className="text-4xl mb-4">📢</div>
              <h4 className="text-xl font-bold mb-2 font-bangla">সম্প্রচার বার্তা</h4>
              <p className="text-gray-700 font-bangla">
                সব গ্রাহকদের কাছে বার্তা পাঠান
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16">
        <div className="container mx-auto px-4 text-center text-white space-y-6">
          <h3 className="text-3xl font-bold font-bangla">
            এখনই আপনার ব্যবসা পরিচালনা শুরু করুন
          </h3>
          <p className="text-lg font-bangla">
            আমাদের সম্পূর্ণ বিনামূল্যে ড্যাশবোর্ড ব্যবহার করুন এবং আপনার ব্যবসা বৃদ্ধি করুন।
          </p>
          <Button 
            onClick={() => setLocation('/dashboard')}
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg font-bangla font-bold"
          >
            ড্যাশবোর্ড খুলুন
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-lg font-bold mb-4 font-bangla">Al Ehsan Group</h4>
              <p className="text-gray-400 font-bangla">
                আমরা আপনার ব্যবসায়িক সাফল্যের জন্য প্রতিশ্রুতিবদ্ধ।
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4 font-bangla">দ্রুত লিঙ্ক</h4>
              <ul className="space-y-2 text-gray-400 font-bangla">
                <li><a href="#" className="hover:text-white">ড্যাশবোর্ড</a></li>
                <li><a href="#" className="hover:text-white">সম্পর্কে</a></li>
                <li><a href="#" className="hover:text-white">যোগাযোগ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4 font-bangla">যোগাযোগ করুন</h4>
              <p className="text-gray-400 font-bangla">
                <a href="https://chat.whatsapp.com/BxjJL85SQd401e4ki543Bk" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  WhatsApp গ্রুপে যোগ দিন
                </a>
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 font-bangla">
            <p>© ২০২৬ Al Ehsan Group. সর্বাধিকার সংরক্ষিত।</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
