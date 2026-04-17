import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/card';
import { LEVELS, GRADES } from '../constants';
import { Level } from '@/src/types';
import NotFound from './NotFound';

export default function LevelPage() {
  const { level } = useParams<{ level: Level }>();
  const levelInfo = LEVELS.find(l => l.value === level);
  const grades = level ? GRADES[level] : [];

  if (!levelInfo) return <NotFound />;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground" dir="rtl">
        <Link to="/" className="hover:text-emerald-600">الرئيسية</Link>
        <ChevronRight className="h-4 w-4 rotate-180" />
        <span className="text-foreground font-medium">{levelInfo.label}</span>
      </div>

      <div className="mb-12 text-right" dir="rtl">
        <h1 className="mb-4 text-4xl font-bold text-slate-900 dark:text-slate-100">{levelInfo.label}</h1>
        <p className="text-lg text-muted-foreground">اختر السنة الدراسية للوصول إلى الموارد</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {grades.map((grade, index) => (
          <motion.div
            key={grade.value}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Link to={`/grade/${grade.value}`}>
              <Card className="group transition-all hover:border-emerald-500 hover:shadow-md">
                <CardContent className="flex items-center justify-between p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white">
                    <span className="font-bold">{index + 1}</span>
                  </div>
                  <div className="text-right">
                    <h3 className="text-xl font-bold">{grade.label}</h3>
                    <p className="text-sm text-muted-foreground">دروس، ملخصات، واختبارات</p>
                  </div>
                  <ArrowLeft className="h-5 w-5 text-muted-foreground group-hover:text-emerald-600" />
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
