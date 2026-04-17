import React from 'react';
import { Link } from 'react-router-dom';
import { FileQuestion, Home, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-slate-50 text-slate-400 dark:bg-slate-900 transition-transform hover:scale-110">
        <FileQuestion className="h-12 w-12" />
      </div>
      
      <h1 className="mb-4 text-6xl font-black tracking-tight text-slate-900 dark:text-slate-100">404</h1>
      <h2 className="mb-6 text-2xl font-bold text-slate-700 dark:text-slate-300">الصفحة غير موجودة</h2>
      
      <p className="mb-10 max-w-md text-lg text-muted-foreground" dir="rtl">
        عذراً، الصفحة التي تبحث عنها قد تم نقلها، حذفها، أو أنها لم تكن موجودة من الأساس.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link to="/">
          <Button className="bg-emerald-600 hover:bg-emerald-700 h-11 px-8">
            <Home className="ml-2 h-4 w-4" />
            العودة للرئيسية
          </Button>
        </Link>
        <Button variant="outline" onClick={() => window.history.back()} className="h-11 px-8">
            العودة للخلف
            <ArrowRight className="mr-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
