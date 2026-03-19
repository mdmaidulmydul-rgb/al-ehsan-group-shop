import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Users, ShoppingCart, MessageSquare, Package, TrendingUp } from "lucide-react";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 flex flex-col items-center justify-center p-4">
        <div className="text-center max-w-2xl">
          <div className="mb-8">
            <div className="inline-block bg-white/20 backdrop-blur-sm p-6 rounded-2xl mb-6">
              <div className="text-6xl font-bold text-white">A</div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Al Ehsan Group</h1>
          <h2 className="text-2xl md:text-3xl text-blue-100 mb-6 font-bangla">অটোমেশন ড্যাশবোর্ড</h2>
          <p className="text-xl text-blue-100 mb-8">আপনার ই-কমার্স ব্যবসা পরিচালনা করুন সহজে এবং দক্ষতার সাথে</p>
          <a href={getLoginUrl()}>
            <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 font-semibold px-8 py-6 text-lg">
              ড্যাশবোর্ড অ্যাক্সেস করুন
            </Button>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-blue-900 mb-2">স্বাগতম, {user?.name}!</h1>
          <p className="text-muted-foreground font-bangla">আপনার ব্যবসা পরিচালনা করুন একটি জায়গা থেকে</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-medium font-bangla">অর্ডার ম্যানেজমেন্ট</CardTitle>
              <ShoppingCart className="h-6 w-6 text-blue-600" />
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground font-bangla">আপনার সমস্ত অর্ডার পরিচালনা করুন এবং স্ট্যাটাস আপডেট করুন</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-medium font-bangla">গ্রাহক ব্যবস্থাপনা</CardTitle>
              <Users className="h-6 w-6 text-blue-600" />
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground font-bangla">গ্রাহক তথ্য এবং ক্রয় ইতিহাস দেখুন</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-medium font-bangla">পণ্য ম্যানেজমেন্ট</CardTitle>
              <Package className="h-6 w-6 text-blue-600" />
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground font-bangla">পণ্য, মূল্য এবং স্টক পরিচালনা করুন</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-medium font-bangla">বার্তা টেমপ্লেট</CardTitle>
              <MessageSquare className="h-6 w-6 text-blue-600" />
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground font-bangla">স্বয়ংক্রিয় বার্তা টেমপ্লেট তৈরি করুন</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-medium font-bangla">পেমেন্ট ট্র্যাকিং</CardTitle>
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground font-bangla">বিকাশ, নগদ এবং ক্যাশ অন ডেলিভারি ট্র্যাক করুন</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-medium font-bangla">বিক্রয় রিপোর্ট</CardTitle>
              <BarChart3 className="h-6 w-6 text-blue-600" />
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground font-bangla">দৈনিক, সাপ্তাহিক এবং মাসিক বিক্রয় বিশ্লেষণ</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-bangla">দ্রুত শুরু করুন</CardTitle>
            <CardDescription className="font-bangla">নিচের বৈশিষ্ট্যগুলি অ্যাক্সেস করতে সাইডবার ব্যবহার করুন</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="outline" className="h-auto py-4 font-bangla" disabled>
                <ShoppingCart className="mr-2 h-5 w-5" />
                অর্ডার দেখুন
              </Button>
              <Button variant="outline" className="h-auto py-4 font-bangla" disabled>
                <Users className="mr-2 h-5 w-5" />
                গ্রাহক তালিকা
              </Button>
              <Button variant="outline" className="h-auto py-4 font-bangla" disabled>
                <Package className="mr-2 h-5 w-5" />
                পণ্য পরিচালনা
              </Button>
              <Button variant="outline" className="h-auto py-4 font-bangla" disabled>
                <BarChart3 className="mr-2 h-5 w-5" />
                বিক্রয় রিপোর্ট
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
