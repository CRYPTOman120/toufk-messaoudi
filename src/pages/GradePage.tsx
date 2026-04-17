import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Filter, Search } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { LEVELS, GRADES, SUBJECTS } from '../constants';
import { Grade, Level, Resource } from '../types';
import { resourceService } from '../services/resourceService';
import ResourceCard from '../components/ResourceCard';
import NotFound from './NotFound';

export default function GradePage() {
  const { grade } = useParams<{ grade: Grade }>();
  const [activeSubject, setActiveSubject] = useState<string>('all');
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Find level based on grade
  let level: Level | undefined;
  for (const [l, gList] of Object.entries(GRADES)) {
    if (gList.some(g => g.value === grade)) {
      level = l as Level;
      break;
    }
  }

  const gradeInfo = level ? GRADES[level].find(g => g.value === grade) : null;
  const levelInfo = level ? LEVELS.find(l => l.value === level) : null;
  const subjects = level ? SUBJECTS[level] : [];

  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true);
      try {
        const data = await resourceService.getAllResources({ 
          level, 
          grade, 
          subject: activeSubject === 'all' ? undefined : activeSubject 
        });
        setResources(data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, [grade, level, activeSubject]);

  const filteredResources = resources.filter(r => 
    r.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!gradeInfo || !levelInfo) return <NotFound />;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground" dir="rtl">
        <Link to="/" className="hover:text-emerald-600">الرئيسية</Link>
        <ChevronRight className="h-4 w-4 rotate-180" />
        <Link to={`/level/${level}`} className="hover:text-emerald-600">{levelInfo.label}</Link>
        <ChevronRight className="h-4 w-4 rotate-180" />
        <span className="text-foreground font-medium">{gradeInfo.label}</span>
      </div>

      <div className="mb-12 text-right" dir="rtl">
        <h1 className="mb-4 text-4xl font-bold text-slate-900 dark:text-slate-100">{gradeInfo.label}</h1>
        <p className="text-lg text-muted-foreground">تصفح الموارد التعليمية حسب المادة والنوع</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-1" dir="rtl">
          <Card>
            <CardContent className="p-6">
              <div className="mb-6">
                <h3 className="mb-4 font-bold flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  المواد الدراسية
                </h3>
                <div className="flex flex-col gap-2">
                  <Button 
                    variant={activeSubject === 'all' ? 'default' : 'ghost'} 
                    className={`justify-start ${activeSubject === 'all' ? 'bg-emerald-600' : ''}`}
                    onClick={() => setActiveSubject('all')}
                  >
                    كل المواد
                  </Button>
                  {subjects.map(subject => (
                    <Button 
                      key={subject}
                      variant={activeSubject === subject ? 'default' : 'ghost'} 
                      className={`justify-start ${activeSubject === subject ? 'bg-emerald-600' : ''}`}
                      onClick={() => setActiveSubject(subject)}
                    >
                      {subject}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-3" dir="rtl">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="بحث في هذه السنة..." 
                className="pr-10" 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <Tabs defaultValue="all" className="w-full sm:w-auto">
              <TabsList>
                <TabsTrigger value="all">الكل</TabsTrigger>
                <TabsTrigger value="exam">اختبارات</TabsTrigger>
                <TabsTrigger value="lesson">دروس</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="grid gap-4">
            {loading ? (
              <div className="text-center py-12">جاري تحميل الموارد...</div>
            ) : filteredResources.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">لا توجد موارد تطابق بحثك حالياً.</div>
            ) : (
              filteredResources.map(resource => (
                <div key={resource.id}>
                  <ResourceCard resource={resource} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

