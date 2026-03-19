import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ShoppingCart, Users, Package, MessageSquare, TrendingUp, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

export default function Dashboard() {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  
  // Fetch dashboard data
  const { data: stats, isLoading: statsLoading } = trpc.dashboard.stats.useQuery();
  const { data: recentOrders, isLoading: ordersLoading } = trpc.dashboard.orders.recent.useQuery();
  const { data: customers, isLoading: customersLoading } = trpc.dashboard.customers.list.useQuery();
  const { data: products, isLoading: productsLoading } = trpc.dashboard.products.list.useQuery();
  const { data: messageTemplates, isLoading: templatesLoading } = trpc.dashboard.messages.templates.useQuery();
  const { data: broadcastMessages, isLoading: broadcastsLoading } = trpc.dashboard.messages.broadcasts.useQuery();
  const { data: payments, isLoading: paymentsLoading } = trpc.dashboard.payments.tracking.useQuery();
  const { data: salesReports, isLoading: salesLoading } = trpc.dashboard.sales.reports.useQuery();

  const handleCopyMessage = (content: string, id: number) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    toast.success('বার্তা কপি হয়েছে!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      draft: 'bg-gray-100 text-gray-800',
      sent: 'bg-green-100 text-green-800',
      failed: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPaymentMethodLabel = (method: string) => {
    const labels: Record<string, string> = {
      bkash: 'বিকাশ',
      nagad: 'নগদ',
      cod: 'ক্যাশ অন ডেলিভারি',
    };
    return labels[method] || method;
  };

  return (
    <div className="space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-bangla">আজকের অর্ডার</CardTitle>
            <ShoppingCart className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.todayOrders || 0}</div>
            <p className="text-xs text-muted-foreground font-bangla">গত ২৪ ঘণ্টায়</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-bangla">মোট গ্রাহক</CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalCustomers || 0}</div>
            <p className="text-xs text-muted-foreground font-bangla">সক্রিয় গ্রাহক</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-bangla">মোট অর্ডার</CardTitle>
            <Package className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalOrders || 0}</div>
            <p className="text-xs text-muted-foreground font-bangla">সব সময়ের</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium font-bangla">মোট রাজস্ব</CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">৳{stats?.totalRevenue || '0'}</div>
            <p className="text-xs text-muted-foreground font-bangla">ডেলিভারি সম্পন্ন</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="orders" className="w-full">
        <TabsList className="grid w-full grid-cols-5 font-bangla">
          <TabsTrigger value="orders">অর্ডার</TabsTrigger>
          <TabsTrigger value="customers">গ্রাহক</TabsTrigger>
          <TabsTrigger value="products">পণ্য</TabsTrigger>
          <TabsTrigger value="messages">বার্তা</TabsTrigger>
          <TabsTrigger value="analytics">বিশ্লেষণ</TabsTrigger>
        </TabsList>

        {/* Orders Tab */}
        <TabsContent value="orders" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="font-bangla">সাম্প্রতিক অর্ডার</CardTitle>
              <CardDescription className="font-bangla">সর্বশেষ অর্ডার এবং তাদের স্ট্যাটাস</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-bangla">অর্ডার নম্বর</TableHead>
                      <TableHead className="font-bangla">গ্রাহক</TableHead>
                      <TableHead className="font-bangla">পরিমাণ</TableHead>
                      <TableHead className="font-bangla">পেমেন্ট পদ্ধতি</TableHead>
                      <TableHead className="font-bangla">স্ট্যাটাস</TableHead>
                      <TableHead className="font-bangla">তারিখ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentOrders?.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-mono text-sm">{order.orderNumber}</TableCell>
                        <TableCell>#{order.customerId}</TableCell>
                        <TableCell>৳{order.totalAmount}</TableCell>
                        <TableCell className="font-bangla">{getPaymentMethodLabel(order.paymentMethod)}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(order.status)} variant="outline" >
                            {order.status === 'pending' && 'অপেক্ষমাণ'}
                            {order.status === 'confirmed' && 'নিশ্চিত'}
                            {order.status === 'shipped' && 'পাঠানো হয়েছে'}
                            {order.status === 'delivered' && 'ডেলিভারি হয়েছে'}
                            {order.status === 'cancelled' && 'বাতিল'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{new Date(order.createdAt).toLocaleDateString('bn-BD')}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Customers Tab */}
        <TabsContent value="customers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="font-bangla">গ্রাহক তালিকা</CardTitle>
              <CardDescription className="font-bangla">সমস্ত গ্রাহক এবং তাদের ক্রয় ইতিহাস</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-bangla">নাম</TableHead>
                      <TableHead className="font-bangla">ফোন</TableHead>
                      <TableHead className="font-bangla">ইমেইল</TableHead>
                      <TableHead className="font-bangla">মোট অর্ডার</TableHead>
                      <TableHead className="font-bangla">মোট খরচ</TableHead>
                      <TableHead className="font-bangla">যোগ করা হয়েছে</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {customers?.map((customer) => (
                      <TableRow key={customer.id}>
                        <TableCell className="font-medium">{customer.name}</TableCell>
                        <TableCell>{customer.phone}</TableCell>
                        <TableCell className="text-sm">{customer.email || '-'}</TableCell>
                        <TableCell>{customer.totalOrders}</TableCell>
                        <TableCell>৳{customer.totalSpent}</TableCell>
                        <TableCell className="text-sm">{new Date(customer.createdAt).toLocaleDateString('bn-BD')}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Products Tab */}
        <TabsContent value="products" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="font-bangla">পণ্য ম্যানেজমেন্ট</CardTitle>
              <CardDescription className="font-bangla">সমস্ত পণ্য, মূল্য এবং স্টক</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-bangla">পণ্যের নাম</TableHead>
                      <TableHead className="font-bangla">বিভাগ</TableHead>
                      <TableHead className="font-bangla">মূল্য</TableHead>
                      <TableHead className="font-bangla">স্টক</TableHead>
                      <TableHead className="font-bangla">যোগ করা হয়েছে</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products?.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell className="font-medium">{product.nameBangla}</TableCell>
                        <TableCell className="text-sm font-bangla">
                          {product.category === 'clothing' && 'পোশাক'}
                          {product.category === 'jewelry' && 'জুয়েলারি'}
                          {product.category === 'handicrafts' && 'হ্যান্ডিক্রাফট'}
                          {product.category === 'cosmetics' && 'কসমেটিক্স'}
                          {product.category === 'scarves' && 'স্কার্ফ/শাল'}
                        </TableCell>
                        <TableCell>৳{product.price}</TableCell>
                        <TableCell>
                          <Badge variant={product.stock > 0 ? 'default' : 'destructive'}>
                            {product.stock} {product.stock === 0 && '(স্টক শেষ)'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{new Date(product.createdAt).toLocaleDateString('bn-BD')}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Messages Tab */}
        <TabsContent value="messages" className="space-y-4">
          <Tabs defaultValue="templates" className="w-full">
            <TabsList className="grid w-full grid-cols-2 font-bangla">
              <TabsTrigger value="templates">টেমপ্লেট</TabsTrigger>
              <TabsTrigger value="broadcasts">সম্প্রচার</TabsTrigger>
            </TabsList>

            {/* Message Templates */}
            <TabsContent value="templates" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="font-bangla">বার্তা টেমপ্লেট</CardTitle>
                  <CardDescription className="font-bangla">হোয়াটসঅ্যাপে পাঠানোর জন্য প্রি-রাইটেন বার্তা</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {messageTemplates?.map((template) => (
                    <div key={template.id} className="border rounded-lg p-4 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold font-bangla">{template.title}</h4>
                          <p className="text-sm text-muted-foreground font-bangla mt-1">{template.contentBangla}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleCopyMessage(template.contentBangla, template.id)}
                          className="flex items-center gap-2"
                        >
                          {copiedId === template.id ? (
                            <>
                              <Check className="h-4 w-4" />
                              <span className="font-bangla">কপি হয়েছে</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              <span className="font-bangla">কপি করুন</span>
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Broadcast Messages */}
            <TabsContent value="broadcasts" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="font-bangla">সম্প্রচার বার্তা</CardTitle>
                  <CardDescription className="font-bangla">সমস্ত গ্রাহকদের কাছে পাঠানো বার্তা</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="font-bangla">শিরোনাম</TableHead>
                          <TableHead className="font-bangla">স্ট্যাটাস</TableHead>
                          <TableHead className="font-bangla">প্রাপক</TableHead>
                          <TableHead className="font-bangla">পাঠানো হয়েছে</TableHead>
                          <TableHead className="font-bangla">তারিখ</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {broadcastMessages?.map((msg) => (
                          <TableRow key={msg.id}>
                            <TableCell className="font-medium">{msg.title}</TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(msg.status)} variant="outline">
                                {msg.status === 'draft' && 'খসড়া'}
                                {msg.status === 'sent' && 'পাঠানো হয়েছে'}
                                {msg.status === 'failed' && 'ব্যর্থ'}
                                {msg.status === 'scheduled' && 'নির্ধারিত'}
                              </Badge>
                            </TableCell>
                            <TableCell>{msg.recipientCount}</TableCell>
                            <TableCell>{msg.sentCount}</TableCell>
                            <TableCell className="text-sm">{new Date(msg.createdAt).toLocaleDateString('bn-BD')}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Payment Method Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="font-bangla">পেমেন্ট পদ্ধতি বিতরণ</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'বিকাশ', value: payments?.filter(p => p.paymentMethod === 'bkash').length || 0 },
                          { name: 'নগদ', value: payments?.filter(p => p.paymentMethod === 'nagad').length || 0 },
                          { name: 'ক্যাশ অন ডেলিভারি', value: payments?.filter(p => p.paymentMethod === 'cod').length || 0 },
                        ]}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        <Cell fill="#3b82f6" />
                        <Cell fill="#8b5cf6" />
                        <Cell fill="#ec4899" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Payment Status */}
            <Card>
              <CardHeader>
                <CardTitle className="font-bangla">পেমেন্ট ট্র্যাকিং</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bangla">সম্পন্ন</span>
                    <span className="text-2xl font-bold text-green-600">{payments?.filter(p => p.status === 'completed').length || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bangla">অপেক্ষমাণ</span>
                    <span className="text-2xl font-bold text-yellow-600">{payments?.filter(p => p.status === 'pending').length || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bangla">ব্যর্থ</span>
                    <span className="text-2xl font-bold text-red-600">{payments?.filter(p => p.status === 'failed').length || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bangla">ফেরত</span>
                    <span className="text-2xl font-bold text-blue-600">{payments?.filter(p => p.status === 'refunded').length || 0}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sales Trend */}
          <Card>
            <CardHeader>
              <CardTitle className="font-bangla">বিক্রয় প্রবণতা</CardTitle>
              <CardDescription className="font-bangla">গত ৩০ দিনের বিক্রয় ডেটা</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesReports || []}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="totalSales" stroke="#3b82f6" name="মোট বিক্রয়" />
                    <Line type="monotone" dataKey="orderCount" stroke="#8b5cf6" name="অর্ডার সংখ্যা" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
