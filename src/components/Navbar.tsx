import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Search, Menu, User } from 'lucide-react';
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className="hidden text-xl font-bold tracking-tight text-emerald-900 dark:text-emerald-100 sm:inline-block">
              DzStudy
            </span>
          </Link>
        </div>

        <div className="hidden flex-1 items-center justify-center px-8 md:flex">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="ابحث عن دروس، اختبارات..."
              className="w-full pl-10 pr-4 text-right"
              dir="rtl"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/admin">
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <Button className="hidden bg-emerald-600 hover:bg-emerald-700 sm:flex">
            تسجيل الدخول
          </Button>
        </div>
      </div>
    </nav>
  );
}
