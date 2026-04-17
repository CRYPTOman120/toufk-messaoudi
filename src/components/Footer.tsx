import React from 'react';
import { GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-emerald-600 text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-emerald-900 dark:text-emerald-100">DzStudy</span>
            </div>
            <p className="max-w-xs text-muted-foreground text-right" dir="rtl">
              منصة تعليمية جزائرية تهدف لتوفير كافة الموارد الدراسية من دروس واختبارات لجميع الأطوار التعليمية.
            </p>
          </div>
          
          <div className="text-right" dir="rtl">
            <h3 className="font-bold mb-4">الأطوار التعليمية</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="/level/primary" className="hover:text-emerald-600">التعليم الابتدائي</a></li>
              <li><a href="/level/middle" className="hover:text-emerald-600">التعليم المتوسط</a></li>
              <li><a href="/level/high" className="hover:text-emerald-600">التعليم الثانوي</a></li>
            </ul>
          </div>

          <div className="text-right" dir="rtl">
            <h3 className="font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="/about" className="hover:text-emerald-600">عن المنصة</a></li>
              <li><a href="/contact" className="hover:text-emerald-600">اتصل بنا</a></li>
              <li><a href="/privacy" className="hover:text-emerald-600">سياسة الخصوصية</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} DzStudy. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
