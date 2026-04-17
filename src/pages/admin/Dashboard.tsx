import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FilePlus, 
  Files, 
  Users, 
  Settings, 
  LogOut,
  Search,
  Plus,
  Trash2,
  Edit
} from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import { Badge } from '../../../components/ui/badge';
import { resourceService } from '../../services/resourceService';
import { Resource } from '../../types';
import AddResource from './AddResource';

function DashboardHome() {
  const [resources, setResources] = React.useState<Resource[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchResources = async () => {
      try {
        const data = await resourceService.getAllResources();
        setResources(data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المورد؟')) {
      try {
        await resourceService.deleteResource(id);
        setResources(resources.filter(r => r.id !== id));
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <>
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">مرحباً بك، أدمن</h1>
          <p className="text-muted-foreground">إليك نظرة عامة على نشاط المنصة اليوم</p>
        </div>
        <Link to="/admin/add">
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Plus className="ml-2 h-4 w-4" />
            إضافة مورد جديد
          </Button>
        </Link>
      </header>

      <div className="grid gap-6 md:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">إجمالي الموارد</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{resources.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">التحميلات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {resources.reduce((acc, curr) => acc + (curr.downloads || 0), 0)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">المشاهدات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {resources.reduce((acc, curr) => acc + (curr.views || 0), 0)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">المساحة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>آخر الموارد المضافة</CardTitle>
          <div className="relative w-64">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="بحث..." className="pr-10" />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">العنوان</TableHead>
                <TableHead className="text-right">المادة</TableHead>
                <TableHead className="text-right">المستوى</TableHead>
                <TableHead className="text-right">التاريخ</TableHead>
                <TableHead className="text-right">الحالة</TableHead>
                <TableHead className="text-right">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">جاري التحميل...</TableCell>
                </TableRow>
              ) : resources.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">لا توجد موارد حالياً</TableCell>
                </TableRow>
              ) : (
                resources.map(resource => (
                  <TableRow key={resource.id}>
                    <TableCell className="font-medium">{resource.title}</TableCell>
                    <TableCell>{resource.subject}</TableCell>
                    <TableCell>{resource.grade}</TableCell>
                    <TableCell>{new Date(resource.createdAt).toLocaleDateString('ar-DZ')}</TableCell>
                    <TableCell>
                      <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">منشور</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-red-500" onClick={() => handleDelete(resource.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Sidebar */}
      <aside className="w-64 border-l bg-white dark:bg-slate-900 hidden md:block" dir="rtl">
        <div className="p-6">
          <h2 className="text-xl font-bold text-emerald-600">لوحة التحكم</h2>
        </div>
        <nav className="px-4 space-y-2">
          <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            <LayoutDashboard className="h-5 w-5" />
            <span>الرئيسية</span>
          </Link>
          <Link to="/admin/add" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            <FilePlus className="h-5 w-5" />
            <span>إضافة مورد</span>
          </Link>
          <Link to="/admin/users" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            <Users className="h-5 w-5" />
            <span>المستخدمين</span>
          </Link>
          <Link to="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            <Settings className="h-5 w-5" />
            <span>الإعدادات</span>
          </Link>
        </nav>
        <div className="absolute bottom-8 px-8 w-full">
          <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50">
            <LogOut className="ml-3 h-5 w-5" />
            تسجيل الخروج
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8" dir="rtl">
        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="/add" element={<AddResource />} />
          <Route path="/users" element={<div className="flex flex-col items-center justify-center h-full text-muted-foreground">قريباً: إدارة المستخدمين</div>} />
          <Route path="/settings" element={<div className="flex flex-col items-center justify-center h-full text-muted-foreground">قريباً: إعدادات المنصة</div>} />
          <Route path="*" element={<div className="flex flex-col items-center justify-center h-full text-muted-foreground">هذه الصفحة قيد التطوير</div>} />
        </Routes>
      </main>
    </div>
  );
}

