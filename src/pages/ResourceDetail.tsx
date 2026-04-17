import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Download, Eye, Share2, Calendar, User, FileText } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

export default function ResourceDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground" dir="rtl">
        <Link to="/" className="hover:text-emerald-600">الرئيسية</Link>
        <ChevronRight className="h-4 w-4 rotate-180" />
        <Link to="/level/high" className="hover:text-emerald-600">التعليم الثانوي</Link>
        <ChevronRight className="h-4 w-4 rotate-180" />
        <Link to="/grade/3as" className="hover:text-emerald-600">السنة الثالثة ثانوي</Link>
        <ChevronRight className="h-4 w-4 rotate-180" />
        <span className="text-foreground font-medium">تفاصيل المورد</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-3" dir="rtl">
        <div className="lg:col-span-2">
          <Card className="mb-8">
            <CardHeader>
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge className="bg-emerald-600">الرياضيات</Badge>
                <Badge variant="secondary">بكالوريا 2023</Badge>
                <Badge variant="outline">اختبار</Badge>
              </div>
              <CardTitle className="text-3xl font-bold">موضوع الرياضيات بكالوريا 2023 - الشعبة العلمية</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-8 aspect-[16/9] w-full rounded-lg bg-slate-100 flex items-center justify-center dark:bg-slate-800">
                <div className="text-center">
                  <FileText className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">معاينة الملف متاحة هنا</p>
                  <Button variant="link" className="text-emerald-600">فتح في نافذة جديدة</Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                  <Download className="ml-2 h-5 w-5" />
                  تحميل الملف (PDF)
                </Button>
                <Button size="lg" variant="outline" className="flex-1">
                  <Share2 className="ml-2 h-5 w-5" />
                  مشاركة
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>وصف المورد</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                هذا المورد يحتوي على موضوع الرياضيات لشهادة البكالوريا دورة جوان 2023، الشعبة العلمية (علوم تجريبية، رياضيات، تقني رياضي). 
                يتضمن الموضوع تمارين حول المتتاليات، الدوال، الأعداد المركبة، والاحتمالات.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>معلومات الملف</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <User className="h-4 w-4" /> الناشر
                </span>
                <span className="font-medium">أستاذ أحمد</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" /> التاريخ
                </span>
                <span className="font-medium">15 أكتوبر 2023</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Download className="h-4 w-4" /> التحميلات
                </span>
                <span className="font-medium">1,245</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Eye className="h-4 w-4" /> المشاهدات
                </span>
                <span className="font-medium">5,670</span>
              </div>
              <div className="pt-4">
                <h4 className="mb-4 font-bold">موارد ذات صلة</h4>
                <div className="space-y-3">
                  {[1, 2, 3].map(i => (
                    <Link key={i} to="#" className="block group">
                      <p className="text-sm font-medium group-hover:text-emerald-600">حل موضوع الرياضيات بكالوريا 2023</p>
                      <span className="text-xs text-muted-foreground">منذ أسبوع</span>
                    </Link>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
