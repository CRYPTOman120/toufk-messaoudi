import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, FileText, Download, TrendingUp, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { LEVELS } from '../constants';

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-emerald-950 py-24 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-emerald-500 blur-3xl" />
          <div className="absolute -right-20 -bottom-20 h-96 w-96 rounded-full bg-emerald-500 blur-3xl" />
        </div>
        
        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mb-6 text-5xl font-black tracking-tighter sm:text-7xl md:text-8xl">
              مستقبلك يبدأ <span className="text-emerald-400">هنا</span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-emerald-100/80 md:text-xl" dir="rtl">
              أكبر مكتبة رقمية للموارد التعليمية في الجزائر. دروس، اختبارات، وفروض لجميع الأطوار التعليمية في مكان واحد.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-emerald-500 text-lg font-bold hover:bg-emerald-600">
                ابدأ الدراسة الآن
              </Button>
              <Button size="lg" variant="outline" className="border-emerald-500/50 text-lg font-bold text-white hover:bg-emerald-500/10">
                تصفح الأطوار
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Levels Section */}
      <section className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">اختر طورك التعليمي</h2>
          <p className="text-muted-foreground">تصفح الموارد حسب المستوى الدراسي</p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3">
          {LEVELS.map((level, index) => (
            <motion.div
              key={level.value}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/level/${level.value}`}>
                <Card className="group relative overflow-hidden border-2 transition-all hover:border-emerald-500 hover:shadow-xl">
                  <CardContent className="p-8 text-center">
                    <div className="mb-6 flex justify-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                        {level.value === 'primary' && <BookOpen className="h-10 w-10" />}
                        {level.value === 'middle' && <FileText className="h-10 w-10" />}
                        {level.value === 'high' && <TrendingUp className="h-10 w-10" />}
                      </div>
                    </div>
                    <h3 className="mb-2 text-2xl font-bold">{level.label}</h3>
                    <p className="mb-6 text-muted-foreground">دروس واختبارات شاملة لجميع سنوات {level.label}</p>
                    <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold">
                      <span>تصفح الآن</span>
                      <ArrowLeft className="h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-50 py-20 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 text-center md:grid-cols-4">
            <div>
              <div className="text-4xl font-black text-emerald-600">+50,000</div>
              <div className="text-muted-foreground">ملف تعليمي</div>
            </div>
            <div>
              <div className="text-4xl font-black text-emerald-600">+100,000</div>
              <div className="text-muted-foreground">طالب مستفيد</div>
            </div>
            <div>
              <div className="text-4xl font-black text-emerald-600">+2,000</div>
              <div className="text-muted-foreground">أستاذ مساهم</div>
            </div>
            <div>
              <div className="text-4xl font-black text-emerald-600">100%</div>
              <div className="text-muted-foreground">مجاني دائماً</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
